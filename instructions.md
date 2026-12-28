# Prusa Connect Local

Community beta built on Prusa Connect by Prusa Research a.s. Read the bundled OCL v1.1 + Micro v1 + NoSaaS v1 + SWAtt v1 terms before use. Keep this service private.

## First run

1. Start the service. Open its logs privately and copy the temporary setup code. Restart for a fresh code if needed.
2. Open Web UI via StartOS HTTPS. Require sign-in, create an administrator and choose manual printer approval. Keep /storage as the upload directory. Leave internal HTTP on 8080 and printer TLS off. StartOS handles browser HTTPS. Leave network discovery off.
3. Finish setup and restart the service. Check the logs for xBuddy admission set to ask. Readiness checks the core, not printer reachability.

## Isolated printer network

Give the server a stable LAN address. In StartOS expose only the Printer connection on the private LAN and check its actual external TCP port (8081 preferred). This separate listener carries unencrypted traffic including print data and tokens. Use only on a trusted, segmented path. Do not forward it from the Internet. Allow printer IPs to that address and port with established replies. Block printer WAN and other inter-VLAN traffic. Supply DHCP and local time or DNS if needed. No multicast relay is needed.

Keep a copy of the previous printer settings. Set the printer address in the web app to the private HTTP origin or save this as prusa_printer_settings.ini at the root of a USB drive, substituting the LAN IPv4 address and assigned port.

```ini
[service::connect]
hostname = 192.168.10.20
port = 8081
tls = false
```

On compatible firmware choose Settings → Network → Prusa Connect → Load Settings, enable Connect and select Add Printer to Connect. This can replace a cloud registration. Compare the displayed code and device identity before accepting in Add a printer. If nothing appears, check the external port, routing and firewall logs. Never use localhost or an internal container IP.

## Backups and updates

Finish jobs and uploads, stop the service and take a StartOS backup. Protect backups like credentials. Update through StartOS only. Verify login, stored files and pairing after restart. To roll back, restore the previous package and its matching backup together on an isolated host. Never run two restored copies against the same printers.
