---
schema_version: 1
id: "@aws-sdk/client-s3"
name: "@aws-sdk/client-s3"
kind: "package"
ecosystem: "npm"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The client uses Fetch in browsers and HTTPS in Node.js. Its transport-level key exchange and certificate authentication depend on the selected runtime and peer."
  sources:
    - url: "https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html"
      title: "AWS SDK v3 client constructors"
      published: null
      accessed: "2026-12-03"
      quote: "If the client is running in browsers, a different set of options is available."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The client uses Fetch in browsers and HTTPS in Node.js. Its transport-level key exchange and certificate authentication depend on the selected runtime and peer."
  sources:
    - url: "https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html"
      title: "AWS SDK v3 client constructors"
      published: null
      accessed: "2026-12-03"
      quote: "If the client is running in browsers, a different set of options is available."
summary: "Check the Node.js or browser transport and the selected AWS request signer."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the Node.js or browser transport and the selected AWS request signer.
