#!/bin/bash
set -euo pipefail
binary=$(realpath "$1")
dir=$(mktemp -d)
mkdir -p "$dir"/{config/config.d,data,storage,files}
cp assets/config.yaml "$dir/config/"
cd "$dir"
trap 'if [[ -n ${pid:-} ]]; then kill "$pid" || true; fi; rm -rf "$dir"' EXIT
core=("$binary" core -addr 127.0.0.1:18080 -printer-addr 127.0.0.1:18081)
start(){
 "${core[@]}" >log 2>&1 &
 pid=$!
 for i in {1..25}; do
   if "${core[@]}" healthcheck 2>/dev/null; then return; fi
   sleep .3
 done
 tail log | grep -v setup_code
 exit 1
}
start
curl -fsS http://127.0.0.1:18080/api/v1/readiness
code=$(sed -nE 's/.*setup_code=([A-Z0-9-]+).*/\1/p' log | head -1)
test -n "$code"
curl -fsS -H 'Content-Type: application/json' -d "{\"code\":\"$code\",\"mode\":\"required\",\"account\":{\"username\":\"admin\",\"password\":\"$(openssl rand -hex 18)\"},\"admission\":\"ask\"}" http://127.0.0.1:18080/api/v1/setup >/dev/null
kill "$pid"; wait "$pid"; pid=
test -s config/config.d/authz.db
start
! grep -q setup_code log || exit 1
curl -fsS http://127.0.0.1:18080/api/v1/readiness
curl -sS -o /dev/null -w 'Printer listener HTTP %{http_code}\n' http://127.0.0.1:18081/api/v1/readiness
