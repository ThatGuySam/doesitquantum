---
schema_version: 3
description: The Chromium network stack uses BoringSSL to handle TLS.
description_source: https://new.chromium.org/developers/design-documents/network-stack/
latest_known_version: "159.0.8154.59"
latest_known_version_source: https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions.json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-13
applicability:
  value: applicable
  reason_code: direct
  reason: The Chromium network stack uses BoringSSL to handle TLS.
aliases: []
id: chromium
name: Chromium browser networking
kind: software
ecosystem: tool
vendor: Chromium project
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  algorithm: X25519MLKEM768
  note: Chromium sets its own TLS group list, with X25519MLKEM768 first and sent as a key share. The ML-KEM group is on by default in desktop builds since 131. Embedders and enterprise policy can change the list, and the connection is hybrid only when the server supports it.
  since_version: "131"
  sources:
    - id: chromium-159-groups
      url: https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/net/ssl/ssl_config_service.cc?format=TEXT
      title: Chromium 159.0.8154.59 · net/ssl/ssl_config_service.cc
      published: null
      accessed: 2026-12-13
      quote: "{.group_id = SSL_GROUP_X25519_MLKEM768, .send_key_share = true},"
    - id: chromium-131-mlkem
      url: https://chromium.googlesource.com/chromium/src/+/refs/tags/131.0.6778.69/net/base/features.cc?format=TEXT
      title: Chromium 131.0.6778.69 · net/base/features.cc
      published: null
      accessed: 2026-12-13
      quote: 'BASE_FEATURE(kUseMLKEM, "UseMLKEM", base::FEATURE_ENABLED_BY_DEFAULT);'
    - url: https://new.chromium.org/developers/design-documents/network-stack/
      title: Chromium browser networking upstream source
      published: null
      accessed: 2026-12-10
      quote: uses BoringSSL to handle the TLS connection logic
signatures:
  status: pq-opt-in
  algorithm: ML-DSA-44/65/87
  note: Chromium 159 lists ML-DSA first among the signature schemes it accepts from a TLS server. No publicly trusted certificate authority issues ML-DSA certificates, so this needs a privately installed trust anchor. Public websites still use classical certificates.
  since_version: null
  requires:
    - private-pki
  sources:
    - id: chromium-159-verify
      url: https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/net/socket/ssl_client_socket_impl.cc?format=TEXT
      title: Chromium 159.0.8154.59 · net/socket/ssl_client_socket_impl.cc
      published: null
      accessed: 2026-12-13
      quote: "SSL_SIGN_ML_DSA_44,"
summary: Chromium offers hybrid X25519MLKEM768 key exchange by default on desktop since 131. It accepts ML-DSA signatures from servers only with a privately installed trust anchor.
last_verified: 2026-12-13
confidence: primary
dependencies:
  - target: tool/boringssl
    basis: declared
    phase: runtime
    usage: possible
    constraint: BoringSSL built into the installed Chromium line, using Chromium TLS policy
    source: https://new.chromium.org/developers/design-documents/network-stack/
---

Chromium offers hybrid X25519MLKEM768 key exchange by default on desktop since 131. It accepts ML-DSA signatures from servers only with a privately installed trust anchor.

This entry covers the open-source Chromium network stack. Browsers built on it, such as Chrome, Edge and Brave, have their own entries and can differ. The cited source links return base64-encoded text.
