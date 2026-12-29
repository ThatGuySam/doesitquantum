---
schema_version: 3
description: Low-Level OAuth 2 / OpenID Connect Client API for JavaScript Runtimes.
description_source: https://registry.npmjs.org/oauth4webapi/latest
latest_known_version: 3.8.9
latest_known_version_source: https://registry.npmjs.org/oauth4webapi/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/oauth4webapi
id: "oauth4webapi"
name: "oauth4webapi"
kind: "package"
ecosystem: "npm"
vendor: "panva"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the configured fetch runtime."
  sources:
    - url: "https://registry.npmjs.org/oauth4webapi/latest"
      title: "npm publisher metadata for oauth4webapi"
      published: null
      accessed: "2026-12-03"
      quote: "Low-Level OAuth 2 / OpenID Connect Client API for JavaScript Runtimes"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "3.8.0"
  algorithm: "ML-DSA"
  note: "Choose the ML-DSA JWS algorithm using a compatible Web Crypto runtime. Version 3.8.1 corrects the DPoP header JWK for ML-DSA keys."
  sources:
    - url: "https://github.com/panva/oauth4webapi/releases/tag/v3.8.0"
      title: "panva/oauth4webapi v3.8.0 release notes"
      published: "2025-08-27"
      accessed: "2026-12-03"
      quote: "support ML-DSA JWS Algorithm Identifiers"
    - url: "https://github.com/panva/oauth4webapi/releases/tag/v3.8.1"
      title: "oauth4webapi 3.8.1 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "add header JWK alg and pub when using ML-DSA keys"
    - url: "https://raw.githubusercontent.com/panva/oauth4webapi/v3.8.9/src/index.ts"
      title: "OAuth key generation algorithm parameter"
      published: null
      accessed: "2026-12-28"
      quote: "export async function generateKeyPair(\n  alg: string,\n  options?: GenerateKeyPairOptions,\n): Promise<CryptoKeyPair> {"
    - url: "https://raw.githubusercontent.com/panva/oauth4webapi/v3.8.9/src/index.ts"
      title: "OAuth JWS to Web Crypto algorithm mapping"
      published: null
      accessed: "2026-12-28"
      quote: "case 'ML-DSA-44':\n    case 'ML-DSA-65':\n    case 'ML-DSA-87':\n      return alg"
summary: "Choose ML-DSA when generating the JWS key pair. Both the Web Crypto runtime and the verifier need support."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/panva"
statements:
  - url: "https://github.com/panva/oauth4webapi/releases/tag/v3.8.0"
    title: "oauth4webapi 3.8.0 release notes"
    published: "2025-08-27"
    accessed: "2026-12-03"
    quote: "support ML-DSA JWS Algorithm Identifiers"
    publisher: "OAuth4WebAPI"
    kind: "release-notes"
headline_scope: token-signing
scope_sources:
  - url: https://registry.npmjs.org/oauth4webapi/latest
    title: npm publisher metadata for oauth4webapi
    published: null
    accessed: '2026-12-03'
    quote: Low-Level OAuth 2 / OpenID Connect Client API for JavaScript Runtimes
    id: key-exchange-1
  - url: https://github.com/panva/oauth4webapi/releases/tag/v3.8.0
    title: panva/oauth4webapi v3.8.0 release notes
    published: '2025-08-27'
    accessed: '2026-12-03'
    quote: support ML-DSA JWS Algorithm Identifiers
    id: signatures-1
  - url: https://github.com/panva/oauth4webapi/releases/tag/v3.8.1
    title: oauth4webapi 3.8.1 release notes
    published: null
    accessed: '2026-12-03'
    quote: add header JWK alg and pub when using ML-DSA keys
    id: signatures-2
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/panva/oauth4webapi/v3.8.9/src/index.ts"
    title: "OAuth key generation algorithm parameter"
    published: null
    accessed: "2026-12-28"
    quote: "export async function generateKeyPair(\n  alg: string,\n  options?: GenerateKeyPairOptions,\n): Promise<CryptoKeyPair> {"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/panva/oauth4webapi/v3.8.9/src/index.ts"
    title: "OAuth JWS to Web Crypto algorithm mapping"
    published: null
    accessed: "2026-12-28"
    quote: "case 'ML-DSA-44':\n    case 'ML-DSA-65':\n    case 'ML-DSA-87':\n      return alg"
scopes:
  - id: token-signing
    label: OAuth client token operations
    operation: token-signing
    plane: data
    applies_when: The OAuth client selects an ML-DSA algorithm for JWS on a runtime that supports it through Web Crypto.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Choose the ML-DSA JWS algorithm using a compatible Web Crypto runtime. Version 3.8.1 corrects the DPoP header JWK for ML-DSA keys.
        basis: primary
        since_version: 3.8.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Choose ML-DSA when generating the JWS key pair. Both the Web Crypto runtime and the verifier need support.

## Official statements

- [oauth4webapi 3.8.0 release notes](<https://github.com/panva/oauth4webapi/releases/tag/v3.8.0>) · 2025-08-27
