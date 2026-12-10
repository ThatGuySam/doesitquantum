---
schema_version: 3
description: btcd is a Bitcoin full node implemented in Go.
description_source: https://github.com/btcsuite/btcd
latest_known_version: v0.27.0
latest_known_version_source: https://github.com/btcsuite/btcd/releases/tag/v0.27.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: btcd
name: btcd
kind: software
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The tagged source shows the Bitcoin version and verack handshake. The review did not establish the full set of peer transports.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/btcsuite/btcd/v0.27.0/peer/peer.go
      title: peer.go
      published: null
      accessed: 2026-12-10
      quote: wire.NewMsgVerAck(), wire.LatestEncoding
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and Schnorr
  note: Bitcoin script verification covers traditional signatures and Taproot.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/btcsuite/btcd/v0.27.0/txscript/sigvalidate.go
      title: sigvalidate.go
      published: null
      accessed: 2026-12-10
      quote: ecdsa.ParseDERSignature(sigBytes)
    - url: https://raw.githubusercontent.com/btcsuite/btcd/v0.27.0/txscript/sigvalidate.go
      title: sigvalidate.go
      published: null
      accessed: 2026-12-10
      quote: schnorr.ParseSignature(rawSig)
summary: Bitcoin script verification covers traditional signatures and Taproot. The tagged source shows the Bitcoin version and verack handshake. The review did not establish the full set of peer transports.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/btcsuite/btcd
---

Bitcoin script verification covers traditional signatures and Taproot. The tagged source shows the Bitcoin version and verack handshake. The review did not establish the full set of peer transports.

[Source repository](https://github.com/btcsuite/btcd) · [License](https://raw.githubusercontent.com/btcsuite/btcd/v0.27.0/LICENSE) (ISC) · [Release v0.27.0](https://github.com/btcsuite/btcd/releases/tag/v0.27.0)
