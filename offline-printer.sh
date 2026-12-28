#!/bin/bash
set -euo pipefail
# Run with a locally forwarded printer port and upstream printersim in PATH.
if [[ ${1:-} == inside ]]; then
  ip link set lo up
  if ip route get 1.1.1.1 2>/dev/null; then exit 1; fi
  echo "Simulator namespace has only loopback and no WAN route."
  socat TCP4-LISTEN:8081,bind=127.0.0.1,reuseaddr,fork UNIX-CONNECT:"$2" &
  relay=$!
  trap 'kill "$relay" || true' EXIT
  sleep 1
  printersim -url http://127.0.0.1:8081 -model MK4 -serial LABMK4 -cameras=false -duration "${DURATION:-10m}"
else
  dir=$(mktemp -d)
  socat UNIX-LISTEN:"$dir/device",fork TCP4:127.0.0.1:"${PRINTER_PORT:-19081}" &
  relay=$!
  trap 'kill "$relay" || true; rm -f "$dir/device"; rmdir "$dir"' EXIT
  unshare -Urn bash "$0" inside "$dir/device"
fi