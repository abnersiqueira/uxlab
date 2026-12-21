#!/usr/bin/env bash
# Runs uxlab's Playwright scripts with playwright-core and axe-core from ~/.cache/uxlab/tools,
# never from the project: nothing is added to the project's package.json.
#
#   pw.sh setup                         install or update the tools (run once per machine)
#   pw.sh validate <cmd> <url> [...]    scripts/validate.cjs: shots | a11y | keys | contrast | sweep | login
#   pw.sh capture <url> [...]           scripts/capture.cjs: reference capture with design DNA
#   pw.sh shifts <cmd> [...]            Emil Kowalski's fix-layout-shift recorder: run | login | compare
#
# The script is copied into the tools folder before it runs, so Node resolves playwright-core
# there and never from a stray node_modules higher up the tree (for example ~/node_modules).
# Uses the installed Google Chrome; set CHROME_PATH to use another Chromium build.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
tools="${UXLAB_TOOLS:-$HOME/.cache/uxlab/tools}"

setup() {
  command -v node >/dev/null || { echo "Node.js 18+ is required." >&2; exit 2; }
  mkdir -p "$tools"
  [ -f "$tools/package.json" ] || echo '{"private":true}' > "$tools/package.json"
  (cd "$tools" && npm install --silent --no-audit --no-fund playwright-core@latest axe-core@latest \
    && ./node_modules/.bin/playwright-core install ffmpeg >/dev/null)
  echo "uxlab tools ready in $tools ($(node -p "require('$tools/node_modules/playwright-core/package.json').version") playwright-core)"
}

[ $# -ge 1 ] || { sed -n '2,12p' "$0" >&2; exit 1; }
cmd="$1"; shift
case "$cmd" in
  setup) setup; exit 0 ;;
  validate) src="$here/validate.cjs" ;;
  capture)  src="$here/capture.cjs" ;;
  shifts)   src="$here/../skills/uxlab/vendor/fix-layout-shift/scripts/shifts.cjs" ;;
  *) sed -n '2,12p' "$0" >&2; exit 1 ;;
esac

[ -d "$tools/node_modules/playwright-core" ] && [ -d "$tools/node_modules/axe-core" ] || setup >&2
cp "$src" "$tools/.$$.tmp" && mv -f "$tools/.$$.tmp" "$tools/$(basename "$src")" # atomic: runs may overlap
export UXLAB_ROOT="$here/.."
exec node "$tools/$(basename "$src")" "$@"
