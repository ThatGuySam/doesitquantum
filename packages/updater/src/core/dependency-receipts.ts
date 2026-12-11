import type { DependencyReceipt } from "./commands/dependency-inference"

const meetSecurity = "https://support.google.com/meet/answer/9852160?hl=en-GB"
const webRtcBaseline = "https://www.rfc-editor.org/rfc/rfc8827.html#section-6.5"
const duckDuckGoProtocols = "https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/vpn/protocols"
const wireGuardProtocol = "https://www.wireguard.com/protocol/"

/** One receipt per reviewed default path. Platform availability by itself does
 * not identify an app's main transport, even for an inferred binding. */
export const dependencyReceipts: readonly DependencyReceipt[] = [
  {
    key: "android-apps/com.google.android.apps.tachyon", capability: "key_exchange",
    target: "protocol/webrtc-dtls-srtp",
    edge: { target: "protocol/webrtc-dtls-srtp", source: meetSecurity,
      constraint: "Default Google Meet for Android meeting media, bound to the WebRTC DTLS-SRTP baseline." },
    selection: "main-runtime-network", consumerVersion: null,
    supplierBinding: { kind: "protocol", revision: "RFC 8827 DTLS 1.2 interoperability baseline" },
    scope: "default Android meeting media", operation: { name: "media-keying", plane: "data", role: "peer", platform: "android" },
    classicalDefault: "Google documents DTLS/SRTP for meeting media. The WebRTC DTLS 1.2 baseline uses classical P-256 ECDHE.",
    selectionEvidence: { url: meetSecurity, retrieved_at: "2026-12-11T00:15:52Z",
      value: "security standards for Datagram Transport Layer Security (DTLS) and Secure Real-time Transport Protocol (SRTP)" },
    defaultEvidence: { url: webRtcBaseline, retrieved_at: "2026-12-11T00:15:52Z" },
  },
  {
    key: "desktop-apps/duckduckgo-duck-ai-vpn", capability: "key_exchange", target: "vpn/wireguard",
    edge: { target: "vpn/wireguard", source: duckDuckGoProtocols, constraint: "Traffic carried inside the DuckDuckGo VPN tunnel." },
    selection: "main-runtime-network", consumerVersion: "0.183.3.0",
    supplierBinding: { kind: "protocol", revision: "stock WireGuard Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s" },
    supplierScope: "stock-peer-tunnel", scope: "the enabled Windows VPN tunnel",
    operation: { name: "peer-session", plane: "data", role: "peer", platform: "windows" },
    classicalDefault: "DuckDuckGo documents WireGuard for its VPN tunnel. Stock WireGuard uses classical Curve25519 key exchange.",
    selectionEvidence: { url: duckDuckGoProtocols, retrieved_at: "2026-12-10T23:32:52Z",
      value: "DuckDuckGo VPN uses the fast and secure WireGuard protocol." },
    defaultEvidence: { url: wireGuardProtocol, retrieved_at: "2026-12-10T23:32:52Z" },
  },
]
