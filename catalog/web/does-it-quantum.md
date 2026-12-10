---
schema_version: 3
description: Does It Quantum catalogs cryptographic support in software, packages, and cloud services.
description_source: https://github.com/ThatGuySam/doesitquantum
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: does-it-quantum
name: Does It Quantum
kind: app
ecosystem: web
vendor: Does It Quantum
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: Cloudflare enables hybrid key exchange for compatible TLS 1.3 clients. Classical fallback remains available.
  sources:
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/#1-visitor-to-cloudflare
      title: Cloudflare · Visitor to Cloudflare
      published: null
      accessed: "2026-12-03"
      quote: "all websites and APIs served through Cloudflare over TLS 1.3 support post-quantum hybrid key agreement"
    - url: https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/web/does-it-quantum.md#observed-on-2026-12-03
      title: Observed with the Does It Quantum CLI
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: '"result":"hybrid","group":"X25519MLKEM768"'
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA P-256 (observed)
  note: Cloudflare manages the public edge certificate. The observed TLS authentication used ECDSA P-256.
  sources:
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#visitor-to-cloudflare
      title: Cloudflare · Visitor-to-edge signatures
      published: null
      accessed: "2026-12-03"
      quote: "Planned via Merkle Tree Certificates"
    - url: https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/web/does-it-quantum.md#observed-on-2026-12-03
      title: Observed TLS authentication with OpenSSL
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Signature type: ecdsa_secp256r1_sha256"
summary: Cloudflare provides hybrid post-quantum key exchange by default for compatible HTTPS clients. The public site still uses classical signatures.
last_verified: "2026-12-09"
confidence: primary
headline_scope: public-https
scope_sources:
  - id: visitor-tls-default
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/#1-visitor-to-cloudflare
    title: Cloudflare · Visitor to Cloudflare
    quote: all websites and APIs served through Cloudflare over TLS 1.3 support post-quantum hybrid key agreement
    published: null
    accessed: 2026-12-03
  - id: live-hybrid-handshake
    url: https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/web/does-it-quantum.md#observed-on-2026-12-03
    title: Observed with the Does It Quantum CLI
    quote: '"result":"hybrid","group":"X25519MLKEM768"'
    published: 2026-12-03
    accessed: 2026-12-03
  - id: live-tls-signature
    url: https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/web/does-it-quantum.md#observed-on-2026-12-03
    title: Observed TLS authentication with OpenSSL
    quote: "Signature type: ecdsa_secp256r1_sha256"
    published: 2026-12-03
    accessed: 2026-12-03
  - id: cloudflare-managed-edge
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#visitor-to-cloudflare
    title: Cloudflare · Visitor-to-edge signatures
    quote: Planned via Merkle Tree Certificates
    published: null
    accessed: 2026-12-03
scopes:
  - id: public-https
    label: Visitor HTTPS
    operation: tls
    plane: data
    applies_when: Visitors connect to doesitquantum.com through Cloudflare’s managed edge using TLS 1.3.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - visitor-tls-default
      - live-hybrid-handshake
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - visitor-tls-default
          - live-hybrid-handshake
        note: Cloudflare enables hybrid key exchange for compatible TLS 1.3 clients. A dated check negotiated X25519MLKEM768 on the public endpoint.
        since_version: null
        algorithm: X25519MLKEM768
      - role: server
        capability: signatures
        status: not-pq
        basis: observed
        source_refs:
          - live-tls-signature
        note: The sampled HTTPS connection authenticated with an ECDSA P-256 signature.
        since_version: null
        algorithm: ECDSA P-256 (observed)
        effective: 2026-12-03
        endpoint: doesitquantum.com:443
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: cloudflare-visitor-tls
        role: server
        capability: key_exchange
        group: tls-termination
        target: cloud/cloudflare-edge
        version_constraint: Cloudflare managed TLS 1.3 service
        applies_when: Cloudflare terminates visitor HTTPS for doesitquantum.com
        feature: X25519MLKEM768 support at the managed edge
        source_refs:
          - visitor-tls-default
          - live-hybrid-handshake
          - cloudflare-managed-edge
        selection: selected
        evaluation:
          status: met
          bound_version: Cloudflare managed edge, checked 2026-12-03
          source_refs:
            - live-hybrid-handshake
            - cloud/cloudflare-edge#tls-policy-2
          note: Cloudflare supplies the hybrid group and the recorded domain check negotiated it.
---
Cloudflare provides hybrid post-quantum key exchange by default for
compatible TLS 1.3 clients connecting to doesitquantum.com. The rating covers
visitor-to-edge HTTPS. The edge still authenticates with classical signatures.

## Observed on 2026-12-03

From one vantage point, the project probe confirmed that the HTTPS endpoint
accepted an offer of hybrid TLS 1.3 groups.

```sh
bun run cli host doesitquantum.com --json
```

```json
{"host":"doesitquantum.com","port":443,"result":"hybrid","group":"X25519MLKEM768"}
```

OpenSSL 3.6.5 completed a TLS 1.3 handshake with the same group and verified the
certificate. Its output identified the classical TLS signature.

```sh
openssl s_client -connect doesitquantum.com:443 -servername doesitquantum.com -verify_hostname doesitquantum.com -verify_return_error -tls1_3 -groups X25519MLKEM768 -brief
```

```text
Signature type: ecdsa_secp256r1_sha256
Verification: OK
Negotiated TLS1.3 group: X25519MLKEM768
```
