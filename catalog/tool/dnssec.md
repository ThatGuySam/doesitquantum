---
schema_version: 3
description: DNSSEC uses digital signatures to verify the origin and integrity of DNS records.
description_source: https://www.rfc-editor.org/rfc/rfc4033.txt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "dnssec"
name: "DNSSEC"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "DNSSEC authenticates DNS records."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc4033.txt"
      title: "IETF RFC 4033"
      published: null
      accessed: "2026-12-03"
      quote: "These extensions do not provide confidentiality."
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA-44"
  note: "IANA algorithm 18 is optional for signers and validators. For example, the BIND 9.21.29 tests select MLDSA44 in a zone signing policy."
  sources:
    - url: "https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.txt"
      title: "www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.txt"
      published: null
      accessed: "2026-12-03"
      quote: "18 ML-DSA-44 MLDSA44 Y * MAY MAY MAY MAY"
    - url: "https://raw.githubusercontent.com/isc-projects/bind9/v9.21.29/bin/tests/system/mldsa/tests_mldsa.py"
      title: "ISC BIND 9.21.29 DNSSEC policy example"
      published: null
      accessed: "2026-12-28"
      quote: "dnssec-policy \"mldsa\" { keys { csk lifetime unlimited algorithm MLDSA44; }; };"
summary: "Verify the zone algorithm and the validating resolver’s support."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: dnssec
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc4033.txt
    title: IETF RFC 4033
    published: null
    accessed: '2026-12-03'
    quote: These extensions do not provide confidentiality.
    id: key-exchange-1
  - url: https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.txt
    title: www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.txt
    published: null
    accessed: '2026-12-03'
    quote: 18 ML-DSA-44 MLDSA44 Y * MAY MAY MAY MAY
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/isc-projects/bind9/v9.21.29/bin/tests/system/mldsa/tests_mldsa.py"
    title: "ISC BIND 9.21.29 DNSSEC policy example"
    published: null
    accessed: "2026-12-28"
    quote: "dnssec-policy \"mldsa\" { keys { csk lifetime unlimited algorithm MLDSA44; }; };"
scopes:
  - id: dnssec
    label: DNSSEC zone signing and validation
    operation: dnssec
    plane: data
    applies_when: A zone explicitly signed with an ML-DSA DNSSEC algorithm and software that validates that signed artifact. DNS transport is separate.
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
        note: DNSSEC authenticates DNS records.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: "IANA algorithm 18 is optional for signers and validators. For example, the BIND 9.21.29 tests select MLDSA44 in a zone signing policy."
        basis: primary
        since_version: null
        algorithm: ML-DSA-44
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Verify the zone algorithm and the validating resolver’s support.
