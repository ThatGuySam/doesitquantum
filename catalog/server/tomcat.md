---
schema_version: 3
description: Apache Tomcat is a server for Java web applications.
description_source: https://tomcat.apache.org/
latest_known_version: 11.0.30
latest_known_version_source: https://tomcat.apache.org/download-11.cgi
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "tomcat"
name: "Apache Tomcat"
kind: "server"
ecosystem: "server"
vendor: "Apache Software Foundation"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: java 25.0.5 or Java 27+ with SunJSSE, or openssl >= 3.5 with the native connector and library defaults."
  sources:
    - url: "https://tomcat.apache.org/tomcat-11.0-doc/ssl-howto.html"
      title: "Apache Tomcat 11 (11.0.29) - SSL/TLS Configuration How-To"
      published: null
      accessed: "2026-12-03"
      quote: "encrypted communications capabilities through JSSE"
    - url: "https://openjdk.org/jeps/527"
      title: "JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3"
      published: null
      accessed: "2026-12-03"
      quote: "will place the X25519MLKEM768 hybrid scheme at the front of that list"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html"
      title: "Java™ SE Development Kit 25, 25.0.5 Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "The X25519MLKEM768 group is enabled by default and is the most preferred group."
signatures:
  requires:
    - setting
  status: pq-opt-in
  since_version: 11.0.12
  algorithm: ML-DSA
  note: Tomcat 11.0.12 added TLS 1.3 certificate selection for certificates configured with type MLDSA, chosen from the client hello; 11.0.11 added ML-DSA keys to PEMFile. The administrator must configure an ML-DSA certificate, and the TLS implementation (JSSE or OpenSSL) and the client must support ML-DSA signatures; which implementations do so was not established.
  sources:
    - url: https://tomcat.apache.org/tomcat-11.0-doc/changelog.html
      title: Apache Tomcat 11 changelog (11.0.12)
      published: null
      accessed: 2026-12-09
      quote: Add specific certificate selection code for TLS 1.3 supporting post quantum cryptography. Certificates defined with type MLDSA will be selected depending on the TLS client hello.
    - url: https://tomcat.apache.org/tomcat-11.0-doc/changelog.html
      title: Apache Tomcat 11 changelog (11.0.11)
      published: null
      accessed: 2026-12-09
      quote: Add new ML-DSA key algorithm to PEMFile
    - url: https://tomcat.apache.org/tomcat-11.0-doc/config/http.html
      title: Apache Tomcat 11 HTTP connector configuration
      published: null
      accessed: 2026-12-09
      quote: It must be one of UNDEFINED, RSA, DSA, EC or MLDSA.
summary: Tomcat supports hybrid TLS through Java 25.0.5/27+ SunJSSE or native OpenSSL 3.5+. Tomcat 11.0.12+ can select ML-DSA certificates. Configure them with a supporting TLS engine and client. Check the active connector.
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://tomcat.apache.org/tomcat-11.0-doc/ssl-howto.html
    title: Apache Tomcat 11 (11.0.29) - SSL/TLS Configuration How-To
    published: null
    accessed: '2026-12-03'
    quote: encrypted communications capabilities through JSSE
    id: key-exchange-1
  - url: https://openjdk.org/jeps/527
    title: 'JEP 527: Post-Quantum Hybrid Key Exchange for TLS 1.3'
    published: null
    accessed: '2026-12-03'
    quote: will place the X25519MLKEM768 hybrid scheme at the front of that list
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-3
  - url: https://www.oracle.com/java/technologies/javase/25-0-5-relnotes.html
    title: Java™ SE Development Kit 25, 25.0.5 Release Notes
    published: null
    accessed: '2026-12-03'
    quote: The X25519MLKEM768 group is enabled by default and is the most preferred group.
    id: key-exchange-4
  - id: tomcat-connector
    url: https://tomcat.apache.org/tomcat-10.0-doc/config/http.html#SSL_Support_-_SSLHostConfig
    title: Apache Tomcat TLS connector reference
    quote: The NIO and NIO2 connectors use either the JSSE Java SSL implementation or an OpenSSL implementation
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Tomcat SunJSSE HTTPS connector
    operation: tls
    plane: data
    applies_when: Tomcat inherits hybrid key exchange from SunJSSE on Java 25.0.5 or 27+ with default groups. The connector and installed JDK determine the result for a particular server.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - tomcat-connector
    claims:
      - role: server
        capability: key_exchange
        status: needs-info
        note: SunJSSE can supply hybrid key exchange. The connector and JDK release determine the actual groups.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - tomcat-connector
          - key-exchange-2
          - key-exchange-4
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: java
        target: runtime/java
        version_constraint: JDK 27 or 25.0.5 on the 25 line
        applies_when: Tomcat terminating TLS through SunJSSE with a JDK that enables the hybrid group.
        feature: TLS group implementation
        source_refs:
          - tomcat-connector
          - key-exchange-4
        selection: selected
        evaluation:
          status: unresolved
          note: Identify the connector, JDK and effective named group settings.
  - id: openssl-listener
    label: Tomcat OpenSSL HTTPS connector
    operation: tls
    plane: data
    applies_when: Tomcat terminating TLS through the OpenSSL-backed connector.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - tomcat-connector
    claims:
      - role: server
        capability: key_exchange
        status: needs-info
        note: OpenSSL supplies the group when available. Check the native connector’s library and group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - tomcat-connector
          - key-exchange-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: Tomcat terminating TLS through the OpenSSL-backed connector.
        feature: TLS group implementation
        source_refs:
          - tomcat-connector
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: Inspect the native connector build and enabled groups.
---

Tomcat supports hybrid TLS through Java 25.0.5/27+ SunJSSE or native OpenSSL 3.5+. Tomcat 11.0.12+ can select ML-DSA certificates. Configure them with a supporting TLS engine and client. Check the active connector.
