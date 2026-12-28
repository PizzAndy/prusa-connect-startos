const assert = require('node:assert/strict')
const fs = require('node:fs')
const m = require('./javascript').manifest
assert.equal(m.id, 'prusa-connect')
assert.equal(m.sdkVersion, require('./package.json').dependencies['@start9labs/start-sdk'])
assert.equal(m.defaultLocale, 'en_US')
assert.deepEqual(m.volumes, ['main'])
assert.deepEqual(m.images.connect.arch, ['x86_64', 'aarch64'])
for (const lang of ['en_US', 'es_ES', 'de_DE', 'fr_FR', 'pl_PL']) {
  assert.ok(m.description.short[lang] && m.description.long[lang] && m.releaseNotes[lang], lang)
}
const [version, revision] = m.version.split(':')
assert.match(revision, /^\d+$/)
const tag = m.images.connect.source.dockerTag
assert.equal(tag.split('@')[0], 'ghcr.io/prusa3d/prusa-connect:' + version)
assert.match(tag, /@sha256:[a-f0-9]{64}$/)
assert.ok(fs.readFileSync('fetch-image.py','utf8').includes(tag.split('@')[1]))
assert.ok(fs.statSync('icon.svg').size <= 40960)
console.log('Checked package for local tag v' + version + '_' + revision)
