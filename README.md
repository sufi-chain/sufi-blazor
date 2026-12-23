# SufiBlazor

![SufiBlazor](docs/assets/sufi-Blazor-baner.png)

[![GitHub release](https://img.shields.io/github/v/release/sufi-chain/sufi-blazor?include_prereleases&sort=semver)](https://github.com/sufi-chain/sufi-blazor/releases/latest)
[![NuGet](https://img.shields.io/nuget/vpre/SufiChain.SufiBlazor)](https://www.nuget.org/packages/SufiChain.SufiBlazor)
[![License: MIT](https://img.shields.io/github/license/sufi-chain/sufi-blazor)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/sufi-chain/sufi-blazor)](https://github.com/sufi-chain/sufi-blazor/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sufi-chain/sufi-blazor)](https://github.com/sufi-chain/sufi-blazor/network/members)
[![GitHub issues](https://img.shields.io/github/issues/sufi-chain/sufi-blazor)](https://github.com/sufi-chain/sufi-blazor/issues)
[![GitHub last commit](https://img.shields.io/github/last-commit/sufi-chain/sufi-blazor)](https://github.com/sufi-chain/sufi-blazor/commits)

SufiBlazor is an independent Blazor UI component library and design system for ASP.NET Core 10+ applications. It can be used inside Sufi Platform, and it can also be used without Sufi Platform, ABP, or SufiTheme. Any Blazor project that targets modern ASP.NET Core can use it as its primary UI layer.

For Sufi Platform, SufiBlazor is the default component system used by generated hosts and first-party modules. Outside Sufi Platform, it can still be adopted on its own as a self-contained component library for forms, data display, overlays, navigation, theming, RTL support, and application-level UI composition.

## Install

```bash
dotnet add package SufiChain.SufiBlazor --prerelease
```

Package id: `SufiChain.SufiBlazor`. License: MIT. Full host setup is in [docs/installation.md](docs/installation.md).

## What SufiBlazor is

SufiBlazor provides:

- reusable `Sb*` components for interactive UI
- a design-token-based theming model
- RTL and Persian-friendly UI support alongside standard LTR usage
- date and range picker components that support Gregorian, Persian Shamsi, and Hijri scenarios
- a component set that does not depend on Bootstrap, Tailwind, ABP UI, or Blazorise

## Solution

Open `SufiChain.SufiBlazor.slnx` from the repository root to work on the component library, demo projects, and tests together.

The solution contains:

- `src/SufiChain.SufiBlazor/SufiChain.SufiBlazor.csproj`
- `src/SufiChain.SufiBlazor.Demo.Localization/SufiChain.SufiBlazor.Demo.Localization.csproj`
- `src/SufiChain.SufiBlazor.Demo/SufiChain.SufiBlazor.Demo.csproj`
- `tests/SufiChain.SufiBlazor.Tests.csproj`

Editor TypeScript lives in `frontend/` (Vite). `npm run check` there writes committed static assets into `src/SufiChain.SufiBlazor/wwwroot/_sufi/editors/` and `sufiblazor-editors.css`. Hosts that project-reference the library (including `hosts/SufiChane.SufiPlatform`) pick those files up as Razor static web assets; `dotnet build` does not run Node.

## Repository

The canonical Git repository is `https://github.com/sufi-chain/sufi-blazor`.

## Where it can be used

You can use SufiBlazor in:

- Sufi Platform hosts and modules
- ABP-based Blazor applications
- plain ASP.NET Core Blazor applications
- internal business applications that only need the component library without the rest of Sufi Platform

In other words, SufiBlazor is a standalone product that Sufi Platform consumes, not a component set that only works inside the platform.

## Relationship to Sufi Platform

Inside Sufi Platform:

- `SufiBlazor` provides the base UI component system. This repository stays MIT and independent
- `SufiTheme` provides the host shell, layout, and branded navigation frame. Its source is in the Sufi Platform repository under `framework/SufiChain.SufiTheme*`, licensed AGPL-3.0-only, and versioned with `SufiVersion`
- Sufi Platform provides the broader platform abstractions, modules, and host integration patterns

That relationship is important, but it should not hide the fact that SufiBlazor can also be used on its own in any Blazor project targeting ASP.NET Core 10+.

## What this docs section covers

This section focuses on the way Sufi Platform developers and product teams use SufiBlazor in real projects.

It covers:

- component categories and platform-facing usage patterns
- installation guidance for host applications
- localization, RTL, and theming behavior
- integration notes that matter when SufiBlazor is the UI base for a generated product

It does not try to become the complete internal engineering manual for the independent SufiBlazor repository.

## Documentation structure

```
docs/
├── components/         # Component reference by category
├── installation.md     # How to consume the library in a host app
├── localization.md     # Localization and RTL guidance
├── theming.md          # Theme usage and customization
├── overview.md         # Platform-facing usage overview
└── README.md           # This file
```

## Build, test, and publish

```bash
dotnet restore SufiChain.SufiBlazor.slnx
dotnet build SufiChain.SufiBlazor.slnx -c Release
dotnet test tests/SufiChain.SufiBlazor.Tests.csproj -c Release
```

Package versions live in `versions.props`. `SufiBlazorVersion` is the library pin. A nuget.org publish uses the tag `nuget-v<SufiBlazorVersion>` from this repository. GitHub Actions on `dev`, `main`, and pull requests restore, build, test, pack, and run the editor checks.

## License

SufiBlazor is licensed under the MIT License. See `LICENSE` for the full license text.

## When to read next

- Open `docs/installation.md` when you want to add SufiBlazor to a host application.
- Open `docs/overview.md` when you want guidance on how the platform uses the library.
- Open `docs/theming.md` and `docs/localization.md` when the product needs custom branding, RTL, or Persian-oriented behavior.
