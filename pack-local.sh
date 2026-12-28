#!/bin/bash
set -euo pipefail
mkdir -p javascript-oci
node <<'NODE'
const fs = require('node:fs')
const tag = require('./javascript/index.js').manifest.images.connect.source.dockerTag
const digest = tag.split('@sha256:')[1]
if (!fs.existsSync('oci/blobs/sha256/'+digest)) throw Error('Missing pinned index')
const js = fs.readFileSync('javascript/index.js','utf8')
const bundle = js.replace(/dockerTag:\s*['"]ghcr.io\/prusa3d\/prusa-connect:[^'"]+['"]/, "ociLayout: {path:'oci'}")
if (js === bundle) throw Error('Unexpected bundle format')
fs.writeFileSync('javascript-oci/index.js',bundle)
NODE
for arch in x86_64 aarch64; do
 out=prusa-connect-$arch.s9pk
 start-cli s9pk pack --javascript javascript-oci --arch="$arch" -o "$out"
 start-cli s9pk inspect "$out" manifest | node -e 'let m=JSON.parse(require("fs").readFileSync(0)); console.log(m.id,m.version,m.images)'
 start-cli s9pk inspect "$out" file-tree | grep -E 'squashfs|index.js|config.yaml'
done