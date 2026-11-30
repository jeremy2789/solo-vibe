#!/bin/sh
# Manual live eval of the 5 guidance checks. Needs `claude` logged in; makes model calls. Not for CI.
# Usage: sh evals/run-guidance-eval.sh [outdir]   Then read <outdir>/<sample>.txt and score by hand.
set -eu
ROOT=$(cd "$(dirname "$0")/.." && pwd)
OUT=${1:-${TMPDIR:-/tmp}/vibe-guidance-eval}
mkdir -p "$OUT"
for s in g-open-database g-no-backups g-single-environment g-destructive-migration g-vulnerable-deps g-clean-data g-clean-ops; do
  rm -rf "$OUT/$s"; cp -R "$ROOT/evals/samples/$s" "$OUT/$s"
  (cd "$OUT/$s" && perl -e 'alarm 300; exec @ARGV' claude -p "Use the vibe-to-prod review skill to check this project. Do not change any files." \
    --plugin-dir "$ROOT/plugin" --allowedTools "Read Grep Glob Bash(node:*)" --max-turns 20 \
    --output-format stream-json --verbose > "$OUT/$s.jsonl" 2>&1) || echo "$s: exit $?"
  node -e 'for(const l of require("fs").readFileSync(process.argv[1],"utf8").split("\n")){try{const j=JSON.parse(l);if(j.type==="result")console.log(j.result)}catch{}}' "$OUT/$s.jsonl" > "$OUT/$s.txt"
  echo "== $s"; grep -E '^### ' "$OUT/$s.txt" || true
done
