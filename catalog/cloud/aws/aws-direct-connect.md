---
schema_version: 3
description: AWS Direct Connect links private networks directly to AWS.
description_source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The service carries network traffic over dedicated links.
aliases: []
id: "aws-direct-connect"
name: "Direct Connect data link"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "indirect"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: AWS documents static symmetric MACsec keys for the circuit. PQ TLS guidance applies when delivering the key over the management connection.
  sources:
    - url: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
      title: MAC Security in Direct Connect
      published: null
      accessed: 2026-12-03
      quote: Direct Connect supports only static CAK mode but not dynamic CAK mode.
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The MACsec circuit uses a static symmetric connectivity association key for peer authentication."
  sources:
    - url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html"
      title: "MAC Security in Direct Connect"
      published: null
      accessed: "2026-12-03"
      quote: "Direct Connect supports only static CAK mode but not dynamic CAK mode."
summary: "Check the circuit encryption separately from the Direct Connect management API."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "AWS supplies the Direct Connect device. The other end of the circuit uses your or your partner’s network device."
how_to_check: "Check the circuit separately from the Direct Connect management endpoint."
docs_url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html"
docs_title: "MAC Security in Direct Connect"
statements:
  - url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html"
    title: "MAC Security in Direct Connect - AWS Direct Connect"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Direct Connect supports only static CAK mode but not dynamic CAK mode."
headline_scope: macsec
scope_sources:
  - url: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
    title: MAC Security in Direct Connect
    published: null
    accessed: '2026-12-03'
    quote: Direct Connect supports only static CAK mode but not dynamic CAK mode.
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
    title: MAC Security in Direct Connect
    published: null
    accessed: '2026-12-03'
    quote: Direct Connect supports only static CAK mode but not dynamic CAK mode.
    id: signatures-1
scopes:
  - id: macsec
    label: Static MACsec circuit keys
    operation: macsec
    plane: data
    applies_when: Check the circuit encryption separately from the Direct Connect management API.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: AWS documents static symmetric MACsec keys for the circuit. PQ TLS guidance applies when delivering the key over the management connection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-applicable
        note: The MACsec circuit uses a static symmetric connectivity association key for peer authentication.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures:
        status: none
        note: The documented circuit path uses a static symmetric key and has no public-key signing supplier.
        source_refs:
          - key-exchange-1
    requirements: []
dependencies:
  - target: standard/aes-gcm
    constraint: AES-GCM link encryption on an eligible Direct Connect connection when MACsec is enabled
    basis: declared
    usage: possible
    phase: runtime
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
---

Check the circuit encryption separately from the Direct Connect management API.

## Official statements

- [MAC Security in Direct Connect - AWS Direct Connect](<https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html>) · read 2026-12-03
