---
schema_version: 3
description: Git is a distributed version control system.
description_source: https://git-scm.com/about
latest_known_version: 2.56.1
latest_known_version_source: https://mirrors.edge.kernel.org/pub/software/scm/git/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "git"
name: "Git (HTTPS transport)"
kind: "app"
ecosystem: "tool"
vendor: "Git Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: X25519MLKEM768 (OpenSSL backend)
  note: Git HTTPS can use a libcurl build backed by OpenSSL 3.5 or newer. A build providing that backend, or selection via http.sslBackend where libcurl supports switching, enables OpenSSL’s default X25519MLKEM768 key share with a compatible TLS 1.3 server. Other distributions and SSH remotes have separate defaults.
  sources:
    - url: https://git-scm.com/docs/git-config
      title: Git configuration reference — http.sslBackend
      published: null
      accessed: 2026-12-11
      quote: Name of the SSL backend to use (e.g. "openssl" or "schannel").
    - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
      title: OpenSSL 3.5 TLS supported groups
      published: null
      accessed: 2026-12-11
      quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    - url: "https://raw.githubusercontent.com/git/git/v2.56.1/Documentation/config/http.adoc"
      title: "Git 2.56.1 HTTPS TLS provider selection"
      published: null
      accessed: "2026-12-28"
      quote: "http.sslBackend::\n\tName of the SSL backend to use (e.g. \"openssl\" or \"schannel\").\n\tThis option is ignored if cURL lacks support for choosing the SSL\n\tbackend at runtime."
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA (OpenSSL backend)
  note: Git HTTPS can use OpenSSL 3.5 or newer through a compatible libcurl build. ML-DSA TLS server authentication requires that backend and a compatible server certificate chain trusted by Git’s TLS client. Git commit signatures and SSH remotes use different configuration.
  sources:
    - url: https://git-scm.com/docs/git-config
      title: Git configuration reference — http.sslBackend
      published: null
      accessed: 2026-12-11
      quote: Name of the SSL backend to use (e.g. "openssl" or "schannel").
    - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
      title: OpenSSL 3.5.0 TLS signature preferences
      published: null
      accessed: 2026-12-11
      quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    - url: "https://raw.githubusercontent.com/git/git/v2.56.1/Documentation/config/http.adoc"
      title: "Git 2.56.1 HTTPS TLS provider selection"
      published: null
      accessed: "2026-12-28"
      quote: "http.sslBackend::\n\tName of the SSL backend to use (e.g. \"openssl\" or \"schannel\").\n\tThis option is ignored if cURL lacks support for choosing the SSL\n\tbackend at runtime."
    - url: "https://raw.githubusercontent.com/git/git/v2.56.1/Documentation/config/http.adoc"
      title: "Git 2.56.1 HTTPS CA configuration"
      published: null
      accessed: "2026-12-28"
      quote: "http.sslCAInfo::\n\tFile containing the certificates to verify the peer with when\n\tfetching or pushing over HTTPS."
summary: Git over HTTPS can negotiate hybrid key exchange and verify ML-DSA certificates through libcurl with OpenSSL 3.5+ and a compatible server. SSH and commit signing are separate.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: https-openssl
scope_sources:
  - url: https://git-scm.com/docs/git-config
    title: Git - git-config Documentation
    published: null
    accessed: 2026-12-03
    quote: Name of the SSL backend to use (e.g. "openssl" or "schannel").
    id: key-exchange-1
  - id: search-key-exchange-1
    url: https://git-scm.com/docs/git-config
    title: Git configuration reference — http.sslBackend
    published: null
    accessed: 2026-12-11
    quote: Name of the SSL backend to use (e.g. "openssl" or "schannel").
  - id: search-key-exchange-2
    url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: OpenSSL 3.5 TLS supported groups
    published: null
    accessed: 2026-12-11
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
  - id: search-signatures-1
    url: https://git-scm.com/docs/git-config
    title: Git configuration reference — http.sslBackend
    published: null
    accessed: 2026-12-11
    quote: Name of the SSL backend to use (e.g. "openssl" or "schannel").
  - id: search-signatures-2
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: OpenSSL 3.5.0 TLS signature preferences
    published: null
    accessed: 2026-12-11
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/git/git/v2.56.1/Documentation/config/http.adoc"
    title: "Git 2.56.1 HTTPS TLS provider selection"
    published: null
    accessed: "2026-12-28"
    quote: "http.sslBackend::\n\tName of the SSL backend to use (e.g. \"openssl\" or \"schannel\").\n\tThis option is ignored if cURL lacks support for choosing the SSL\n\tbackend at runtime."
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/git/git/v2.56.1/Documentation/config/http.adoc"
    title: "Git 2.56.1 HTTPS TLS provider selection"
    published: null
    accessed: "2026-12-28"
    quote: "http.sslBackend::\n\tName of the SSL backend to use (e.g. \"openssl\" or \"schannel\").\n\tThis option is ignored if cURL lacks support for choosing the SSL\n\tbackend at runtime."
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/git/git/v2.56.1/Documentation/config/http.adoc"
    title: "Git 2.56.1 HTTPS CA configuration"
    published: null
    accessed: "2026-12-28"
    quote: "http.sslCAInfo::\n\tFile containing the certificates to verify the peer with when\n\tfetching or pushing over HTTPS."
scopes:
  - id: tls
    label: Git outbound HTTPS
    operation: tls
    plane: data
    applies_when: The installed HTTPS backend or its TLS group settings are unknown.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Git can select its SSL backend. Check the installed libcurl and its active backend and group settings.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: curl
        target: tool/curl
        version_constraint: Git with its installed libcurl
        applies_when: Distinguish HTTPS from SSH remotes and commit signatures.
        feature: libcurl for Git HTTP remotes
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Git’s SSL backend setting applies to the libcurl transport. Verify what libcurl loads.
  - id: https-openssl
    label: Git HTTPS with OpenSSL 3.5+
    operation: tls
    plane: data
    roles:
      - client
    applies_when: Git over HTTPS can negotiate hybrid key exchange and verify ML-DSA certificates through libcurl with OpenSSL 3.5+ and a compatible server. SSH and commit signing are separate.
    role_coverage: complete
    role_source_refs:
      - search-key-exchange-1
      - search-key-exchange-2
      - search-signatures-1
      - search-signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Use a libcurl build with OpenSSL 3.5+ and a compatible peer. Select this backend where the build supports switching.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - key-exchange-setup
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Git HTTPS can use OpenSSL 3.5 or newer through a compatible libcurl build. ML-DSA TLS server authentication requires that backend and a compatible server certificate chain trusted by Git’s TLS client. Git commit signatures and SSH remotes use different configuration.
        basis: primary
        since_version: null
        algorithm: ML-DSA (OpenSSL backend)
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/gettext
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/git.json
    basis: declared
  - target: homebrew/pcre2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/git.json
    basis: declared
---

Git over HTTPS can negotiate hybrid key exchange and verify ML-DSA certificates through libcurl with OpenSSL 3.5+ and a compatible server. SSH and commit signing are separate.
