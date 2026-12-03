---
schema_version: 1
id: "putty"
name: "PuTTY"
kind: "app"
ecosystem: "tool"
vendor: "PuTTY Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.78"
  algorithm: "NTRU Prime + Curve25519, ML-KEM hybrids"
  note: "0.78 adds NTRU Prime to the ordered preference map; 0.83 adds ML-KEM."
  sources:
    - url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/changes.html"
      title: "PuTTY Change Log"
      published: null
      accessed: "2026-12-03"
      quote: "NTRU Prime, which has been supported since 0.78."
    - url: "https://the.earth.li/~sgtatham/putty/0.78/putty-0.78.tar.gz"
      title: "PuTTY 0.78 source archive · settings.c"
      published: null
      accessed: "2026-12-03"
      quote: "{ \"ntru-curve25519\", KEX_NTRU_HYBRID, -1, +1 }"
    - url: "https://the.earth.li/~sgtatham/putty/0.78/putty-0.78.tar.gz"
      title: "PuTTY 0.78 source archive · settings.c"
      published: null
      accessed: "2026-12-03"
      quote: "pos = (mapping[i].where < 0 ? n : 0);"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check the saved session’s SSH key-exchange order."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the saved session’s SSH key-exchange order.
