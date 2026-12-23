#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
props="$root/versions.props"

blazor_version="$(sed -n 's:.*<SufiBlazorVersion>\(.*\)</SufiBlazorVersion>.*:\1:p' "$props" | tail -n 1 | tr -d '[:space:]')"

if [ -z "$blazor_version" ]; then
  echo "versions.props must declare SufiBlazorVersion." >&2
  exit 1
fi

if [ -n "${GITHUB_OUTPUT:-}" ]; then
  echo "blazor_version=$blazor_version" >> "$GITHUB_OUTPUT"
fi

printf 'SufiBlazorVersion=%s\n' "$blazor_version"
