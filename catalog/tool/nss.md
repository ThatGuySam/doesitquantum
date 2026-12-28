---
schema_version: 3
description: Network Security Services provides libraries for cryptography and network security.
description_source: https://firefox-source-docs.mozilla.org/security/nss/
latest_known_version: "3.135"
latest_known_version_source: https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_135.html
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "nss"
name: "NSS"
kind: "software"
ecosystem: "tool"
vendor: "Mozilla"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "3.118"
  algorithm: "X25519MLKEM768"
  note: "3.105 included final ML-KEM behind classical groups; 3.118 moved it first in the default preference table."
  sources:
    - url: "https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_105.html"
      title: "NSS 3.105 release notes — Firefox Source Docs documentation"
      published: null
      accessed: "2026-12-03"
      quote: "libssl support for mlkem768x25519"
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c"
      title: "raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c"
      published: null
      accessed: "2026-12-03"
      quote: "HYGROUP(mlkem768, x25519, 256, MLKEM768, X25519, PR_TRUE)"
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c"
      title: "raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c"
      published: null
      accessed: "2026-12-03"
      quote: "ss->namedGroupPreferences[i] = &ssl_named_groups[i]"
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_105_RTM/lib/ssl/sslsock.c"
      title: "raw.githubusercontent.com/mozilla/nss/NSS_3_105_RTM/lib/ssl/sslsock.c"
      published: null
      accessed: "2026-12-03"
      quote: "{ ssl_grp_ec_curve25519, 256, ssl_kea_ecdh, SEC_OID_CURVE25519, PR_TRUE }"
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_117_RTM/lib/ssl/sslsock.c"
      title: "raw.githubusercontent.com/mozilla/nss/NSS_3_117_RTM/lib/ssl/sslsock.c"
      published: null
      accessed: "2026-12-03"
      quote: "{ ssl_grp_ec_curve25519, 256, ssl_kea_ecdh"
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_118_RTM/lib/ssl/sslsock.c"
      title: "raw.githubusercontent.com/mozilla/nss/NSS_3_118_RTM/lib/ssl/sslsock.c"
      published: null
      accessed: "2026-12-03"
      quote: "HYGROUP(mlkem768, x25519, 256, MLKEM768, X25519, PR_TRUE)"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "NSS has signature and certificate support by 3.128; a compatible credential is required."
  sources:
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/doc/src/releases/nss_3_128.md"
      title: "NSS 3.128 release notes"
      published: null
      accessed: "2026-12-28"
      quote: "ML-DSA tests for Sign/Verify, certificates and pkcs12."
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/lib/ssl/ssl3con.c"
      title: "raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/lib/ssl/ssl3con.c"
      published: null
      accessed: "2026-12-03"
      quote: "ssl_sig_mldsa44, ssl_sig_mldsa65, ssl_sig_mldsa87,"
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/lib/ssl/ssl.h"
      title: "NSS 3.128 server certificate API"
      published: null
      accessed: "2026-12-28"
      quote: "SSL_ConfigServerCert( PRFileDesc *fd, CERTCertificate *cert, SECKEYPrivateKey *key,"
    - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/gtests/ssl_gtest/tls_mldsa_unittest.cc"
      title: "NSS 3.128 ML-DSA certificate test"
      published: null
      accessed: "2026-12-28"
      quote: "Reset(TlsAgent::kServerMlDsa65); Connect(); CheckKeys(ssl_auth_mldsa65, ssl_sig_mldsa65);"
summary: "NSS added hybrid key exchange support in 3.105 and put it first in the default list in 3.118. Applications can change this order."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_105.html
    title: NSS 3.105 release notes — Firefox Source Docs documentation
    published: null
    accessed: '2026-12-03'
    quote: libssl support for mlkem768x25519
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c
    title: raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c
    published: null
    accessed: '2026-12-03'
    quote: HYGROUP(mlkem768, x25519, 256, MLKEM768, X25519, PR_TRUE)
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c
    title: raw.githubusercontent.com/mozilla/nss/NSS_3_134_RTM/lib/ssl/sslsock.c
    published: null
    accessed: '2026-12-03'
    quote: ss->namedGroupPreferences[i] = &ssl_named_groups[i]
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/mozilla/nss/NSS_3_105_RTM/lib/ssl/sslsock.c
    title: raw.githubusercontent.com/mozilla/nss/NSS_3_105_RTM/lib/ssl/sslsock.c
    published: null
    accessed: '2026-12-03'
    quote: '{ ssl_grp_ec_curve25519, 256, ssl_kea_ecdh, SEC_OID_CURVE25519, PR_TRUE }'
    id: key-exchange-4
  - url: https://raw.githubusercontent.com/mozilla/nss/NSS_3_117_RTM/lib/ssl/sslsock.c
    title: raw.githubusercontent.com/mozilla/nss/NSS_3_117_RTM/lib/ssl/sslsock.c
    published: null
    accessed: '2026-12-03'
    quote: '{ ssl_grp_ec_curve25519, 256, ssl_kea_ecdh'
    id: key-exchange-5
  - url: https://raw.githubusercontent.com/mozilla/nss/NSS_3_118_RTM/lib/ssl/sslsock.c
    title: raw.githubusercontent.com/mozilla/nss/NSS_3_118_RTM/lib/ssl/sslsock.c
    published: null
    accessed: '2026-12-03'
    quote: HYGROUP(mlkem768, x25519, 256, MLKEM768, X25519, PR_TRUE)
    id: key-exchange-6
  - url: "https://raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/doc/src/releases/nss_3_128.md"
    title: "NSS 3.128 release notes"
    published: null
    accessed: "2026-12-28"
    quote: ML-DSA tests for Sign/Verify, certificates and pkcs12.
    id: signatures-1
  - url: https://raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/lib/ssl/ssl3con.c
    title: raw.githubusercontent.com/mozilla/nss/NSS_3_128_RTM/lib/ssl/ssl3con.c
    published: null
    accessed: '2026-12-03'
    quote: ssl_sig_mldsa44, ssl_sig_mldsa65, ssl_sig_mldsa87,
    id: signatures-2
scopes:
  - id: tls
    label: NSS 3.118 and later default TLS groups
    operation: tls
    plane: data
    applies_when: NSS 3.118 or later with the library group preferences. Firefox has its own policy.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The preference table advertises the hybrid first. An application can alter group preferences, and server selection depends on the peer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-3
          - key-exchange-6
      - role: server
        capability: key_exchange
        status: needs-info
        note: The preference table advertises the hybrid first. An application can alter group preferences, and server selection depends on the peer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-3
          - key-exchange-6
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/nspr
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/nss.json
    basis: declared
  - target: standard/x25519
    constraint: NSS 3.117 ordering or the classical alternate in later releases.
    usage: possible
    basis: declared
    relationship: fallback
    scope: NSS 3.117 ordering or the classical alternate in later releases.
    source: https://raw.githubusercontent.com/mozilla/nss/NSS_3_117_RTM/lib/ssl/sslsock.c
---

NSS added hybrid key exchange support in 3.105 and put it first in the default list in 3.118. Applications can change this order.
