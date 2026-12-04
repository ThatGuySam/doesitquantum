# Tailscale, WireGuard and Omarchy

The December 2026 review established which component earns each catalog rating. As of December 4, the headline follows key exchange when it applies.

| Entry | Evidence to revisit |
| --- | --- |
| [Tailscale](../../catalog/vpn/tailscale.md) | Compatible peers use hybrid key exchange by default starting in v1.106.3. Tailnet Lock still signs node keys with Ed25519. |
| [WireGuard](../../catalog/vpn/wireguard.md) and [WireGuard protocol](../../catalog/vpn/wireguard-protocol.md) | Stock WireGuard uses classical key exchange. A separately provisioned preshared key can protect recorded traffic. |
| [Omarchy](../../catalog/os/omarchy.md) | The v4.5.0 observations cover OpenSSL TLS, OpenSSH client preferences and explicitly selected ML-DSA signatures. |

For the next Tailscale release, check both the [release notes](https://tailscale.com/changelog) and the Tailnet Lock signing implementation. To reproduce the tunnel check, use the [two-peer handshake test](https://github.com/tailscale/wireguard-go/blob/a8c4fbf26d6c/device/device_test.go#L900-L935) from the WireGuard fork pinned by v1.106.3. For Omarchy, use the installed packages from the release channel being assessed. Its [stable mirror](https://omarchy.org/manual/updates/) can trail Arch.
