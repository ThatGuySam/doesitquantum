---
schema_version: 2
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
    accessed: '2026-12-03'
    quote: SAML 2.0 authentication strategy for Passport
    id: key-exchange-1
  - url: https://registry.npmjs.org/passport-saml/latest
    title: npm publisher metadata for passport-saml
    published: null
    accessed: '2026-12-03'
    quote: SAML 2.0 authentication strategy for Passport
    id: signatures-1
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
---

Check @node-saml/node-saml or the bundled SAML implementation depending on version for the effective algorithms.
