# Prusa Connect Local for StartOS

Free, noncommercial, community-maintained StartOS package for private, self-hosted printer management. Anyone can build it, report issues, review changes or help maintain releases. See [Contributing](CONTRIBUTING.md) and [Security](SECURITY.md). No paid service, cloud subscription or project account is required.

Experimental community build 0.1.0-beta.4:1, built on Prusa Connect by Prusa Research a.s. No affiliation or endorsement. Target StartOS systems supporting SDK 3.0.3 and CLI 3.0.0 packages. Tested on StartOS 0.4.3 in an x86-64 VM. See [test results](TESTING.md). ARM64 and physical printers still need validation.

## Install

Choose prusa-connect-x86_64.s9pk for Intel/AMD or prusa-connect-aarch64.s9pk for 64-bit ARM. Verify the SHA-256 against a trusted copy of SHA256SUMS. In StartOS use the local package upload/sideload option and review the identity and permissions before installing. These development artifacts use a local test identity. Do not trust that key for future production releases. Follow [setup, network and recovery instructions](instructions.md). After restore, recheck the assigned web port and re-enable the printer binding for the LAN address if needed. The VM required both steps. Avoid publishing the plaintext UI port to the LAN.

## Design and license review

Reviewed [upstream beta 4](https://github.com/prusa3d/prusa-connect/tree/v0.1.0-beta.4) at 8e1f3838cb1da55cf56d523ea7f607f75b16210e, especially docker/server, config/config.yaml and the [container guide](https://github.com/prusa3d/prusa-connect/blob/v0.1.0-beta.4/docs/src/content/docs/container.md). The stock Debian image runs the Go core with embedded Svelte UI as prusa (10001). SQLite, local accounts and filesystem storage need no external database, broker or identity provider. The image includes optional modules. Leave network-dependent integrations off for local use. No upstream binary or frontend changes.

The [Hello World](https://github.com/Start9Labs/hello-world-startos) scaffold provides the lifecycle, version graph and build conventions. [Vaultwarden](https://github.com/Start9Labs/vaultwarden-startos) illustrates a persistent single-service deployment. The SDK mounts the packaged YAML read-only. Relative paths resolve from /. The main volume mirrors config/config.d (setup, authorization DB, overlays and modules), data, files and storage. A short root setup step sets ownership on the four mount roots only. The daemon runs as UID/GID 10001. Temporary uploads under /tmp are disposable. Allow space for large jobs. The only YAML changes disable discovery and upstream self-upgrades/portal pairing. StartOS manages backups and upgrades. The core healthcheck exits nonzero on failed readiness. Printer disconnection alone should leave the UI usable.

[LICENSE](LICENSE) includes the [upstream terms](https://github.com/prusa3d/prusa-connect/blob/v0.1.0-beta.4/LICENSE) and MIT template notice. Treat the combined distribution as source-available under OCL v1.1 + Micro v1 + NoSaaS v1 + SWAtt v1. Preserve all four terms and visible creator credits in UI and source. Noncommercial derivative distribution must retain these terms. Commercial users face internal-use and copying restrictions, third-party service restrictions and a separate license requirement above EUR 1 million gross revenue in the last 12 months including covered affiliates. The threshold alone does not authorize redistribution. Review the full text including the data collection restriction. Obtain confirmation from Prusa and Start9 for registry redistribution and eligibility before publishing. No clearance is assumed.

## Build from a clean checkout

Use Linux, Git, Node 22, npm, make, jq and [Start CLI](https://docs.start9.com/packaging/environment-setup.html). Initialize a workspace outside this repository with start-cli s9pk init-workspace and put the checkout immediately inside it. Keep signing keys private and outside version control.

~~~sh
npm ci
npx tsc --noEmit
start-cli init-key
# Standard SDK build with Docker or Podman
make x86
make arm
~~~

For a daemon-free build with Python 3 and curl, replace the make commands with the following. The fetcher verifies the OCI index and every downloaded blob by SHA-256. The helper switches only the image source in a separate compiled bundle to CLI 3's local OCI layout because the pinned SDK types lack this variant.

~~~sh
npx ncc build startos/index.ts -o javascript
python3 fetch-image.py
bash pack-local.sh
sha256sum prusa-connect-*.s9pk > SHA256SUMS
~~~

## Acceptance tests

Run bash smoke.sh /absolute/path/to/prusa_connect with the matching Linux binary and free loopback ports 18080–18081. It creates disposable state, registers a random-password administrator and restarts. Expect two ready responses and HTTP 404 on the printer-only path. This does not exercise StartOS.

For each architecture, record hardware, OS, firmware, checksums and outcomes.

1. Inspect the manifest, file tree and signer. Sideload on a clean test machine. Verify setup code, HTTPS login, anonymous denial and readiness. Check logs for mount errors. Stop the core on a disposable test system and verify failed health or automatic recovery.
2. Pair a spare printer with WAN denied and multicast blocked. Check firewall counters, registration approval, telemetry, file transfer and a supervised small test print. Confirm the UI is inaccessible from the printer VLAN. Reboot both ends and verify reconnection.
3. Upload a known file, record its hash and settings, stop and back up. Restore to a clean isolated system. Check login, file hash, settings and registration before reconnecting hardware. Test disk pressure and failed uploads without risking production jobs.
4. Before each upgrade restore the previous release to a test server. Install over it and repeat the checks. Exercise recovery from the matching old backup. Never downgrade a migrated database in place.

## Maintenance and submission

Review upstream advisories, license, release notes, image architectures, user, paths and flags. Verify the release signature per upstream's cosign instructions. Update both digest pins, config and version together. Diff the release YAML and reapply the two local settings. Keep previous VersionInfo entries in the graph and implement explicit migrations for layout changes. Increment the package revision for wrapper changes. The first two revisions share a layout and their migrations are empty and downgrade is blocked. Run both builds and the acceptance matrix. Record hashes and publish only tested combinations.

Confirm the GitHub owner and enable private reporting before launch. Complete localization, CI and license review. Follow the [Community submission guide](https://docs.start9.com/packaging/publishing.html). Email submissions@start9.com the public repository link after clearance. Review changes on the Start9-Community fork, then use that fork for future PRs. Include required AI harness, model and effort metadata for assisted PRs. Merge builds go to community-beta. Retest those signed artifacts before requesting promotion by issue or email.
