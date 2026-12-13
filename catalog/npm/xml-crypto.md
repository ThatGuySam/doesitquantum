---
schema_version: 3
description: XML Crypto implements XML digital signatures for Node.js.
description_source: https://raw.githubusercontent.com/yaronn/xml-crypto/v2.1.3/lib/signed-xml.js
latest_known_version: "6.4.0"
latest_known_version_source: https://registry.npmjs.org/xml-crypto/latest
latest_known_version_checked: 2026-12-12
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: XML Crypto implements XML digital signatures for Node.js.
aliases: []
registry: npm/xml-crypto
id: xml-crypto
name: Node XML Crypto
kind: package
ecosystem: npm
vendor: XML Crypto project
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  algorithm: null
  note: ""
  since_version: null
  sources:
    - url: https://registry.npmjs.org/xml-crypto/6.4.0
      title: "XML Crypto 6.4.0 npm record"
      published: null
      accessed: "2026-12-12"
      quote: "\"version\":\"6.4.0\""
signatures:
  status: not-pq
  algorithm: RSA
  note: XML Crypto 6.4.0 maps the rsa-sha256 XML signature transform to its RSA signature implementation.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/yaronn/xml-crypto/v2.1.3/lib/signed-xml.js
      title: Node XML Crypto upstream source
      published: null
      accessed: 2026-12-10
      quote: xmldsig-more#rsa-sha256
    - url: https://raw.githubusercontent.com/node-saml/xml-crypto/v6.4.0/src/signed-xml.ts
      title: "XML Crypto 6.4.0 built-in signature algorithms"
      published: null
      accessed: "2026-12-12"
      quote: "\"http://www.w3.org/2001/04/xmldsig-more#rsa-sha256\": signatureAlgorithms.RsaSha256,"
summary: XML Crypto implements XML digital signatures for Node.js.
last_verified: 2026-12-12
confidence: primary
dependencies:
  - target: npm/@xmldom/is-dom-node
    constraint: ^1.0.1
    usage: runtime
    source: https://registry.npmjs.org/xml-crypto/6.4.0
    basis: declared
  - target: npm/@xmldom/xmldom
    constraint: ^0.8.15
    usage: runtime
    source: https://registry.npmjs.org/xml-crypto/6.4.0
    basis: declared
  - target: npm/xpath
    constraint: ^0.0.33
    usage: runtime
    source: https://registry.npmjs.org/xml-crypto/6.4.0
    basis: declared
---

XML Crypto implements XML digital signatures for Node.js.
