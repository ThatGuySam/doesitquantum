---
schema_version: 1
id: "aws-origin"
name: "CloudFront to custom HTTPS origin"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
      title: "Support for Post-Quantum Confidentiality | AWS"
      published: null
      accessed: "2026-12-03"
      quote: "For connections to origin servers, support is coming soon."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html"
      title: "Requirements for using SSL/TLS certificates with CloudFront - Amazon CloudFront"
      published: null
      accessed: "2026-12-03"
      quote: "CloudFront supports HTTPS connections to both viewers and origins using RSA and ECDSA certificates."
summary: "Treat the origin connection as classical when assessing a CloudFront distribution."
last_verified: "2026-12-03"
confidence: "primary"
---

Treat the origin connection as classical when assessing a CloudFront distribution.
