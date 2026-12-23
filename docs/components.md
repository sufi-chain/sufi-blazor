# SufiBlazor Components

Feature-oriented catalog. See **SufiChain.SufiBlazor.Demo** and component XML docs for API details.

## Actions

- **SbButton** — Variants (solid, outline, ghost, link), colors, sizes, loading, full-width. Optional `Href` for link style. Start/end icons.  
- **SbIconButton** — Icon-only; use `AriaLabel`.  
- **SbLink** — Styled link.

## Forms

- **SbTextField** — Label, placeholder, type (text, password, etc.), required, error, helper text, clearable, adornments.  
- **SbTextArea** — Multi-line.  
- **SbSelect** / **SbSelectOption** — Single or multiple; options from markup or collection.  
- **SbTagAutocomplete** — Multi-select autocomplete with chips; search, create-on-type, max tags. See [SbTagAutocomplete](components/forms/SbTagAutocomplete.md).  
- **SbTagInput** — Tag chips entered in a text field.  
- **SbCheckbox**, **SbRadio**, **SbSwitch** — Booleans.  
- **SbToggleGroup** / **SbToggleItem** — Single, multi, and toggle selection, custom item content, and a custom selected style. See [SbToggleGroup](components/forms/SbToggleGroup.md).  
- **SbDatePicker**, **SbTimePicker** — Date/time.  
- **SbRichTextEditor** — Tiptap WYSIWYG (Markdown or HTML). See [SbRichTextEditor](components/forms/SbRichTextEditor.md).  
- **SbCodeEditor** — CodeMirror 6 source editor. See [SbCodeEditor](components/forms/SbCodeEditor.md).  
- **SbDocumentDiffEditor** — Side-by-side compare. See [SbDocumentDiffEditor](components/forms/SbDocumentDiffEditor.md).  
- **SbForm** / **SbFormField** — Form wrapper and labeled field with validation.  
- **SbAutocomplete**, **SbColorPicker**, **SbDateRangePicker**, **SbFieldError**, **SbFileUpload**, **SbMultiSelect**, **SbNumberField**, **SbRadioGroup**, **SbSimpleSelect**, **SbSlider**, **SbSlugEditor**, **SbValidationSummary**.  
- Editor chrome: **SbEditorToolbar**, **SbEditorFooter**, **SbEditorSlashMenu**, **SbEditorAiMenu**, **SbEditorAiReviewBar**, **SbEditorAiStatusPill**.

## Data

- **SbDataGrid** — See [DataGrid](data-grid.md).  
- **SbTable** — Simple table markup.  
- **SbPagination** — Page index/size, total count, optional page-size selector.  
- **SbChart** — SVG line, bar, donut, and sparkline charts (no third-party JS). See [SbChart](components/data/SbChart.md).  
- **SbColumn**, **SbColumnFilterMenu**, **SbFilterBar**, **SbMetric**, **SbStatCard**.

## Maps

OpenStreetMap / Leaflet map surfaces.

- **SbMap** — Interactive map canvas (tiles, center, zoom, click).  
- **SbMapMarker** — Pin with optional accuracy circle; nest inside `SbMap`.  
- **SbMapPreview** — Compact read-only location card (chat bubbles, CRM).  
- **SbMapPicker** — Dialog to search, geolocate, click, or drag a pin.  
- **SbGeolocateButton** — Browser geolocation capture control.  
- **SbPlaceSearch** — Nominatim place autocomplete.

## Conversation

Chat-like UI primitives (domain-agnostic).

- **SbConversationComposer** — In-field composer with start/end/overflow action slots. See [SbConversationComposer](components/conversation/SbConversationComposer.md).  
- **SbConversationTimeline** — Message list with loading, empty, and thinking states. See [SbConversationTimeline](components/conversation/SbConversationTimeline.md).  
- **SbConversationMessage** — Single bubble with badge, meta, body, and footer slots. See [SbConversationMessage](components/conversation/SbConversationMessage.md).  
- **SbConversationThinkingBubble** — Shared thinking-bubble shell.

## Layout

- **SbStack** — Flex row/column, gap, justify, align.  
- **SbGrid** — CSS grid; column counts, gap.  
- **SbContainer**, **SbGridItem**, **SbSpacer** — Max-width container, grid cell, and flex spacer.

> App shell chrome (`SbAppShell`, `SbSidebar`, etc.) was removed from SufiBlazor. Use **SufiTheme** for layout shells. Details: [Architecture decisions](architecture/decisions.md).

## Builder

Visual editor and page-builder primitives. See [Builder Components](builder.md).

- **SbDraggableItem** / **SbDropZone** / **SbDragHandle** — HTML5 drag-and-drop palette and canvas.  
- **SbSortableList\<T\>** — Drag-to-reorder lists (layers, tabs, tasks).  
- **SbInspectorPanel** / **SbInspectorSection** — Collapsible property sidebar.  
- **SbPropertyGrid** — Auto-generated property editors (Text, Number, Checkbox, Select, Color).  
- **SbSplitPane** / **SbResizable** — Resizable canvas + inspector layout.  
- **SbInlineToolbar** — Floating context actions on selection.  
- **SbAddButton** — Add-block affordance with optional dropdown.  
- **SbDropIndex** — Insertion marker between items.

## Navigation

- **SbTabs** / **SbTab** — Tabbed content.  
- **SbBreadcrumb** — Breadcrumbs. Items are `SbBreadcrumbItem` models.  
- **SbNavMenu** / **SbNavItem** — Hierarchical nav; used in SufiTheme layouts.  
- **SbAccordion** / **SbAccordionItem**, **SbStepper** / **SbStep**, **SbTreeView** / **SbTreeViewNode**, **SbSettingsLayout** / **SbSettingsSection**.

## Overlays

- **SbDialog** — Modal; title, body, footer, size, close behavior.  
- **SbConfirmDialog** — Confirm/cancel dialog.  
- **SbDrawer** — Slide-out panel; placement.  
- **SbPopover**, **SbTooltip** — Floating content.  
- **SbMenu** / **SbMenuItem** — Dropdown.  
- **SbContextMenu** — Right-click menu.

## Feedback

- **SbAlert** — Severity, dismissible, optional title.  
- **SbToast** / **SbToastHost** — Toasts; use service or local state.  
- **SbProgress** — Linear or circular; determinate or indeterminate.  
- **SbSkeleton**, **SbLoadingSkeleton** — Loading placeholders.  
- **SbBadge**, **SbChip**, **SbBanner**, **SbStatusPill**, **SbEmptyState**.

## Surfaces & Typography

- **SbCard** — Header, body, footer; optional clickable.  
- **SbSurface**, **SbDivider**.  
- **SbHeading** (levels 1–6), **SbText** (variants, alignment).

## Common

- **SbIcon** — Sufi Icons.  
- **SbDocumentViewer** — Read-only Markdown/HTML/JSON. See [SbDocumentViewer](components/common/SbDocumentViewer.md).

## Theming

- **SbThemeProvider** — Theme and direction context for the component tree.
