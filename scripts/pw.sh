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
# Headless runs use chrome-headless-shell, not the installed Google Chrome: macOS quits an app that
# shows no window after about 30s, in the middle of a long run. --headed, HEADED=1 and login open the
# installed Chrome. Set CHROME_PATH to use another Chromium build for everything.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
tools="${UXLAB_TOOLS:-$HOME/.cache/uxlab/tools}"

setup() {
  command -v node >/dev/null || { echo "Node.js 18+ is required." >&2; exit 2; }
  mkdir -p "$tools"
  [ -f "$tools/package.json" ] || echo '{"private":true}' > "$tools/package.json"
  (cd "$tools" && npm install --silent --no-audit --no-fund playwright-core@latest axe-core@latest \
    && ./node_modules/.bin/playwright-core install chromium-headless-shell ffmpeg >/dev/null)
  echo "uxlab tools ready in $tools ($(node -p "require('$tools/node_modules/playwright-core/package.json').version") playwright-core)"
}

# The build this playwright-core expects; it changes when setup updates the tools.
headless_shell() {
  local dir
  dir="$("$tools/node_modules/.bin/playwright-core" install --dry-run chromium-headless-shell | sed -n 's/.*Install location: *//p' | head -1)"
  [ -d "$dir" ] || "$tools/node_modules/.bin/playwright-core" install chromium-headless-shell >&2 || return 1
  find "$dir" -type f \( -name chrome-headless-shell -o -name headless_shell -o -name '*headless-shell.exe' \) | head -1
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
case " $* " in *" --headed "*|" login "*) HEADED=1 ;; esac
if [ -z "${CHROME_PATH:-}" ] && [ "${HEADED:-}" != 1 ]; then
  CHROME_PATH="$(headless_shell)" || true
  [ -n "$CHROME_PATH" ] && export CHROME_PATH || { unset CHROME_PATH; echo "pw.sh: no chrome-headless-shell, using the installed Chrome (macOS may close it after 30s)" >&2; }
fi
exec node "$tools/$(basename "$src")" "$@"
