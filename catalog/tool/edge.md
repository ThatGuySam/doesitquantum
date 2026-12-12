---
schema_version: 3
description: Microsoft Edge is a web browser.
description_source: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel
latest_known_version: 158.0.4370.61
latest_known_version_source: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-stable-channel
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "edge"
name: "Microsoft Edge"
kind: "app"
ecosystem: "tool"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: boringssl; 131.0.2903.48 switched from draft Kyber to ML-KEM and 147 removed the disable policy."
  sources:
    - url: "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel"
      title: "Archived release notes for Microsoft Edge Stable Channel | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Edge offers a key share prediction for hybrid ML-KEM (codepoint 0x11EC)."
    - url: "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/PostQuantumKeyAgreementEnabled"
      title: "Microsoft Edge Browser Policy Documentation PostQuantumKeyAgreementEnabled | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "If you enable or don't configure this policy, Microsoft Edge offers a post-quantum key agreement"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Microsoft’s Edge policy documents TLS post-quantum key agreement and the release notes identify the stable build. Upstream Chromium’s TLS verifier provides a lead. Microsoft’s evidence does not establish whether Edge enables the same ML-DSA verification schemes or which Edge certificate verifier policies apply.
  sources:
    - url: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/postquantumkeyagreementenabled
      title: Microsoft Edge — PostQuantumKeyAgreementEnabled
      published: null
      accessed: 2026-12-11
      quote: post-quantum key agreement
    - url: https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/net/socket/ssl_client_socket_impl.cc?format=TEXT
      title: Chromium 159.0.8154.59 SSL client
      published: null
      accessed: 2026-12-11
      quote: SSL_SIGN_ML_DSA_44, SSL_SIGN_ML_DSA_65, SSL_SIGN_ML_DSA_87,
summary: Microsoft Edge offers hybrid ML-KEM by default on supported versions. Policy can change the result. Post-quantum TLS authentication remains unverified.
last_verified: 2026-12-11
confidence: "primary"
statement_hosts:
  - "learn.microsoft.com"
statements:
  - url: "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel"
    title: "Microsoft Edge stable 131.0.2903.48 release notes"
    published: "2024-11-14"
    accessed: "2026-12-03"
    quote: "Edge offers a key share prediction for hybrid ML-KEM (codepoint 0x11EC)."
    publisher: "Microsoft"
    kind: "release-notes"
  - url: "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/PostQuantumKeyAgreementEnabled"
    title: "Microsoft Edge Browser Policy Documentation PostQuantumKeyAgreementEnabled"
    publisher: "Microsoft"
    published: null
    accessed: "2026-12-03"
    kind: "policy"
    quote: "Post-quantum key agreement is now enabled by default and cannot be disabled."
headline_scope: outbound-https
scope_sources:
  - id: edge-131-release
    url: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel
    title: Archived release notes for Microsoft Edge Stable Channel | Microsoft Learn
    quote: Edge offers a key share prediction for hybrid ML-KEM (codepoint 0x11EC).
    published: null
    accessed: 2026-12-03
  - id: edge-policy
    url: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/PostQuantumKeyAgreementEnabled
    title: Microsoft Edge Browser Policy Documentation PostQuantumKeyAgreementEnabled | Microsoft Learn
    quote: Microsoft Edge offers a post-quantum key agreement algorithm in TLS.
    published: null
    accessed: 2026-12-03
scopes:
  - id: outbound-https
    label: Outbound HTTPS
    operation: tls
    plane: data
    applies_when: Desktop Edge 131.0.2903.48 or later using the default configuration with a compatible TLS 1.3 peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - edge-131-release
      - edge-policy
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - edge-131-release
          - edge-policy
        note: Microsoft documents the hybrid ML-KEM key share offer in the stable browser and its default policy.
        since_version: 131.0.2903.48
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Microsoft Edge offers hybrid ML-KEM by default on supported versions. Policy can change the result. Post-quantum TLS authentication remains unverified.

## Official statements

- [Microsoft Edge stable 131.0.2903.48 release notes](<https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel>) · 2024-11-14
- [Microsoft Edge Browser Policy Documentation PostQuantumKeyAgreementEnabled](<https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/PostQuantumKeyAgreementEnabled>) · read 2026-12-03

## Official statements

- [Microsoft Edge stable 131.0.2903.48 release notes](<https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel>) · 2024-11-14
- [Microsoft Edge Browser Policy Documentation PostQuantumKeyAgreementEnabled](<https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/PostQuantumKeyAgreementEnabled>) · read 2026-12-03
