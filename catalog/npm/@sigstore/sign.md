---
schema_version: 1
id: "@sigstore/sign"
name: "@sigstore/sign"
kind: "package"
ecosystem: "npm"
vendor: "sigstore"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "HTTPS negotiation depends on the configured Node.js runtime and the endpoint. Package metadata does not establish that result."
  sources:
    - url: "https://registry.npmjs.org/@sigstore%2Fsign/latest"
      title: "npm publisher metadata for @sigstore/sign"
      published: null
      accessed: "2026-12-03"
      quote: "Sigstore signing library"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The package accepts a caller-supplied signing implementation. The algorithm depends on that implementation."
  sources:
    - url: "https://raw.githubusercontent.com/sigstore/sigstore-js/main/packages/sign/README.md"
      title: "Sigstore JavaScript signing package README"
      published: null
      accessed: "2026-12-03"
      quote: "Every `BundleBuilder` must be instantiated with a `Signer` implementation."
summary: "The caller chooses the signing implementation and its algorithm."
last_verified: "2026-12-03"
confidence: "primary"
---

The caller chooses the signing implementation and its algorithm.
