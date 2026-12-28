---
schema_version: 3
description: Bouncy Castle provides cryptographic libraries for Java and other platforms.
description_source: https://www.bouncycastle.org/about/
latest_known_version: "1.87"
latest_known_version_source: https://www.bouncycastle.org/download/bouncy-castle-java/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "The 1.79 provider registers ML-DSA for explicit signing."
  sources:
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv79/prov/src/main/java/org/bouncycastle/jcajce/provider/asymmetric/MLDSA.java"
      title: "raw.githubusercontent.com/bcgit/bc-java/r1rv79/prov/src/main/java/org/bouncycastle/jcajce/provider/asymmetric/MLDSA.java"
      published: null
      accessed: "2026-12-03"
      quote: "addSignatureAlgorithm(provider, \"ML-DSA-44\""
    - url: "https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/prov/src/test/java/org/bouncycastle/pqc/jcajce/provider/test/MLDSATest.java"
      title: "Bouncy Castle Java 1.87 ML-DSA tests"
      published: null
      accessed: "2026-12-28"
      quote: "Signature.getInstance(\"ML-DSA\", \"BC\")"
summary: "Identify the installed Bouncy Castle provider and distinguish BCJSSE from SunJSSE."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/bcgit/bc-java/r1rv87/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java
    title: raw.githubusercontent.com/bcgit/bc-java/r1rv87/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java
    published: null
    accessed: '2026-12-03'
    quote: X25519MLKEM768 leads so that a TLS 1.3 peer that supports it negotiates a hybrid
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/bcgit/bc-java/r1rv79/prov/src/main/java/org/bouncycastle/jcajce/provider/asymmetric/MLDSA.java
    title: raw.githubusercontent.com/bcgit/bc-java/r1rv79/prov/src/main/java/org/bouncycastle/jcajce/provider/asymmetric/MLDSA.java
    published: null
    accessed: '2026-12-03'
    quote: addSignatureAlgorithm(provider, "ML-DSA-44"
    id: signatures-1
  - url: https://raw.githubusercontent.com/bcgit/bc-java/r1rv86/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java
    title: raw.githubusercontent.com/bcgit/bc-java/r1rv86/tls/src/main/java/org/bouncycastle/jsse/provider/NamedGroupInfo.java
    published: null
    accessed: '2026-12-03'
    quote: CANDIDATES_DEFAULT = { NamedGroup.x25519
    id: key-exchange-1
scopes:
  - id: tls
    label: BCJSSE 1.87 TLS
    operation: tls
    plane: data
    applies_when: BCJSSE 1.87 or later using its default groups with a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-2
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: BCJSSE 1.86 lists hybrid groups after classical groups; 1.87 promotes the hybrid.
        basis: primary
        since_version: '1.87'
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: pq-default
        note: BCJSSE 1.86 lists hybrid groups after classical groups; 1.87 promotes the hybrid.
        basis: primary
        since_version: '1.87'
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mldsa-api
    label: Bouncy Castle explicit ML-DSA API
    operation: signing
    plane: data
    applies_when: Identify the installed Bouncy Castle provider and distinguish BCJSSE from SunJSSE.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: The 1.79 provider registers ML-DSA for explicit signing.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Identify the installed Bouncy Castle provider and distinguish BCJSSE from SunJSSE.
