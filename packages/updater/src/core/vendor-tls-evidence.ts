import type { VendorTlsEvidence } from "./platform-tls"

/** Reviewed evidence for withholding the Android platform default. Each source
 * establishes a different network path or deployed service protection. */
export const vendorTlsEvidence: readonly VendorTlsEvidence[] = [
  {
    vendor: "Google LLC",
    kind: "first-party-pq-tls",
    url: "https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now",
    retrieved_at: "2026-12-11T01:27:00Z",
    summary: "Google reports production post-quantum protection for traffic to its own collaboration and cloud services.",
  },
  {
    vendor: "Meta Platforms, Inc.",
    kind: "bundled-network-stack",
    url: "https://engineering.fb.com/2020/10/21/networking-traffic/how-facebook-is-bringing-quic-to-billions/",
    retrieved_at: "2026-12-11T01:27:00Z",
    summary: "Meta documents use of its own Fizz and Proxygen network stack in its mobile apps.",
  },
  {
    vendor: "Microsoft Corporation",
    kind: "bundled-network-stack",
    app: "android-apps/com.microsoft.teams",
    url: "https://learn.microsoft.com/en-us/officeupdates/teams-app-versioning",
    retrieved_at: "2026-12-11T01:27:00Z",
    summary: "Microsoft publishes SlimCore releases alongside Teams for Android. This calling stack makes Conscrypt insufficient for an app-wide inference.",
  },
]
