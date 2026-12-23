#!/usr/bin/env bash
set -euo pipefail

: "${PACKAGE_OUTPUT:?PACKAGE_OUTPUT is required}"
: "${NUGET_ORG_SOURCE_URL:?NUGET_ORG_SOURCE_URL is required}"
: "${NUGET_ORG_API_KEY:?NUGET_ORG_API_KEY is required}"
: "${VERSION:?VERSION is required}"

package_output="${PACKAGE_OUTPUT#./}"

mapfile -t packages < <(find "$package_output" -type f -name "*.${VERSION}.nupkg" ! -name '*.symbols.nupkg' | sort)
if [ ${#packages[@]} -eq 0 ]; then
  echo "No NuGet packages found for resolved version $VERSION in artifact."
  exit 1
fi

echo "Pushing ${#packages[@]} package(s) for version $VERSION to nuget.org: $NUGET_ORG_SOURCE_URL"

for package in "${packages[@]}"; do
  pushed=false
  for attempt in 1 2 3; do
    if dotnet nuget push "$package" \
      --source "$NUGET_ORG_SOURCE_URL" \
      --api-key "$NUGET_ORG_API_KEY" \
      --skip-duplicate; then
      pushed=true
      break
    fi
    echo "Push failed for $package (attempt $attempt/3)." >&2
    sleep $((attempt * 5))
  done
  if [ "$pushed" != true ]; then
    exit 1
  fi
done
