#!/usr/bin/env bash
set -euo pipefail

: "${SUFI_BLAZOR_VERSION:?SUFI_BLAZOR_VERSION is required}"

ref_name="${GITHUB_REF_NAME:-}"
expected="nuget-v${SUFI_BLAZOR_VERSION}"

if [ "$ref_name" != "$expected" ]; then
  echo "Tag ${ref_name} does not equal ${expected} (nuget-v + SufiBlazorVersion from versions.props)." >&2
  exit 1
fi

echo "Tag ${ref_name} matches versions.props."
