#!/usr/bin/env bash
# Derived from Sumi 4.2.0 by Phazur Labs (Apache-2.0), scripts/capture.mjs, upstream commit 3a3693b.
# Modified by uxlab: entry point for scripts/capture.cjs (playwright-core, installed Chrome). See NOTICE.
#
#   capture.sh <url> [url…] [--out .uxlab/refs] [--steps 4] [--headed]
#   capture.sh --from .uxlab/refs/awwwards.json [--pick slug1,slug2]
#
# Captures load in a clean headless Chrome, never in the person's signed-in profile.
exec "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/pw.sh" capture "$@"
