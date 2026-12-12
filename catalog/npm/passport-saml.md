---
schema_version: 3
description: SAML 2.0 authentication strategy for Passport.
description_source: https://registry.npmjs.org/passport-saml/latest
latest_known_version: 3.2.4
latest_known_version_source: https://registry.npmjs.org/passport-saml/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/passport-saml
id: "passport-saml"
name: "passport-saml"
kind: "package"
ecosystem: "npm"
vendor: "node-saml"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: RSA-OAEP, RSAES-PKCS1-v1_5
  note: Passport-SAML 3.2.4 processes encrypted assertions with xml-encryption 2.x. Its supported encrypted key transport uses RSA-OAEP or RSAES-PKCS1-v1_5.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/node-saml/passport-saml/v3.2.4/src/node-saml/saml.ts
      title: raw.githubusercontent.com · node-saml/saml.ts
      published: null
      accessed: 2026-12-11
      quote: decryptXml(encryptedAssertionXml, this.options.decryptionPvk)
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/node-saml/passport-saml/v3.2.4/package.json
      title: raw.githubusercontent.com · v3.2.4/package.json
      published: null
      accessed: 2026-12-11
      quote: '"xml-encryption": "^2.0.0"'
    - id: search-20261210-key-exchange-3
      url: https://raw.githubusercontent.com/auth0/node-xml-encryption/v2.0.0/lib/xmlenc.js
      title: raw.githubusercontent.com · lib/xmlenc.js
      published: null
      accessed: 2026-12-11
      quote: return decryptKeyInfoWithScheme(encryptedKey, options, 'RSA-OAEP');
    - id: search-20261210-key-exchange-4
      url: https://raw.githubusercontent.com/auth0/node-xml-encryption/v2.0.0/lib/xmlenc.js
      title: raw.githubusercontent.com · lib/xmlenc.js
      published: null
      accessed: 2026-12-11
      quote: return decryptKeyInfoWithScheme(encryptedKey, options, 'RSAES-PKCS1-V1_5');
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA with SHA-1, SHA-256 or SHA-512
  note: The 3.2.4 documentation lists RSA with SHA-1, SHA-256 or SHA-512 for AuthnRequest signatures. SHA-1 is the documented default when this signing path is used.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/node-saml/passport-saml/v3.2.4/README.md
      title: raw.githubusercontent.com · v3.2.4/README.md
      published: null
      accessed: 2026-12-11
      quote: Authentication requests sent by Passport-SAML can be signed using RSA signature with SHA1, SHA256 or SHA512 hashing algorithms.
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/node-saml/passport-saml/v3.2.4/src/node-saml/saml.ts
      title: raw.githubusercontent.com · node-saml/saml.ts
      published: null
      accessed: 2026-12-11
      quote: ctorOptions.signatureAlgorithm ?? "sha1"
summary: Passport-SAML 3.2.4 uses classical algorithms for encrypted assertions and RSA for signed authentication requests.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: assertion-signing
scope_sources:
  - url: https://registry.npmjs.org/passport-saml/latest
    title: npm publisher metadata for passport-saml
    published: null
    accessed: 2026-12-03
    quote: SAML 2.0 authentication strategy for Passport
    id: key-exchange-1
  - url: https://registry.npmjs.org/passport-saml/latest
    title: npm publisher metadata for passport-saml
    published: null
    accessed: 2026-12-03
    quote: SAML 2.0 authentication strategy for Passport
    id: signatures-1
  - id: trace-provider-3
    url: https://registry.npmjs.org/passport-saml/3.2.4
    title: Passport SAML XML signature provider
    published: null
    accessed: 2026-12-10
    quote: xml-crypto
scopes:
  - id: assertion-signing
    label: Passport SAML assertion handling
    operation: assertion-signing
    plane: data
    applies_when: Passport-SAML 3.2.4 uses classical algorithms for encrypted assertions and RSA for signed authentication requests.
    roles:
      - local
    role_coverage: partial
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: Passport-SAML 3.2.4 processes encrypted assertions with xml-encryption 2.x. Its supported encrypted key transport uses RSA-OAEP or RSAES-PKCS1-v1_5.
        basis: primary
        since_version: null
        algorithm: RSA-OAEP, RSAES-PKCS1-v1_5
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
      - role: local
        capability: signatures
        status: not-pq
        note: The 3.2.4 documentation lists RSA with SHA-1, SHA-256 or SHA-512 for AuthnRequest signatures. SHA-1 is the documented default when this signing path is used.
        basis: primary
        since_version: null
        algorithm: RSA with SHA-1, SHA-256 or SHA-512
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Passport SAML XML signature provider
    operation: saml
    plane: data
    applies_when: Validating or creating SAML XML signatures through the xml-crypto 2.x dependency.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: signatures
        group: transport
        target: npm/xml-crypto
        version_constraint: xml-crypto ^2.1.3
        applies_when: Validating or creating SAML XML signatures through the xml-crypto 2.x dependency.
        feature: Passport SAML XML signature provider
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: npm/@xmldom/xmldom
    constraint: ^0.7.6
    usage: runtime
    source: https://registry.npmjs.org/passport-saml/3.2.4
    basis: declared
  - target: npm/debug
    constraint: ^4.3.2
    usage: runtime
    source: https://registry.npmjs.org/passport-saml/3.2.4
    basis: declared
  - target: npm/passport-strategy
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/passport-saml/3.2.4
    basis: declared
  - target: npm/xml-crypto
    constraint: ^2.1.3
    usage: runtime
    source: https://registry.npmjs.org/passport-saml/3.2.4
    basis: declared
  - target: npm/xml-encryption
    constraint: ^2.0.0
    usage: runtime
    source: https://registry.npmjs.org/passport-saml/3.2.4
    basis: declared
  - target: npm/xml2js
    constraint: ^0.4.23
    usage: runtime
    source: https://registry.npmjs.org/passport-saml/3.2.4
    basis: declared
  - target: npm/xmlbuilder
    constraint: ^15.1.1
    usage: runtime
    source: https://registry.npmjs.org/passport-saml/3.2.4
    basis: declared
---

Passport-SAML 3.2.4 uses classical algorithms for encrypted assertions and RSA for signed authentication requests.
