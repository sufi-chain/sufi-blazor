// SufiBlazor JavaScript Interop
// Version: 0.1.0

window.SufiBlazor = window.SufiBlazor || {};

(function (sb) {
  "use strict";

  /**
   * Read the live value of an input or textarea.
   * Blazor's oninput callback can still hold the previous draft when Save runs.
   * @param {HTMLInputElement|HTMLTextAreaElement|null} element
   * @returns {string|null}
   */
  sb.readControlValue = function (element) {
    if (!element) {
      return null;
    }

    return element.value == null ? "" : String(element.value);
  };

  /**
   * Focus management utilities
   */
  sb.focus = {
    /**
     * Focus an element by reference
     * @param {HTMLElement} element - Element to focus
     */
    set: function (element) {
      if (element && typeof element.focus === "function") {
        element.focus();
      }
    },

    /**
     * Get the currently focused element
     * @returns {HTMLElement} - Currently focused element
     */
    getActive: function () {
      return document.activeElement;
    },

    /**
     * Trap focus within a container
     * @param {HTMLElement} container - Container element
     * @returns {Function} - Cleanup function
     */
    trap: function (container) {
      if (!container) return function () {};

      const focusableSelector = [
        "button:not([disabled])",
        "a[href]",
        "input:not([disabled]):not([type='hidden'])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        "[tabindex]:not([tabindex='-1'])",
      ].join(", ");

      function tabbables() {
        return Array.prototype.filter.call(
          container.querySelectorAll(focusableSelector),
          function (element) {
            if (element.getAttribute("aria-hidden") === "true") {
              return false;
            }
            if (element.closest("[hidden], [inert]")) {
              return false;
            }
            const style = window.getComputedStyle(element);
            return style.display !== "none" && style.visibility !== "hidden";
          });
      }

      function handleKeyDown(event) {
        if (event.key !== "Tab" || !container.isConnected) {
          return;
        }
        if (container.tagName === "DIALOG" && !container.open) {
          return;
        }

        const items = tabbables();
        if (!items.length) {
          event.preventDefault();
          if (typeof container.focus === "function") {
            container.focus();
          }
          return;
        }

        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        const inside = active === container || (active && container.contains(active));
        if (event.shiftKey) {
          if (!inside || active === first || active === container) {
            event.preventDefault();
            last.focus();
          }
          return;
        }

        if (!inside || active === last) {
          event.preventDefault();
          first.focus();
        }
      }

      container.addEventListener("keydown", handleKeyDown, true);

      return function () {
        container.removeEventListener("keydown", handleKeyDown, true);
      };
    },
  };

  /**
   * DOM measurement utilities
   */
  sb.dom = {
    /**
     * Get bounding rect of an element
     * @param {HTMLElement} element - Element to measure
     * @returns {DOMRect} - Bounding client rect
     */
    getBoundingRect: function (element) {
      if (!element) return null;
      return element.getBoundingClientRect();
    },

    /**
     * Get bounding rect as a plain object (for Blazor interop serialization).
     * @param {HTMLElement} element - Element to measure
     * @returns {{ top: number, left: number, bottom: number, right: number, width: number, height: number } | null}
     */
    getBoundingRectObject: function (element) {
      if (!element) return null;
      var r = element.getBoundingClientRect();
      var dir = (element.closest && element.closest("[dir]")) || document.documentElement;
      var isRtl = (dir && dir.getAttribute("dir")) === "rtl";
      return {
        top: r.top, left: r.left, bottom: r.bottom, right: r.right,
        width: r.width, height: r.height, isRtl: isRtl,
        viewportWidth: window.innerWidth
      };
    },

    /**
     * Get viewport dimensions
     * @returns {Object} - Viewport width and height
     */
    getViewport: function () {
      return {
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },

    /**
     * Check if viewport is in compact/mobile mode (e.g. for responsive pagination)
     * @param {number} breakpoint - Viewport width breakpoint (default 640)
     * @returns {boolean}
     */
    isCompactView: function (breakpoint) {
      return window.innerWidth < (breakpoint || 640);
    },

    /**
     * Scroll element into view
     * @param {HTMLElement} element - Element to scroll into view
     * @param {Object} options - Scroll options
     */
    scrollIntoView: function (element, options) {
      if (element && typeof element.scrollIntoView === "function") {
        element.scrollIntoView(
          options || { behavior: "smooth", block: "nearest" }
        );
      }
    },
  };

  /**
   * Viewport/resize watcher for responsive components (e.g. pagination)
   */
  sb.viewport = {
    _subscriptions: new Map(),

    /**
     * Watch for compact viewport changes and invoke .NET when breakpoint is crossed
     * @param {string} id - Unique subscription ID
     * @param {Object} dotNetRef - .NET object reference
     * @param {number} breakpoint - Width breakpoint (default 640)
     * @returns {boolean} - Initial isCompact value
     */
    watchCompact: function (id, dotNetRef, breakpoint) {
      breakpoint = breakpoint || 640;
      var lastCompact = window.innerWidth < breakpoint;

      function handler() {
        var isCompact = window.innerWidth < breakpoint;
        if (lastCompact !== isCompact) {
          lastCompact = isCompact;
          dotNetRef.invokeMethodAsync("OnViewportCompactChanged", isCompact);
        }
      }

      window.addEventListener("resize", handler);
      sb.viewport._subscriptions.set(id, handler);
      return lastCompact;
    },

    unwatchCompact: function (id) {
      var handler = sb.viewport._subscriptions.get(id);
      if (handler) {
        window.removeEventListener("resize", handler);
        sb.viewport._subscriptions.delete(id);
      }
    },
  };

  /**
   * Click outside detection
   */
  sb.clickAway = {
    handlers: new Map(),

    /**
     * Register click-away handler
     * @param {HTMLElement} element - Element to watch
     * @param {Object} dotNetRef - .NET object reference for callback
     * @param {string} methodName - Method name to invoke
     */
    register: function (element, dotNetRef, methodName) {
      if (!element) return;

      // One listener per anchor. A second register used to leave the old listener in place.
      sb.clickAway.unregister(element);

      function handler(e) {
        if (!element.contains(e.target)) {
          const pending = dotNetRef.invokeMethodAsync(methodName);
          if (pending && typeof pending.catch === "function") {
            pending.catch(function () {
              sb.clickAway.unregister(element);
            });
          }
        }
      }

      sb.clickAway.handlers.set(element, handler);
      // Defer so the click that opened the menu doesn't immediately trigger close
      setTimeout(function () {
        if (sb.clickAway.handlers.get(element) === handler) {
          document.addEventListener("click", handler);
        }
      }, 0);
    },

    /**
     * Unregister click-away handler
     * @param {HTMLElement} element - Element to stop watching
     */
    unregister: function (element) {
      const handler = sb.clickAway.handlers.get(element);
      if (handler) {
        document.removeEventListener("click", handler);
        sb.clickAway.handlers.delete(element);
      }
    },
  };

  /**
   * Text input value sync (sufi-chain#533).
   * A server-bound value attribute is re-rendered on every parent render, and on a slow circuit
   * that writes an older value over characters typed since. Components render a value that only a
   * genuine host set changes; when that set leaves the rendered value identical (two clears in a
   * row, a reset to text the element already holds) the DOM is written here instead.
   */
  sb.textInput = {
    /**
     * Write the value and keep the caret where the user left it.
     * @param {HTMLInputElement|HTMLTextAreaElement|null} element
     * @param {string} value
     */
    setValue: function (element, value) {
      if (!element) return;

      var next = value == null ? "" : String(value);
      if (element.value === next) return;

      var focused = document.activeElement === element;
      var start = focused ? element.selectionStart : null;
      var end = focused ? element.selectionEnd : null;
      var direction = focused && element.selectionDirection ? element.selectionDirection : "none";

      element.value = next;

      if (!focused) return;

      try {
        var length = next.length;
        element.setSelectionRange(
          start == null ? length : Math.min(start, length),
          end == null ? length : Math.min(end, length),
          direction
        );
      } catch (e) {
        // Input types such as number or email reject selection APIs.
      }
    },
  };

  /**
   * Conversation composer helpers.
   * Enter-to-send must preventDefault in the browser before Blazor's async
   * keydown handler runs; otherwise the textarea keeps / re-inserts the draft.
   */
  sb.conversationComposer = {
    enterHandlers: new WeakMap(),

    /**
     * Bind Enter (without Shift) to send: preventDefault synchronously, then
     * invoke the .NET send callback.
     * @param {HTMLTextAreaElement} textarea
     * @param {Object} dotNetRef
     * @param {string} methodName
     */
    bindEnterToSend: function (textarea, dotNetRef, methodName) {
      if (!textarea || !dotNetRef) return;
      sb.conversationComposer.unbindEnterToSend(textarea);

      function handler(e) {
        if (e.key !== "Enter" || e.shiftKey || e.isComposing) {
          return;
        }
        e.preventDefault();
        dotNetRef.invokeMethodAsync(methodName || "OnEnterSendAsync");
      }

      textarea.addEventListener("keydown", handler);
      sb.conversationComposer.enterHandlers.set(textarea, handler);
    },

    /**
     * @param {HTMLTextAreaElement} textarea
     */
    unbindEnterToSend: function (textarea) {
      if (!textarea) return;
      var handler = sb.conversationComposer.enterHandlers.get(textarea);
      if (!handler) return;
      textarea.removeEventListener("keydown", handler);
      sb.conversationComposer.enterHandlers.delete(textarea);
    },

    /**
     * Force the textarea DOM value (Blazor one-way value binding can lag behind
     * browser default actions after Enter).
     * @param {HTMLTextAreaElement} textarea
     * @param {string} value
     */
    setValue: function (textarea, value) {
      // Same caret-preserving write as the shared text inputs (sufi-chain#533).
      sb.textInput.setValue(textarea, value);
    },
  };

  /**
   * Select dropdown utilities
   */
  sb.select = {
    /**
     * Check if dropdown should flip up to avoid viewport overflow
     * @param {HTMLElement} anchorElement - The select anchor element
     * @param {number} dropdownHeight - Expected dropdown height in pixels
     * @returns {boolean} - True if should flip up
     */
    shouldFlipUp: function (anchorElement, dropdownHeight) {
      if (!anchorElement) return false;
      
      const rect = anchorElement.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;
      
      // If there's not enough space below but enough above, flip up
      return spaceBelow < dropdownHeight && spaceAbove > spaceBelow;
    },
  };

  /**
   * Popover utilities - constrain overlay to viewport
   */
  sb.popover = {
    /**
     * Compute shift (in px) so the popover stays inside the viewport.
     * Call after popover is rendered and laid out (e.g. in requestAnimationFrame).
     * @param {HTMLElement} anchorElement - Anchor element (for reference)
     * @param {HTMLElement} popoverElement - The popover element to constrain
     * @param {number} padding - Minimum gap from viewport edge in pixels
     * @returns {Promise<{ shiftX: number, shiftY: number }>}
     */
    constrainToViewport: function (anchorElement, popoverElement, padding) {
      return new Promise(function (resolve) {
        requestAnimationFrame(function () {
          var pad = padding != null ? padding : 8;
          if (!popoverElement) {
            resolve({ shiftX: 0, shiftY: 0 });
            return;
          }
          var r = popoverElement.getBoundingClientRect();
          var vw = window.innerWidth;
          var vh = window.innerHeight;
          var shiftX = 0;
          var shiftY = 0;
          if (r.right > vw - pad) shiftX = (vw - pad) - r.right;
          if (r.left + shiftX < pad) shiftX = pad - r.left;
          if (r.bottom > vh - pad) shiftY = (vh - pad) - r.bottom;
          if (r.top + shiftY < pad) shiftY = pad - r.top;
          resolve({ shiftX: shiftX, shiftY: shiftY });
        });
      });
    },
  };

  /**
   * Slider utilities
   */
  sb.slider = {
    /**
     * Initialize slider drag functionality
     * @param {HTMLElement} trackElement - The track container element
     * @param {DotNetObjectReference} dotNetRef - Reference to .NET component
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @param {boolean} isRtl - When true, invert position so drag right = increase value
     */
    initDrag: function (trackElement, dotNetRef, min, max, isRtl) {
      if (!trackElement) return;

      let rafId = null;
      let lastClientX = null;
      /** Frozen track rect for the duration of the drag so value-display resize doesn't shift the thumb (RTL). */
      let dragRect = null;

      const valueFromClientX = (clientX, useFrozenRect) => {
        const rect = (useFrozenRect && dragRect) ? dragRect : trackElement.getBoundingClientRect();
        if (rect.width <= 0) return null;
        const offsetX = clientX - rect.left;
        let percentage = Math.max(0, Math.min(1, offsetX / rect.width));
        if (isRtl) percentage = 1 - percentage;
        return min + percentage * (max - min);
      };

      const flush = () => {
        rafId = null;
        if (lastClientX === null) return;
        const value = valueFromClientX(lastClientX, true);
        lastClientX = null;
        if (value !== null) dotNetRef.invokeMethodAsync('OnSliderMove', value);
      };

      const scheduleMove = (clientX) => {
        lastClientX = clientX;
        if (rafId === null) rafId = requestAnimationFrame(flush);
      };

      const handleMouseMove = (e) => {
        e.preventDefault();
        scheduleMove(e.clientX);
      };

      const handleTouchMove = (e) => {
        e.preventDefault();
        if (e.touches.length > 0) scheduleMove(e.touches[0].clientX);
      };

      const handleEnd = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleEnd);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleEnd);
        document.removeEventListener('touchcancel', handleEnd);
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = null;
        if (lastClientX !== null) {
          const value = valueFromClientX(lastClientX, true);
          lastClientX = null;
          if (value !== null) dotNetRef.invokeMethodAsync('OnSliderMove', value);
        }
        dragRect = null;
      };

      const handleStart = (e) => {
        e.preventDefault();
        var clientX = e.type === 'mousedown' ? e.clientX : (e.touches.length > 0 ? e.touches[0].clientX : null);
        if (clientX === null) return;
        var value = valueFromClientX(clientX, false);
        if (value !== null) dotNetRef.invokeMethodAsync('OnSliderMove', value);
        dragRect = trackElement.getBoundingClientRect();
        if (e.type === 'mousedown') {
          document.addEventListener('mousemove', handleMouseMove);
          document.addEventListener('mouseup', handleEnd);
        } else {
          document.addEventListener('touchmove', handleTouchMove, { passive: false });
          document.addEventListener('touchend', handleEnd);
          document.addEventListener('touchcancel', handleEnd);
        }
      };

      trackElement.addEventListener('mousedown', handleStart);
      trackElement.addEventListener('touchstart', handleStart, { passive: false });

      // Return cleanup function
      return () => {
        trackElement.removeEventListener('mousedown', handleStart);
        trackElement.removeEventListener('touchstart', handleStart);
        handleEnd();
      };
    },
  };


  /**
   * Popover API - elevates element to top layer without making page inert (for toasts)
   */
  sb.popover = {
    show: function (element) {
      if (element && typeof element.showPopover === "function") {
        element.showPopover();
      }
    },
    hide: function (element) {
      if (element && typeof element.hidePopover === "function") {
        element.hidePopover();
      }
    },
  };

  function captureScroll(element) {
    var saved = [{ node: window, top: window.scrollY, left: window.scrollX }];
    var node = element && element.parentElement;
    while (node) {
      saved.push({ node: node, top: node.scrollTop, left: node.scrollLeft });
      node = node.parentElement;
    }
    return saved;
  }

  function restoreScroll(saved) {
    saved.forEach(function (item) {
      if (item.node === window) {
        window.scrollTo(item.left, item.top);
      } else {
        item.node.scrollTop = item.top;
        item.node.scrollLeft = item.left;
      }
    });
  }

  /**
   * Native dialog element operations
   * These are minimal - just calling native HTMLDialogElement methods
   */
  function isDialogTrigger(trigger, dialog) {
    return !!trigger
      && trigger.isConnected
      && trigger !== document.body
      && trigger !== document.documentElement
      && typeof trigger.focus === "function"
      && !(dialog && dialog.contains && dialog.contains(trigger));
  }

  // Blazor replaces the clicked button when the dialog opens. The live node is
  // disconnected by then, so the CSS path is what still finds the new button.
  function focusPath(element) {
    if (!element || element.nodeType !== 1) {
      return "";
    }
    if (element.id) {
      return "#" + CSS.escape(element.id);
    }
    var parts = [];
    var node = element;
    while (node && node.nodeType === 1 && node !== document.body) {
      if (node.id) {
        parts.unshift("#" + CSS.escape(node.id));
        break;
      }
      var part = node.nodeName.toLowerCase();
      var index = 1;
      var sibling = node;
      while ((sibling = sibling.previousElementSibling)) {
        if (sibling.nodeName === node.nodeName) {
          index += 1;
        }
      }
      parts.unshift(part + ":nth-of-type(" + index + ")");
      node = node.parentElement;
    }
    return parts.join(" > ");
  }

  if (!sb._lastFocusBound && typeof document !== "undefined") {
    document.addEventListener("focusin", function (event) {
      var target = event.target;
      if (!isDialogTrigger(target, null)) {
        return;
      }
      if (target.closest && target.closest("dialog")) {
        return;
      }
      sb._lastFocus = target;
      sb._lastFocusSelector = focusPath(target);
    }, true);
    sb._lastFocusBound = true;
  }

  function rememberDialogTrigger(element) {
    var trigger = document.activeElement;
    if (!isDialogTrigger(trigger, element)) {
      trigger = isDialogTrigger(sb._lastFocus, element) ? sb._lastFocus : null;
    }
    element._sbFocusReturn = trigger;
    element._sbFocusSelector = (trigger && focusPath(trigger)) || sb._lastFocusSelector || "";
  }

  function restoreDialogTrigger(element) {
    var selector = element._sbFocusSelector || "";
    var direct = element._sbFocusReturn || null;
    element._sbFocusReturn = null;
    element._sbFocusSelector = selector;
    if (!direct && !selector) {
      return;
    }
    var userMoved = false;
    var applying = false;
    function resolve() {
      if (isDialogTrigger(direct, null)) {
        return direct;
      }
      if (!selector) {
        return null;
      }
      var found = document.querySelector(selector);
      return isDialogTrigger(found, null) ? found : null;
    }
    function apply() {
      if (userMoved || applying) {
        return;
      }
      var target = resolve();
      if (!target) {
        return;
      }
      var active = document.activeElement;
      if (active === target || target.contains(active)) {
        return;
      }
      applying = true;
      try {
        target.focus();
      } finally {
        applying = false;
      }
    }
    function stop() {
      userMoved = true;
      document.removeEventListener("focusin", onFocusIn, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
    }
    function onFocusIn() {
      apply();
    }
    function onPointerDown() {
      stop();
    }
    function onKeyDown(event) {
      if (event.key !== "Escape") {
        stop();
      }
    }
    // Chrome focuses the body after a prevented cancel, and the Blazor render
    // that closes the dialog can replace the trigger. Keep putting focus back
    // until the user moves on.
    document.addEventListener("focusin", onFocusIn, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    apply();
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(apply);
    }
    setTimeout(apply, 0);
    setTimeout(function () {
      apply();
      stop();
    }, 1000);
  }

  sb.dialog = {
    /**
     * Open dialog as modal
     * @param {HTMLDialogElement} element - Dialog element
     */
    showModal: function (element) {
      if (element && !element.open && typeof element.showModal === "function") {
        // showModal focuses the dialog and Chrome scrolls every ancestor to reveal it.
        var saved = captureScroll(element);
        rememberDialogTrigger(element);
        if (!element._sbCloseBound) {
          element.addEventListener("cancel", function (event) {
            // Blazor cannot compile oncancel:preventDefault, so the browser close is stopped here.
            event.preventDefault();
          });
          element.addEventListener("close", function () {
            if (element._sbFocusRelease) {
              element._sbFocusRelease();
              element._sbFocusRelease = null;
            }
            restoreDialogTrigger(element);
          });
          element._sbCloseBound = true;
        }
        if (element._sbFocusRelease) {
          element._sbFocusRelease();
        }
        element._sbFocusRelease = sb.focus.trap(element);
        element.showModal();
        restoreScroll(saved);
        requestAnimationFrame(function () { restoreScroll(saved); });
      }
    },

    /**
     * Open dialog without a modal backdrop.
     * @param {HTMLDialogElement} element - Dialog element
     */
    show: function (element) {
      if (element && !element.open && typeof element.show === "function") {
        if (!element._sbCloseBound) {
          element.addEventListener("cancel", function (event) {
            event.preventDefault();
          });
          element._sbCloseBound = true;
        }
        element.show();
      }
    },

    /**
     * Close dialog
     * @param {HTMLDialogElement} element - Dialog element
     */
    close: function (element) {
      if (element && element.open && typeof element.close === "function") {
        element.close();
      }
    },
  };

  /**
   * DataGrid utilities
   */
  sb.dataGrid = {
    activeResize: null,
    
    /**
     * Start column resize operation
     * @param {Object} dotNetRef - .NET object reference for callback
     * @param {string} field - Column field name
     * @param {number} startX - Initial mouse X position
     * @param {number} startWidth - Initial column width
     * @param {string} minWidth - Minimum width (CSS value)
     * @param {string} maxWidth - Maximum width (CSS value)
     */
    startResize: function(dotNetRef, field, startX, startWidth, minWidth, maxWidth) {
      if (sb.dataGrid.activeResize) return;
      
      const minW = parseInt(minWidth) || 50;
      const maxW = parseInt(maxWidth) || 1000;
      
      sb.dataGrid.activeResize = {
        dotNetRef: dotNetRef,
        field: field,
        startX: startX,
        startWidth: startWidth,
        minWidth: minW,
        maxWidth: maxW
      };
      
      document.body.classList.add('sb-resizing');
      document.addEventListener('mousemove', sb.dataGrid._onMouseMove);
      document.addEventListener('mouseup', sb.dataGrid._onMouseUp);
    },
    
    _onMouseMove: function(e) {
      const resize = sb.dataGrid.activeResize;
      if (!resize) return;
      
      const delta = e.clientX - resize.startX;
      let newWidth = resize.startWidth + delta;
      
      // Clamp to min/max
      newWidth = Math.max(resize.minWidth, Math.min(resize.maxWidth, newWidth));
      
      // Notify Blazor of resize in progress
      resize.dotNetRef.invokeMethodAsync('OnColumnResizing', resize.field, newWidth);
    },
    
    _onMouseUp: function(e) {
      const resize = sb.dataGrid.activeResize;
      if (!resize) return;
      
      const delta = e.clientX - resize.startX;
      let newWidth = resize.startWidth + delta;
      newWidth = Math.max(resize.minWidth, Math.min(resize.maxWidth, newWidth));
      
      // Notify Blazor of resize complete
      resize.dotNetRef.invokeMethodAsync('OnColumnResizeComplete', resize.field, newWidth);
      
      // Cleanup
      document.body.classList.remove('sb-resizing');
      document.removeEventListener('mousemove', sb.dataGrid._onMouseMove);
      document.removeEventListener('mouseup', sb.dataGrid._onMouseUp);
      
      sb.dataGrid.activeResize = null;
    },
    
    /**
     * Download a file
     * @param {string} filename - File name
     * @param {string} base64Content - Base64 encoded content
     * @param {string} mimeType - MIME type
     */
    downloadFile: function(filename, base64Content, mimeType) {
      const link = document.createElement('a');
      link.href = `data:${mimeType};base64,${base64Content}`;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  /**
   * Theme utilities
   */
  sb.theme = {
    /**
     * Get system color scheme preference
     * @returns {string} - 'dark' or 'light'
     */
    getSystemPreference: function () {
      if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        return "dark";
      }
      return "light";
    },

    /**
     * Watch for system color scheme changes
     * @param {Object} dotNetRef - .NET object reference for callback
     * @param {string} methodName - Method name to invoke
     * @returns {Function} - Cleanup function
     */
    watchSystemPreference: function (dotNetRef, methodName) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      function handler(e) {
        dotNetRef.invokeMethodAsync(methodName, e.matches ? "dark" : "light");
      }

      mediaQuery.addEventListener("change", handler);

      return function () {
        mediaQuery.removeEventListener("change", handler);
      };
    },
  };

  sb.markdown = {
    setInnerHtml: function (element, html) {
      if (element) {
        element.innerHTML = html || "";
      }
    },
  };

  /**
   * Split pane divider drag (pointer, not HTML5 DnD).
   */
  sb.splitPane = {
    active: null,

    /**
     * @param {HTMLElement} container
     * @param {Object} dotNetRef
     * @param {string} orientation - "horizontal" | "vertical"
     */
    startDrag: function (container, dotNetRef, orientation) {
      if (!container || !dotNetRef) return;
      if (sb.splitPane.active) return;

      sb.splitPane.active = {
        container: container,
        dotNetRef: dotNetRef,
        orientation: (orientation || "horizontal").toLowerCase(),
      };

      document.body.classList.add("sb-resizing");
      document.addEventListener("mousemove", sb.splitPane._onMouseMove);
      document.addEventListener("mouseup", sb.splitPane._onMouseUp);
    },

    _onMouseMove: function (e) {
      var active = sb.splitPane.active;
      if (!active || !active.container) return;

      var rect = active.container.getBoundingClientRect();
      var position;
      if (active.orientation === "vertical") {
        if (rect.height <= 0) return;
        position = ((e.clientY - rect.top) / rect.height) * 100;
      } else {
        if (rect.width <= 0) return;
        position = ((e.clientX - rect.left) / rect.width) * 100;
      }

      active.dotNetRef.invokeMethodAsync("UpdatePosition", position);
    },

    _onMouseUp: function () {
      var active = sb.splitPane.active;
      if (!active) return;

      active.dotNetRef.invokeMethodAsync("EndDrag");
      document.body.classList.remove("sb-resizing");
      document.removeEventListener("mousemove", sb.splitPane._onMouseMove);
      document.removeEventListener("mouseup", sb.splitPane._onMouseUp);
      sb.splitPane.active = null;
    },
  };

  /**
   * Settings layout: compact breakpoint, document direction, unload guard, and focus.
   */
  sb.settingsLayout = {
    watches: {},
    unloadFlags: {},
    keyGuardBound: false,

    ensureKeyGuard: function () {
      if (sb.settingsLayout.keyGuardBound) return;
      sb.settingsLayout.keyGuardBound = true;
      document.addEventListener("keydown", function (event) {
        var key = event.key;
        if (event.target && event.target.closest) {
          if (event.target.closest(".sb-settings-rail") && (key === "ArrowUp" || key === "ArrowDown")) {
            event.preventDefault();
          }
          if (event.target.closest(".sb-settings-strip") && (key === "ArrowLeft" || key === "ArrowRight")) {
            event.preventDefault();
          }
        }
      });
    },

    watchCompact: function (id, dotNetRef) {
      sb.settingsLayout.ensureKeyGuard();
      var query = window.matchMedia("(max-width: 768px)");
      var notify = function () {
        dotNetRef.invokeMethodAsync("OnCompactChanged", query.matches);
      };
      notify();
      query.addEventListener("change", notify);
      sb.settingsLayout.watches[id] = sb.settingsLayout.watches[id] || {};
      sb.settingsLayout.watches[id].compact = function () {
        query.removeEventListener("change", notify);
      };
    },

    watchDirection: function (id, dotNetRef) {
      var root = document.documentElement;
      var notify = function () {
        var dir = root.getAttribute("dir");
        if (!dir && document.body) {
          dir = document.body.getAttribute("dir");
        }
        dir = (dir || "ltr").toLowerCase();
        dotNetRef.invokeMethodAsync("OnDirectionChanged", dir === "rtl");
      };
      notify();
      var observer = new MutationObserver(notify);
      observer.observe(root, { attributes: true, attributeFilter: ["dir"] });
      sb.settingsLayout.watches[id] = sb.settingsLayout.watches[id] || {};
      sb.settingsLayout.watches[id].direction = function () {
        observer.disconnect();
      };
    },

    unwatch: function (id) {
      var watch = sb.settingsLayout.watches[id];
      if (!watch) return;
      if (watch.compact) watch.compact();
      if (watch.direction) watch.direction();
      delete sb.settingsLayout.watches[id];
    },

    setBeforeUnload: function (id, enabled) {
      if (!sb.settingsLayout._beforeUnload) {
        sb.settingsLayout._beforeUnload = function (event) {
          var armed = false;
          var flags = sb.settingsLayout.unloadFlags;
          for (var key in flags) {
            if (Object.prototype.hasOwnProperty.call(flags, key) && flags[key]) {
              armed = true;
              break;
            }
          }
          if (!armed) return;
          event.preventDefault();
          event.returnValue = "";
        };
        window.addEventListener("beforeunload", sb.settingsLayout._beforeUnload);
      }
      sb.settingsLayout.unloadFlags[id] = !!enabled;
    },

    focusSelector: function (root, selector) {
      var scope = root && root.querySelector ? root : document;
      var element = scope.querySelector(selector);
      if (element && element.focus) element.focus();
    },

    scrollIntoView: function (root, selector) {
      var scope = root && root.querySelector ? root : document;
      var element = scope.querySelector(selector);
      if (element && element.scrollIntoView) {
        element.scrollIntoView({ inline: "nearest", block: "nearest" });
      }
    },

    setStripFade: function (strip, name, enabled) {
      if (enabled) strip.setAttribute(name, "true");
      else strip.removeAttribute(name);
    },

    updateStripFades: function (strip) {
      if (!strip || !strip.classList) return;
      var max = strip.scrollWidth - strip.clientWidth;
      if (max <= 1) {
        strip.removeAttribute("data-fade-start");
        strip.removeAttribute("data-fade-end");
        return;
      }
      var scrolled = Math.abs(strip.scrollLeft);
      sb.settingsLayout.setStripFade(strip, "data-fade-start", scrolled > 1);
      sb.settingsLayout.setStripFade(strip, "data-fade-end", scrolled < max - 1);
      if (!strip.dataset.fadeBound) {
        strip.dataset.fadeBound = "true";
        strip.addEventListener("scroll", function () {
          sb.settingsLayout.updateStripFades(strip);
        });
      }
    },

    measureReason: function (root, sectionId) {
      var scope = root && root.querySelector ? root : document;
      var nodes = scope.querySelectorAll("[data-section-id='" + String(sectionId).replace(/'/g, "\\'") + "']");
      var item = null;
      var rect = null;
      for (var i = 0; i < nodes.length; i++) {
        var candidate = nodes[i].getBoundingClientRect();
        if (candidate.width > 0 && candidate.height > 0) {
          item = nodes[i];
          rect = candidate;
          break;
        }
      }
      if (!item && nodes.length) {
        item = nodes[0];
        rect = item.getBoundingClientRect();
      }
      if (!rect) return null;
      var margin = 8;
      var popoverWidth = Math.min(320, Math.max(0, window.innerWidth - margin * 2));
      var popoverHeight = 72;
      var dir = (document.documentElement.getAttribute("dir") || "").toLowerCase();
      var rtl = dir === "rtl";
      var start = rtl ? window.innerWidth - rect.right : rect.left;
      var maxStart = Math.max(margin, window.innerWidth - popoverWidth - margin);
      if (start > maxStart) start = maxStart;
      if (start < margin) start = margin;
      var top = rect.bottom + 4;
      var maxTop = window.innerHeight - popoverHeight - margin;
      if (top > maxTop) {
        var above = rect.top - popoverHeight - 4;
        top = above >= margin ? above : margin;
      }
      return [top, start];
    },

    replaceQuery: function (name, value) {
      if (!name) return;
      var url = new URL(window.location.href);
      url.searchParams.set(name, value == null ? "" : String(value));
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    },

    focusFirstInvalid: function (root) {
      var scope = root && root.querySelector ? root : document;
      var panel = scope.querySelector(".sb-settings-section--active") || scope;
      var field = panel.querySelector("[aria-invalid='true'], .sb-field--invalid input, .sb-field--invalid textarea, .sb-field--invalid select");
      if (field && field.focus) {
        field.focus();
        return true;
      }
      var alert = scope.querySelector(".sb-settings-savebar__error [role='alert']");
      if (alert && alert.focus) {
        if (!alert.hasAttribute("tabindex")) alert.setAttribute("tabindex", "-1");
        alert.focus();
      }
      return false;
    },
  };

  // The settings save button enables only after the next Blazor render. A host USD rate
  // edit has to be saveable in the same input event, before that render arrives.
  if (typeof document !== "undefined" && !sb._usdIrrRateSaveBound) {
    document.addEventListener("input", function (event) {
      var target = event.target;
      if (!target || !target.closest || !target.closest("[data-usd-irr-rate]")) {
        return;
      }
      var save = document.querySelector(".sb-settings-savebar__save");
      if (!save) {
        return;
      }
      save.disabled = false;
      save.removeAttribute("disabled");
    }, true);
    sb._usdIrrRateSaveBound = true;
  }

  if (typeof document !== "undefined" && !sb._historyBackBound) {
    document.addEventListener("click", function (event) {
      var target = event.target;
      var link = target && target.closest ? target.closest("[data-sufi-history-back]") : null;
      if (!link) {
        return;
      }
      if (window.history.length > 1) {
        event.preventDefault();
        event.stopPropagation();
        window.history.back();
      }
    }, true);
    sb._historyBackBound = true;
  }

  sb.checkbox = sb.checkbox || {};
  sb.checkbox.setIndeterminate = function (element, indeterminate) {
    if (element) {
      element.indeterminate = !!indeterminate;
    }
  };
})(window.SufiBlazor);
