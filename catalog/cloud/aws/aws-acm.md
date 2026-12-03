---
schema_version: 1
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
last_verified: "2026-12-03"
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
---

Choose a supported RSA or ECDSA key for public ACM certificates.

## Official statements

- [AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager](<https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html>) · read 2026-12-03
