---
schema_version: 3
description: A YubiKey is a hardware device that stores credentials and authenticates users.
description_source: https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "yubikey"
name: "YubiKey"
kind: "app"
ecosystem: "tool"
vendor: "Yubico"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Production YubiKey 5 PIV lists classical keys; the next-generation evaluation device offers ML-KEM."
  sources:
    - url: "https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html"
      title: "Smart Card - PIV Compatible Specifics — YubiKey Technical Manual documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The YubiKey 5 Series supports the following algorithms on the PIV smart card application."
    - url: "https://www.yubico.com/pqc-beta-program/"
      title: "PQC Beta Program | Yubico"
      published: null
      accessed: "2026-12-03"
      quote: "This is early access for testing and evaluation, not production use."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Production 5-series PIV signing uses RSA or elliptic-curve keys; the separate beta offers ML-DSA."
  sources:
    - url: "https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html"
      title: "Smart Card - PIV Compatible Specifics — YubiKey Technical Manual documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The YubiKey 5 Series supports the following algorithms on the PIV smart card application."
    - url: "https://www.yubico.com/pqc-beta-program/"
      title: "PQC Beta Program | Yubico"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA (FIPS 204) for digital signatures"
summary: Production YubiKey 5 PIV uses classical RSA and elliptic-curve keys. Yubico's separate PQC beta offers ML-KEM and ML-DSA for evaluation, not production. Check the device generation and application. PIV and FIDO differ.
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: device-signing
scope_sources:
  - url: https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html
    title: Smart Card - PIV Compatible Specifics — YubiKey Technical Manual documentation
    published: null
    accessed: '2026-12-03'
    quote: The YubiKey 5 Series supports the following algorithms on the PIV smart card application.
    id: key-exchange-1
  - url: https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps-piv.html
    title: Smart Card - PIV Compatible Specifics — YubiKey Technical Manual documentation
    published: null
    accessed: '2026-12-03'
    quote: The YubiKey 5 Series supports the following algorithms on the PIV smart card application.
    id: signatures-1
scopes:
  - id: device-signing
    label: YubiKey 5 PIV key operations
    operation: device-signing
    plane: data
    applies_when: The production YubiKey 5 Series PIV applet. The separate evaluation device and FIDO are separate scopes.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: Production YubiKey 5 PIV lists classical keys; the next-generation evaluation device offers ML-KEM.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: Production 5-series PIV signing uses RSA or elliptic-curve keys; the separate beta offers ML-DSA.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Production YubiKey 5 PIV uses classical RSA and elliptic-curve keys. Yubico's separate PQC beta offers ML-KEM and ML-DSA for evaluation, not production. Check the device generation and application. PIV and FIDO differ.
