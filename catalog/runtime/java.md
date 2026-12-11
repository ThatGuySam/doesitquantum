---
schema_version: 3
description: OpenJDK provides the Java compiler, runtime, and standard libraries.
description_source: https://openjdk.org/
latest_known_version: "27"
latest_known_version_source: https://jdk.java.net/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "java"
name: "Java (OpenJDK / SunJSSE)"
kind: "runtime"
ecosystem: "runtime"
vendor: "OpenJDK"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "27"
  algorithm: "X25519MLKEM768"
  note: "17 and 21.0.13 use classical SunJSSE groups, 25.0.4 still prefers X25519, and 25.0.5 backports the hybrid default from 27. Earlier catalog scope and release details include 25.0.5 / 27."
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
      title: "Java™ SE Development Kit 25, 25.0.5 Release Notes"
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
last_verified: "2026-12-09"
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
headline_scope: tls
scope_sources:
  - url: https://openjdk.org/jeps/527
    title: 'JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3'
    published: null
    accessed: '2026-12-03'
    quote: will place the X25519MLKEM768 hybrid scheme at the front of that list
    id: key-exchange-2
  - url: https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html
    title: Java™ SE Development Kit 25, 25.0.5 Release Notes
    published: null
    accessed: '2026-12-03'
    quote: The X25519MLKEM768 group is enabled by default and is the most preferred group.
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.5-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java
    title: raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.5-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java
    published: null
    accessed: '2026-12-03'
    quote: // Hybrid key agreement X25519MLKEM768, // Primary XDH
    id: key-exchange-4
  - url: https://openjdk.org/jeps/497
    title: 'JEP 497: Quantum-Resistant Module-Lattice-Based Digital Signature Algorithm'
    published: null
    accessed: '2026-12-03'
    quote: Provide ML-DSA implementations of the KeyPairGenerator, Signature, and KeyFactory APIs
    id: signatures-1
  - url: https://openjdk.org/jeps/527
    title: 'JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3'
    published: null
    accessed: '2026-12-03'
    quote: the ML-KEM algorithm in Java 24
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.4-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java
    title: raw.githubusercontent.com/openjdk/jdk25u/jdk-25.0.4-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java
    published: null
    accessed: '2026-12-03'
    quote: // Primary XDH (RFC 7748) curves X25519,
    id: key-exchange-5
  - url: https://raw.githubusercontent.com/openjdk/jdk21u/jdk-21.0.13-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java
    title: raw.githubusercontent.com/openjdk/jdk21u/jdk-21.0.13-ga/src/java.base/share/classes/sun/security/ssl/NamedGroup.java
    published: null
    accessed: '2026-12-03'
    quote: // Primary XDH (RFC 7748) curves X25519,
    id: key-exchange-6
scopes:
  - id: tls
    label: SunJSSE TLS with hybrid group default
    operation: tls
    plane: data
    applies_when: SunJSSE in JDK 27 or JDK 25.0.5 on the 25 update line, with its default group order and a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: 17 and 21.0.13 use classical SunJSSE groups, 25.0.4 still prefers X25519, and 25.0.5 backports the hybrid default from 27.
        basis: primary
        since_version: 25.0.5 / 27
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
      - role: server
        capability: key_exchange
        status: pq-default
        note: 17 and 21.0.13 use classical SunJSSE groups, 25.0.4 still prefers X25519, and 25.0.5 backports the hybrid default from 27.
        basis: primary
        since_version: 25.0.5 / 27
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mldsa-api
    label: Java ML-DSA signature API
    operation: signing
    plane: data
    applies_when: Explicit ML-DSA API selection on the JDK releases that ship it. TLS certificate authentication is separately scoped.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Explicit Java signature API, available in 25 and 27; TLS certificate use needs separate evidence.
        basis: primary
        since_version: '24'
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: jdk17-tls
    label: SunJSSE JDK 17 stock groups
    operation: tls
    plane: data
    applies_when: The documented JDK 17 build with default SunJSSE named groups.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The listed stock SunJSSE groups are classical on this documented JDK 17 build.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-6
      - role: server
        capability: key_exchange
        status: not-pq
        note: The listed stock SunJSSE groups are classical on this documented JDK 17 build.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-6
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: tool/sunjsse
    constraint: TLS operations that select the bundled SunJSSE provider
    basis: declared
    usage: possible
    phase: runtime
    source: https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html
  - target: standard/ecdh
    constraint: Classical JSSE fallback in the JDK 27 scope.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical JSSE fallback in the JDK 27 scope.
    source: https://openjdk.org/jeps/527
---

Check the JSSE provider, named groups and JDK update line.

## Official statements

- [Java™ SE Development Kit 25, 25.0.5 Release Notes](<https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html>) · 2026-10-20
- [JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3](<https://openjdk.org/jeps/527>) · read 2026-12-03
