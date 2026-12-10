---
schema_version: 3
description: Dogecoin is a proof-of-work blockchain for Dogecoin payments.
description_source: https://github.com/dogecoin/dogecoin
latest_known_version: v1.14.9
latest_known_version_source: https://github.com/dogecoin/dogecoin/releases/tag/v1.14.9
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: dogecoin
name: Dogecoin
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  algorithm: null
  note: Dogecoin Core v1.14.9 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/net.cpp
      title: Dogecoin Core peer framing
      published: null
      accessed: 2026-12-10
      quote: CMessageHeader hdr(Params().MessageStart(), msg.command.c_str(), nMessageSize);
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Dogecoin Core’s standard software transaction signing implementation.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/key.cpp
      title: key.cpp
      published: null
      accessed: 2026-12-10
      quote: secp256k1_ecdsa_sign(secp256k1_context_sign
summary: Dogecoin Core’s standard software transaction signing implementation. Dogecoin Core v1.14.9 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate. Consensus-opcode research discussion in the project repository.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/dogecoin/dogecoin
---

Dogecoin Core’s standard software transaction signing implementation. Dogecoin Core v1.14.9 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate. Consensus-opcode research discussion in the project repository.

[Source repository](https://github.com/dogecoin/dogecoin) · [License](https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/COPYING) (MIT) · [Release v1.14.9](https://github.com/dogecoin/dogecoin/releases/tag/v1.14.9)

## Post-quantum work

- “requesting review and discussion, not a merge.” [4123](https://github.com/dogecoin/dogecoin/discussions/4123)
