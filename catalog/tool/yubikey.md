---
schema_version: 1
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
summary: "Check the device generation and PIV or FIDO application before assigning a status."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the device generation and PIV or FIDO application before assigning a status.
