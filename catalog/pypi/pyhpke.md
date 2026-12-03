---
schema_version: 1
id: "pyhpke"
name: "pyhpke"
kind: "package"
ecosystem: "pypi"
vendor: "dajiaji"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "DHKEM over P-256, P-384, P-521, X25519 or X448"
  note: "The PyHPKE 0.6.5 built-in KEM registry contains classical DHKEM schemes."
  sources:
    - url: "https://raw.githubusercontent.com/dajiaji/pyhpke/v0.6.5/src/pyhpke/consts.py"
      title: "PyHPKE 0.6.5 KEM registry"
      published: null
      accessed: "2026-12-03"
      quote: "class KEMId(enum.Enum): DHKEM_P256_HKDF_SHA256 = 0x0010 DHKEM_P384_HKDF_SHA384 = 0x0011 DHKEM_P521_HKDF_SHA512 = 0x0012 DHKEM_X25519_HKDF_SHA256 = 0x0020 DHKEM_X448_HKDF_SHA512 = 0x0021"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pyhpke/json"
      title: "PyPI publisher metadata for pyhpke"
      published: null
      accessed: "2026-12-03"
      quote: "A Python implementation of HPKE."
summary: "Check HPKE KEMs where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Check HPKE KEMs where this dependency is used.
