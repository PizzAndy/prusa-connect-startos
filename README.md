<p align="center"><img src="icon.svg" alt="Prusa Connect" width="21%"></p>

# Prusa Connect Local on StartOS

> Upstream behavior applies unless documented here. See [Documentation](instructions.md#documentation) for Prusa’s guides.

This free, noncommercial, community-maintained package runs [Prusa Connect](https://github.com/prusa3d/prusa-connect) by Prusa Research a.s. on your own server. It manages local print files and compatible printers, including printers on an internet-blocked network. This is an independent project. Read the [license and notices](LICENSE) before use or redistribution. The [beta downloads](https://github.com/PizzAndy/prusa-connect-startos/releases) use development signing keys.

## Table of Contents

The following sections document the StartOS integration.

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

## Image and Container Runtime

The `connect` subcontainer runs the unmodified `ghcr.io/prusa3d/prusa-connect` image on x86-64 or ARM64. Startup changes ownership of four mount roots as root, then the image user `prusa` (UID/GID 10001) runs `/prusa_connect core` from `/`. Its embedded browser app and SQLite backend run in the same process. The wrapper supplies no environment variables.

## Volume and Data Layout

The private volume `main` preserves four subdirectories at the corresponding absolute paths.

| Mount | Contents |
| --- | --- |
| `/config/config.d` | Setup, authorization database, resource settings and modules |
| `/storage` | Local print library |
| `/data` | Application state |
| `/files` | Application files |

Temporary upload space in `/tmp` is disposable. Leave enough disk space for large uploads.

## File Models

There are no SDK file models. Each start mounts the packaged `assets/config.yaml` read-only at `/config/config.yaml`. The setup wizard and application maintain overrides in `/config/config.d`. Use the UI to change settings because Prusa can rewrite those files.

## Dependencies

No other StartOS service, cloud account, external database or message broker is required for local operation.

## Network Access and Interfaces

The two interfaces use separate TCP listeners. StartOS assigns the external ports. Check the current bindings after a restore.

| Interface | Host | Internal port | Purpose |
| --- | --- | --- | --- |
| Web UI (`ui`) | `ui-multi` | 8080 | Browser and API over HTTP behind StartOS HTTPS |
| Printer connection (`printer`) | `printers` | 8081 | Plaintext xBuddy registration and device traffic, preferred external port 8081 |

The printer initiates the connection. Limit the listener to trusted printer addresses and allow replies. Use a stable address across routed networks. Discovery is off. Optional integrations may use external services.

## Installation and First-Run Flow

For sideloading, verify the architecture and SHA-256 before installing the matching package. The core reports readiness before initial account setup. Follow [first run](instructions.md#first-run) to claim the instance and enable approval. Subsequent starts use the saved account and printer registrations.

## Actions

There are no StartOS package actions. Manage printers in the application.

## Tasks

There are no StartOS package tasks. Initial setup is handled by Prusa’s wizard.

## Health Checks

The `primary` check runs Prusa’s core healthcheck with a five-second timeout. A timeout or nonzero exit can indicate a startup, storage or configuration problem. Check the service logs and free space. A healthy core can have disconnected printers. For those, inspect LAN bindings, routing and registration status.

## Backups and Restore

StartOS backs up all of `main`, including credentials. Stop the service after jobs finish for a consistent offline copy. After recovery verify login, files and printer identity. A local backup shares the server’s failure risk. Keep an independent copy.

## Limitations and Differences

Upstream self-updates and discovery are disabled. Use StartOS updates. Changing internal ports or enabling TLS inside the app can break the bindings. Printer traffic is unencrypted. Avoid WAN exposure. ARM64 and physical printers still need testing. See [test evidence](TESTING.md) and [security reporting](SECURITY.md).

## Quick Reference for AI Consumers

These identifiers match the package runtime.

```yaml
package_id: prusa-connect
image: ghcr.io/prusa3d/prusa-connect
architectures: [x86_64, aarch64]
subcontainers: [connect]
volumes:
  main: [/config/config.d, /storage, /data, /files]
file_models: []
startos_managed_env_vars: []
dependencies: []
interfaces:
  ui: { type: ui, port: 8080 }
  printer: { type: api, port: 8081 }
actions: []
tasks: []
health_checks: [primary]
```
