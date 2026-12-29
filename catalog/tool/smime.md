---
schema_version: 3
description: S/MIME defines how email can be signed and encrypted using certificates.
description_source: https://www.rfc-editor.org/rfc/rfc9936.txt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "smime"
name: "S/MIME"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [flag]
  since_version: null
  algorithm: "ML-KEM"
  note: "The recipient and mail client must support CMS KEMRecipientInfo. For example, OpenSSL 4.1.1 uses the cms -recip option to select an ML-KEM recipient certificate."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9936.txt"
      title: "IETF RFC 9936"
      published: null
      accessed: "2026-12-03"
      quote: "using ML-KEM with the Cryptographic Message Syntax (CMS)"
    - url: "https://raw.githubusercontent.com/openssl/openssl/e6d19b7ea82019f3b12f1dc6c291e4d7bda36e39/test/recipes/80-test_cms.t"
      title: "OpenSSL 4.1.1 CMS ML-KEM KEMRecipientInfo example"
      published: null
      accessed: "2026-12-28"
      quote: "\"-recip\", catfile($smdir, \"sm_mlkem512.pem\"),"
signatures:
  status: "pq-opt-in"
  requires: [flag]
  since_version: null
  algorithm: "ML-DSA"
  note: "The signer and verifier must support the CMS signature profile. For example, OpenSSL 4.1.1 uses the cms -signer option to select an ML-DSA certificate."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9882.txt"
      title: "IETF RFC 9882"
      published: null
      accessed: "2026-12-03"
      quote: "using the ML-DSA signature algorithm with the Cryptographic Message Syntax (CMS)"
    - url: "https://raw.githubusercontent.com/openssl/openssl/e6d19b7ea82019f3b12f1dc6c291e4d7bda36e39/test/recipes/80-test_cms.t"
      title: "OpenSSL 4.1.1 CMS ML-DSA signing example"
      published: null
      accessed: "2026-12-28"
      quote: "\"-signer\", catfile($smdir, \"sm_mldsa44.pem\"),"
summary: "Check the algorithms in the recipient certificate and signed message."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9936.txt
    title: IETF RFC 9936
    published: null
    accessed: '2026-12-03'
    quote: using ML-KEM with the Cryptographic Message Syntax (CMS)
    id: key-exchange-1
  - url: https://www.rfc-editor.org/rfc/rfc9882.txt
    title: IETF RFC 9882
    published: null
    accessed: '2026-12-03'
    quote: using the ML-DSA signature algorithm with the Cryptographic Message Syntax (CMS)
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/openssl/openssl/e6d19b7ea82019f3b12f1dc6c291e4d7bda36e39/test/recipes/80-test_cms.t"
    title: "OpenSSL 4.1.1 CMS ML-KEM KEMRecipientInfo example"
    published: null
    accessed: "2026-12-28"
    quote: "\"-recip\", catfile($smdir, \"sm_mlkem512.pem\"),"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/openssl/openssl/e6d19b7ea82019f3b12f1dc6c291e4d7bda36e39/test/recipes/80-test_cms.t"
    title: "OpenSSL 4.1.1 CMS ML-DSA signing example"
    published: null
    accessed: "2026-12-28"
    quote: "\"-signer\", catfile($smdir, \"sm_mldsa44.pem\"),"
scopes:
  - id: file-encryption
    label: S/MIME message encryption and signing
    operation: file-encryption
    plane: at-rest
    applies_when: CMS messages using the selected ML-KEM recipient keys or ML-DSA signing keys in compatible clients. SMTP transport is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: "The recipient and mail client must support CMS KEMRecipientInfo. For example, OpenSSL 4.1.1 uses the cms -recip option to select an ML-KEM recipient certificate."
        basis: primary
        since_version: null
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: "The signer and verifier must support the CMS signature profile. For example, OpenSSL 4.1.1 uses the cms -signer option to select an ML-DSA certificate."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the algorithms in the recipient certificate and signed message.
