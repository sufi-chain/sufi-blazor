# Changelog

All notable changes to SufiBlazor are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0-beta.15.0.0] - Unreleased

### Fixed

- Tooltips dispose their show and hide timers when the component is torn down.
- Drag-and-drop items no longer write diagnostic messages to the browser console.
- File upload, tag input, and conversation composer use localized labels.
- Map loading no longer writes a Leaflet CDN fallback message to the browser console.
- Form, data, conversation, navigation, overlay, feedback, and builder chrome use localized defaults.
- Unnamed radio groups keep one generated name, validation listeners dispose, and slug validation uses the typed draft.
- Disabled nav items no longer navigate, non-modal drawers open without a modal backdrop, and the document viewer keeps `auto` text direction.

## [0.1.0-beta.14.0.0] - Unreleased

### Breaking changes

- App-shell chrome moved from `SufiChain.SufiBlazor` to `SufiChain.SufiTheme.Blazor`: `SbAppShell`, `SbAppShellVariant`, `SbDualSidebar`, `SbTopBar`, `SbSidebar`, `SbIconRail`, and `SbExpandPanel` (shipped there as `SufiAppShell`, `SufiAppShellVariant`, `SufiDualSidebar`, `SufiTopBar`, `SufiSidebar`, `SufiIconRail`, and `SufiExpandPanel`). Point the package reference at `SufiChain.SufiTheme.Blazor` and switch `@using` to `SufiChain.SufiTheme.Blazor.Components.Layout`. Layout primitives (`SbStack`, `SbGrid`, `SbContainer`, `SbSpacer`) stay in this package.
- Legacy editors `SbMarkdownEditor`, `SbMarkEditor`, and `SbMarkdownViewer` were removed. Use `SbRichTextEditor`, `SbCodeEditor`, `SbDocumentDiffEditor`, and `SbDocumentViewer`.

### Added

- Settings layout and section rail, including collapse-to-icons, a leave dialog, and a loading skeleton.
- Data-grid filtering, selection, and card layouts, plus opt-in `SbSelect` virtualization.
- Toggle groups, a second series on line and bar charts, and drag-and-drop insertion index and gap.
- Unified document editors, a Persian palette, and Google and Microsoft glyphs.

### Changed

- Editor script is built with Vite under `frontend/` and committed into the package static assets.
- Dark theme tokens paint before the circuit replaces the light classes.

### Fixed

- Text fields keep typed characters on a slow circuit, wrap validation messages, and commit tags on comma, Enter, and paste.
- Number fields keep decimal fractions and an out-of-range value when clamp is off.
- Data grid waits out filter debounce, shows a visible skeleton, and uses a culture-aware date filter.
- Dialogs trap Tab, restore focus, and ignore the cancel attribute after the circuit is gone.
- Settings save validation, section query updates without a reload, and a rate edit enables save in the same input event.
- Switches and checkboxes expose their checked state, and `prefers-reduced-motion` is honored.

## [0.1.0-alpha.1.0] - 2026-08-08

### Added

- First public package (nuget.org).
