---
schema_version: 3
description: SAML 2.0 authentication strategy for Passport.
description_source: https://registry.npmjs.org/passport-saml/latest
latest_known_version: 3.2.4
latest_known_version_source: https://registry.npmjs.org/passport-saml/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from @node-saml/node-saml or the bundled SAML implementation depending on version."
  sources:
    - url: "https://registry.npmjs.org/passport-saml/latest"
      title: "npm publisher metadata for passport-saml"
      published: null
      accessed: "2026-12-03"
      quote: "SAML 2.0 authentication strategy for Passport"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from @node-saml/node-saml or the bundled SAML implementation depending on version."
  sources:
    - url: "https://registry.npmjs.org/passport-saml/latest"
      title: "npm publisher metadata for passport-saml"
      published: null
      accessed: "2026-12-03"
      quote: "SAML 2.0 authentication strategy for Passport"
summary: "Check @node-saml/node-saml or the bundled SAML implementation depending on version for the effective algorithms."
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
    applies_when: Check @node-saml/node-saml or the bundled SAML implementation depending on version for the effective algorithms.
    roles:
      - local
    role_coverage: partial
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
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

Check @node-saml/node-saml or the bundled SAML implementation depending on version for the effective algorithms.
