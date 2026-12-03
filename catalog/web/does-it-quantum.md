---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: primary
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
