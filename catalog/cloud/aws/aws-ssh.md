---
schema_version: 3
description: Amazon EC2 key pairs are used to authenticate SSH sessions to instances.
description_source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-ssh"
name: "EC2 Linux SSH and EC2-managed key pairs"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified key agreement for this scope."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / Ed25519"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html"
      title: "Create a key pair for your Amazon EC2 instance - Amazon Elastic Compute Cloud"
      published: null
      accessed: "2026-12-03"
      quote: "you can create an RSA or ED25519 key pair"
summary: "Check guest sshd and client versions for key exchange and distinguish EC2-managed keys from guest-managed keys."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html"
docs_title: "Create a key pair for your Amazon EC2 instance - Amazon Elastic Compute Cloud"
how_to_check: "Check guest sshd and client versions for key exchange and distinguish EC2-managed keys from guest-managed keys."
statements:
  - url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html"
    title: "Create a key pair for your Amazon EC2 instance - Amazon Elastic Compute Cloud"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Amazon EC2 supports 2048-bit SSH-2 RSA keys for Linux and Windows instances."
headline_scope: key-provisioning
scope_sources:
  - url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html
    title: Create a key pair for your Amazon EC2 instance - Amazon Elastic Compute Cloud
    published: null
    accessed: '2026-12-03'
    quote: you can create an RSA or ED25519 key pair
    id: signatures-1
scopes:
  - id: key-provisioning
    label: EC2 provisioning key formats
    operation: key-provisioning
    plane: data
    applies_when: Key material managed by EC2 provisioning. The guest SSH transport is separately configured.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Key material managed by EC2 provisioning. The guest SSH transport is separately configured.
        basis: primary
        since_version: null
        algorithm: RSA / Ed25519
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check guest sshd and client versions for key exchange and distinguish EC2-managed keys from guest-managed keys.

## Official statements

- [Create a key pair for your Amazon EC2 instance - Amazon Elastic Compute Cloud](<https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html>) · read 2026-12-03
