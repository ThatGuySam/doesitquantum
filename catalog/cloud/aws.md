---
schema_version: 3
description: AWS supplies cloud computing, storage, networking, and managed software services.
description_source: https://aws.amazon.com/what-is-aws/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws"
name: "AWS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "AWS aligns with federal 2030 key-establishment and 2031 signing deadlines without giving one fleet-wide finish date."
  sources:
    - url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
      title: "AWS post-quantum cryptography migration plan | AWS Security Blog"
      published: null
      accessed: "2026-12-03"
      quote: "This transition will happen in phases"
    - url: "https://aws.amazon.com/blogs/publicsector/how-aws-is-helping-federal-agencies-lead-in-quantum-computing-and-post-quantum-security/"
      title: "How AWS is helping federal agencies lead in quantum computing and post-quantum security | AWS Public Sector Blog"
      published: null
      accessed: "2026-12-03"
      quote: "in alignment with the 2030 and 2031 deadlines outlined in the Executive Order."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Public and private certificates have different capabilities."
  sources:
    - url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html"
      title: "AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager"
      published: null
      accessed: "2026-12-03"
      quote: "ACM supports these RSA and ECDSA public key algorithms"
summary: "AWS is not fully post-quantum because RDS Proxy lacks hybrid key exchange and ACM public certificates use classical keys."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "aws.amazon.com"
statements:
  - url: "https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/"
    title: "Accelerating the adoption of post-quantum cryptography | Amazon Web Services"
    publisher: "Amazon Web Services"
    published: "2026-12-02"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We’ve already migrated a significant majority of our API endpoints to support post-quantum cryptography and are accelerating our plans to complete this migration."
  - url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
    title: "AWS post-quantum cryptography migration plan | Amazon Web Services"
    publisher: "Amazon Web Services"
    published: "2024-12-05"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "This transition will happen in phases, starting with systems that communicate over untrusted networks such as the internet."
  - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
    title: "Support for Post-Quantum Confidentiality | Amazon Web Services (AWS)"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "The endpoints transparently enforce use of PQ key exchange for any client that advertises support for ML-KEM."
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: AWS product portfolio
    operation: provider-portfolio
    plane: data
    applies_when: The provider’s cataloged products have individually assessed operations.
    roles: []
    role_coverage: unreviewed
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

AWS is not fully post-quantum because RDS Proxy lacks hybrid key exchange and ACM public certificates use classical keys.

## Official statements

- [Accelerating the adoption of post-quantum cryptography &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/>) · 2026-12-02
- [AWS post-quantum cryptography migration plan &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/>) · 2024-12-05
- [Support for Post-Quantum Confidentiality &#124; Amazon Web Services &#40;AWS&#41;](<https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/>) · read 2026-12-03
