---
schema_version: 1
id: "bouncy-castle"
name: "Bouncy Castle (Java)"
kind: "software"
ecosystem: "tool"
vendor: "Legion of the Bouncy Castle"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.87"
  algorithm: "X25519MLKEM768"
  note: "BCJSSE 1.86 lists hybrid groups after classical groups; 1.87 promotes the hybrid."
  sources:
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv86/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java"
      title: "raw.githubusercontent.com/bcgit/bc-java/r1rv86/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java"
      published: null
      accessed: "2026-12-03"
      quote: "CANDIDATES_DEFAULT = { NamedGroup.x25519"
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java"
      title: "raw.githubusercontent.com/bcgit/bc-java/r1rv87/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java"
      published: null
      accessed: "2026-12-03"
      quote: "X25519MLKEM768 leads so that a TLS 1.3 peer that supports it negotiates a hybrid"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "The 1.79 provider registers ML-DSA for explicit signing."
  sources:
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv79/prov/src/main/java/org/bouncycastle/jcajce/provider/asymmetric/MLDSA.java"
      title: "raw.githubusercontent.com/bcgit/bc-java/r1rv79/prov/src/main/java/org/bouncycastle/jcajce/provider/asymmetric/MLDSA.java"
      published: null
      accessed: "2026-12-03"
      quote: "addSignatureAlgorithm(provider, \"ML-DSA-44\""
summary: "Identify the installed Bouncy Castle provider and distinguish BCJSSE from SunJSSE."
last_verified: "2026-12-03"
confidence: "primary"
---

Identify the installed Bouncy Castle provider and distinguish BCJSSE from SunJSSE.
