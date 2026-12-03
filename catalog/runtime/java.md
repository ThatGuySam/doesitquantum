---
schema_version: 1
id: "java"
name: "Java (OpenJDK / SunJSSE)"
kind: "runtime"
ecosystem: "runtime"
vendor: "OpenJDK"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "25.0.5 / 27"
  algorithm: "X25519MLKEM768"
  note: "17 and 21.0.13 use classical SunJSSE groups, 25.0.4 still prefers X25519, and 25.0.5 backports the hybrid default from 27."
  sources:
    - url: "https://openjdk.org/jeps/527"
      title: "JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3"
      published: null
      accessed: "2026-12-03"
      quote: "the ML-KEM algorithm in Java 24"
    - url: "https://openjdk.org/jeps/527"
      title: "JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3"
      published: null
      accessed: "2026-12-03"
      quote: "will place the X25519MLKEM768 hybrid scheme at the front of that list"
    - url: "https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html"
      title: "Java\u2122 SE Development Kit 25, 25.0.5 Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "The X25519MLKEM768 group is enabled by default and is the most preferred group."
    - url: "https://raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.5-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java"
      title: "raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.5-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java"
      published: null
      accessed: "2026-12-03"
      quote: "// Hybrid key agreement X25519MLKEM768, // Primary XDH"
    - url: "https://raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.4-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java"
      title: "raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.4-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java"
      published: null
      accessed: "2026-12-03"
      quote: "// Primary XDH (RFC 7748) curves X25519,"
    - url: "https://raw.githubusercontent.com/openjdk/jdk21u/jdk-21.0.13-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java"
      title: "raw.githubusercontent.com/openjdk/jdk21u/jdk-21.0.13-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java"
      published: null
      accessed: "2026-12-03"
      quote: "// Primary XDH (RFC 7748) curves X25519,"
signatures:
  status: "pq-opt-in"
  since_version: "24"
  algorithm: "ML-DSA"
  note: "Explicit Java signature API, available in 25 and 27; TLS certificate use needs separate evidence."
  sources:
    - url: "https://openjdk.org/jeps/497"
      title: "JEP 497: Quantum-Resistant Module-Lattice-Based Digital Signature Algorithm"
      published: null
      accessed: "2026-12-03"
      quote: "Provide ML-DSA implementations of the KeyPairGenerator, Signature, and KeyFactory APIs"
summary: "Check the JSSE provider, named groups and JDK update line."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.oracle.com"
  - "openjdk.org"
statements:
  - url: "https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html"
    title: "Java™ SE Development Kit 25, 25.0.5 Release Notes"
    publisher: "Oracle"
    published: "2026-10-20"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "The X25519MLKEM768 group is enabled by default and is the most preferred group."
  - url: "https://openjdk.org/jeps/527"
    title: "JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3"
    published: null
    accessed: "2026-12-03"
    quote: "By default, the JDK’s TLS 1.3 implementation will place the X25519MLKEM768 hybrid scheme at the front of that list, making it the most preferred."
    publisher: "OpenJDK"
    kind: "documentation"
---

Check the JSSE provider, named groups and JDK update line.

## Official statements

- [Java™ SE Development Kit 25, 25.0.5 Release Notes](<https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html>) · 2026-10-20
- [JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3](<https://openjdk.org/jeps/527>) · read 2026-12-03
