#!/usr/bin/env bash
# Builds release/Robokart-Setup-<version>.exe from release/win-unpacked using NSIS.
# On Windows you can instead simply run:  npx electron-builder --win nsis
set -euo pipefail
cd "$(dirname "$0")/../installer"
VERSION=$(node -p "require('../package.json').version")
if command -v makensis >/dev/null; then MAKENSIS=makensis; else
  MAKENSIS=$(find ~/.cache/electron-builder -path '*nsis-3*/linux/makensis' -type f | head -1)
  export NSISDIR="$(dirname "$(dirname "$MAKENSIS")")"
fi
"$MAKENSIS" -V2 -DVERSION="$VERSION" robokart-installer.nsi
