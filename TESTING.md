# StartOS acceptance record

## SDK 5 candidate

Tested local package 0.1.0-beta.4:2, source commit 0c335636fb056505ea8f6307bf017e378c15df11. The local release tag is v0.1.0-beta.4_2. Start CLI 3.0.0 reported SDK 5.0.1, minimum StartOS 0.4.3 and default locale en_US. The development signatures are for testing. See SHA256SUMS for the exact files.

Built x86-64 and ARM64 from a clean local checkout with npm ci, the SDK lint runner, TypeScript, Prettier, ncc, check-package.cjs and the verified OCI layout. Inspected both manifests and file trees, verified SHA-256 and ran the standalone loopback smoke test. The GitHub workflow itself was not triggered.

The isolated x86-64 StartOS 0.4.3 VM used QEMU/KVM and the network isolation described below.

| Check | Result |
| --- | --- |
| Populated upgrade | Upgraded revision 1 to the final revision 2 package. The original administrator signed in via headless Chromium. The previous MK4 registration and lab.gcode digest survived. StartOS reported healthy. |
| Clean installation | Confirmed an empty installed list before sideload. Chromium showed Welcome to Prusa Connect and Start the setup. Logs contained the one-time setup_code field. Completed initial account creation and manual admission via the setup API. |
| Authentication | Signed in through Chromium and loaded the dashboard. Anonymous device listing returned HTTP 401. The server process ran as UID and GID 10001. |
| Printer | Prusa’s MK4 simulator ran in a loopback-only namespace with no WAN route. The sole relay pointed to the VM printer port. Approved one device via API and confirmed idle state, nozzle and bed readings in the browser. |
| Service restart | The same printer ID reconnected. The SHA-256 of /storage/revision2.txt stayed 71a06976bab0aa0c2594f0ce569a138476e6f412b1efdd4d8f71802231b661fb. |
| Backup and clean reinstall | Stopped the service and backed up to a new StartOS local target. Both server and package errors were null. Uninstalled, verified an empty package list and reinstalled. Fresh setup code and healthy status confirmed teardown. |
| Restore | Removed the clean instance and restored the new backup. Re-enabled the guest LAN bindings and updated the loopback forward for the newly assigned UI port. Verified the file digest, administrator login, health and original connected printer ID without new approval. Chromium displayed the idle printer again. |
| VM reboot | The restored service started automatically. Authentication, the storage digest, health and the original online MK4 identity all passed. |

Browser tests used isolated HTTP loopback forwarding. Physical hardware, ARM64 runtime, LAN HTTPS certificates, a routed VLAN, remote backups and actual printing remain untested. No registry release or external submission was made.

## Historical results for revisions 0 and 1

Tested the signed development builds locally with Start CLI 3.0.0. StartOS 0.4.3 x86-64 ran in QEMU/KVM under Ubuntu WSL2 with UEFI, four vCPUs, 6 GiB RAM and an 80 GiB sparse virtual disk. Verified the slim ISO against the [official BLAKE3 digest](https://github.com/Start9Labs/start-technologies/releases/tag/start-os%2Fv0.4.3). No external registry was used. Build tools and simulator dependencies were downloaded separately on the host.

| Test | Observation |
| --- | --- |
| Install and upgrade | Sideloaded revision 0 on the empty server. It installed but failed to run with open_tree_attr IDMAP permission errors. Installed revision 1 over it. StartOS reported installed and healthy. |
| Permissions | The four volume mount roots belonged to prusa. Running id inside the service returned UID and GID 10001. |
| Authentication | Completed first run using the one-time log code. Required password login, selected manual printer approval and restarted. Anonymous device listing returned 401. |
| Isolation | QEMU user networking used restrict=on and loopback forwards. The VM logged a WAN IP lookup timeout. The simulator ran in its own Linux network namespace with no WAN route and a single Unix socket relay to the forwarded printer listener. A web readiness request on the printer listener returned 404. |
| Printer | Approved one simulated MK4 on firmware profile 6.4.0. The devices API reported the xBuddy connection online. It reconnected after service restart. |
| Persistence | Wrote a text sentinel directly under /storage from the subcontainer. Its SHA-256 remained 72a6627dccaae0c8d4251ad055582f76f79815bd0ec0a4ea8c0da9f66b45e3d9 after restart and restore. |
| Recovery | Stopped the service and backed it up to a StartOS local target. Server and package errors were null. Uninstalled with data, verified the installed list was empty and restored with package backup restore. Confirmed the same package version, administrator login, health, file digest, device UUID and live connection without reapproval. |
| Full VM restart | After a StartOS reboot the health check passed, the file digest matched, the same administrator could log in and the original printer ID was online. |

## Repeat the offline test

Use a disposable VM without real jobs. Forward only local management, browser and printer ports. The web port is dynamic. Use StartOS to enable private LAN access on the printer binding. After restoring, inspect both bindings again. The guest HTTP port changed from 56638 to 61232 here. Re-enable required addresses and update forwarding before diagnosing a connection failure. Use StartOS HTTPS for normal administration. The test used temporary HTTP over isolated loopback forwarding.

Build tools/printersim from the upstream commit in README with Go 1.27.5. Install socat and iproute2 and place printersim on PATH. On Linux with user namespaces enabled run the following from the wrapper repository.

~~~sh
PRINTER_PORT=19081 DURATION=10m bash offline-printer.sh
~~~

Approve only the expected LABMK4 device. Observe it under devices, restart the service, and follow the backup procedure in README. Use a test-only server for uninstall and restore. Never delete a live service to test a backup. A local backup on the same disk does not protect against disk failure.

## Historical scope

This covers the service API, StartOS lifecycle and simulated device transport. It does not cover a physical VLAN, printer hardware, browser workflows, actual print jobs, ARM64 execution, remote backups, disaster recovery to a different server or a populated upgrade between different Prusa releases.
