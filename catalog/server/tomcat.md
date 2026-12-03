---
schema_version: 1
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
      title: "Java\u2122 SE Development Kit 25, 25.0.5 Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "The X25519MLKEM768 group is enabled by default and is the most preferred group."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check the connector implementation and the JDK or OpenSSL it actually loads."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the connector implementation and the JDK or OpenSSL it actually loads.
