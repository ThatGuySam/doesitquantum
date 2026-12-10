---
schema_version: 3
description: AWS Certificate Manager issues and manages TLS certificates.
description_source: https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-acm"
name: "ACM public certificate issuance"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html"
      title: "AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager"
      published: null
      accessed: "2026-12-03"
      quote: "ACM supports these RSA and ECDSA public key algorithms"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html"
      title: "AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager"
      published: null
      accessed: "2026-12-03"
      quote: "ACM supports these RSA and ECDSA public key algorithms"
summary: "Choose a supported RSA or ECDSA key for public ACM certificates."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html"
docs_title: "AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager"
how_to_check: "Choose a supported RSA or ECDSA key for public ACM certificates."
statements:
  - url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html"
    title: "AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "ACM supports these RSA and ECDSA public key algorithms:"
headline_scope: certificate-signing
scope_sources:
  - url: https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html
    title: AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager
    published: null
    accessed: '2026-12-03'
    quote: ACM supports these RSA and ECDSA public key algorithms
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html
    title: AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager
    published: null
    accessed: '2026-12-03'
    quote: ACM supports these RSA and ECDSA public key algorithms
    id: signatures-1
scopes:
  - id: certificate-signing
    label: Public certificate issuance
    operation: certificate-signing
    plane: data
    applies_when: Choose a supported RSA or ECDSA key for public ACM certificates.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: Choose a supported RSA or ECDSA key for public ACM certificates.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Choose a supported RSA or ECDSA key for public ACM certificates.

## Official statements

- [AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager](<https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html>) · read 2026-12-03
