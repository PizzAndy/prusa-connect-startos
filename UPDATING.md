# Maintaining Prusa Connect Local

## Reproduce a build

Use Linux with Git, Node 22, npm, jq, make and [Start CLI](https://docs.start9.com/packaging/environment-setup.html). Initialize an enclosing workspace with `start-cli s9pk init-workspace`. Clone into a child folder and run these commands there. Initialize an identity once and protect the private key outside the repo.

```sh
npm ci
npx tsc --noEmit
node node_modules/@start9labs/start-sdk/lint.mjs
npx ncc build startos/index.ts -o javascript
node check-package.cjs
start-cli init-key
make x86
make arm
```

The standard build uses Docker or Podman. For a daemon-free build with curl and Python, replace the make steps with `python3 fetch-image.py` and `bash pack-local.sh`. The fetcher checks the pinned OCI index and blobs. The helper adapts the compiled image source to Start CLI’s local OCI layout. Keep the verified cache private and rerun the fetcher before packing. Run `sha256sum prusa-connect-*.s9pk > SHA256SUMS` for these filenames.

## Track releases

Review [Prusa releases](https://github.com/prusa3d/prusa-connect/releases), licensing, advisories and upstream image signing instructions. The current beta is pinned to upstream commit 8e1f3838cb1da55cf56d523ea7f607f75b16210e. Use the release tag without its v prefix and pin the multiarch digest in startos/manifest/index.ts and fetch-image.py together. Check both platform descriptors. Review UID/GID, paths, CLI flags, authentication and readiness before changing images. Compare assets/config.yaml against the matching upstream config and retain the intentional disabling of discovery and self-updates. The unmodified icon is from frontend/public/icons/icon.svg in the same upstream release, subject to Prusa’s license. Retain the four license terms and visible attribution.

Check `npm view @start9labs/start-sdk version`, update the exact pin and lockfile and review SDK changes. For wrapper changes, increment the downstream revision in startos/versions/current.ts. Keep the previous entry under its tag name, import it in versions/index.ts and test upgrades with populated data. Never silently downgrade a migrated database. Translate new strings, descriptions and release notes. Use the tag convention v0.1.0-beta.4_2 for package 0.1.0-beta.4:2. Keep the old public tag intact.

## Review

Use the local next branch for changes. PR checks target main and require no publishing secrets. Follow [Start9’s checklist](https://docs.start9.com/packaging/publishing.html) and [test procedures](TESTING.md). Test each advertised architecture before recommending it. Confirm the security contact is monitored. Before authorizing registry builds, clarify redistribution with Prusa and Start9. Free downloads alone do not establish registry rights. The commercial use restrictions and Micro revenue limit are in LICENSE. Record any permission separately.

Community review starts by email. Use the Start9-Community fork for later changes and disclose accurate agent metadata in assisted PRs. A merge on that fork can publish to community-beta. Coordinate release automation and signing with Start9 there. Retest those artifacts before requesting production promotion.
