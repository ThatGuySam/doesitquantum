---
schema_version: 3
description: SunJSSE supplies a TLS implementation for Java applications through the JSSE API.
description_source: https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: SunJSSE supplies a TLS implementation for Java applications through the JSSE API.
aliases: []
id: sunjsse
name: SunJSSE TLS provider
kind: software
ecosystem: tool
vendor: OpenJDK
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-default
  algorithm: X25519MLKEM768
  note: SunJSSE on Oracle JDK 25.0.5 enables and prefers X25519MLKEM768 by default. OpenJDK JEP 527 delivers the hybrid group in JDK 27. Older and configured builds can use classical groups.
  since_version: 25.0.5
  sources:
    - url: https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html
      title: Oracle JDK 25.0.5 release notes
      published: null
      accessed: 2026-12-10
      quote: The X25519MLKEM768 group is enabled by default and is the most preferred group.
    - url: https://openjdk.org/jeps/527
      title: OpenJDK JEP 527
      published: null
      accessed: 2026-12-10
      quote: will place the X25519MLKEM768 hybrid scheme at the front of that list
signatures:
  status: not-pq
  algorithm: ECDSA, Ed25519, RSA
  note: The OpenJDK 25.0.5 SunJSSE TLS implementation registers classical schemes including ECDSA, Ed25519 and RSA-PSS. Protocol, certificate, algorithm constraints and configuration determine eligibility.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.5-ga/src/java.base/share/classes/sun/security/ssl/SignatureScheme.java
      title: OpenJDK 25.0.5 SunJSSE ECDSA
      published: null
      accessed: 2026-12-10
      quote: ECDSA_SECP256R1_SHA256
    - url: https://raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.5-ga/src/java.base/share/classes/sun/security/ssl/SignatureScheme.java
      title: OpenJDK 25.0.5 SunJSSE Ed25519
      published: null
      accessed: 2026-12-10
      quote: ED25519
    - url: https://raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.5-ga/src/java.base/share/classes/sun/security/ssl/SignatureScheme.java
      title: OpenJDK 25.0.5 SunJSSE RSA-PSS
      published: null
      accessed: 2026-12-10
      quote: RSA_PSS_RSAE_SHA256
summary: SunJSSE supplies a TLS implementation for Java applications through the JSSE API.
last_verified: 2026-12-10
confidence: primary
---

SunJSSE supplies a TLS implementation for Java applications through the JSSE API.
