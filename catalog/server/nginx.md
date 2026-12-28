---
schema_version: 3
description: nginx is a web server, reverse proxy, and traffic load balancer.
description_source: https://nginx.org/en/
latest_known_version: 1.31.11
latest_known_version_source: https://nginx.org/en/download.html
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "nginx"
name: "nginx"
kind: "server"
ecosystem: "server"
vendor: "NGINX"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; the default auto setting uses the library group list."
  sources:
    - url: "https://nginx.org/en/docs/http/ngx_http_ssl_module.html"
      title: "Module ngx_http_ssl_module"
      published: null
      accessed: "2026-12-03"
      quote: "a list built into the OpenSSL library"
    - url: "https://blog.nginx.org/blog/pqc-nginx"
      title: "Post-Quantum Cryptography (PQC) support in NGINX – NGINX Community Blog"
      published: null
      accessed: "2026-12-03"
      quote: "NGINX has been compiled with a ≥3.5 version of OpenSSL"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://nginx.org/en/docs/http/ngx_http_ssl_module.html"
      title: "Module ngx_http_ssl_module"
      published: null
      accessed: "2026-12-03"
      quote: "a list built into the OpenSSL library"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/nginx/nginx/release-1.31.11/src/http/modules/ngx_http_ssl_module.c"
      title: "NGINX 1.31.11 HTTPS credential directives"
      published: null
      accessed: "2026-12-28"
      quote: "ngx_string(\"ssl_certificate\")"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: "Check the nginx build and the ssl_ecdh_curve setting."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "blog.nginx.org"
statements:
  - url: "https://blog.nginx.org/blog/pqc-nginx"
    title: "Post-Quantum Cryptography (PQC) support in NGINX"
    publisher: "NGINX"
    published: "2025-12-03"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "This means that if you want PQC enabled in your open-source NGINX instance, you must ensure that NGINX has been compiled with a ≥3.5 version of OpenSSL."
headline_scope: qualified-listener
scope_sources:
  - id: openssl-group-list
    url: https://nginx.org/en/docs/http/ngx_http_ssl_module.html
    title: Module ngx_http_ssl_module
    quote: a list built into the OpenSSL library
    published: null
    accessed: 2026-12-03
  - id: openssl-minimum
    url: https://blog.nginx.org/blog/pqc-nginx
    title: Post-Quantum Cryptography (PQC) support in NGINX – NGINX Community Blog
    quote: NGINX has been compiled with a ≥3.5 version of OpenSSL
    published: null
    accessed: 2026-12-03
  - id: debian-12-build
    url: https://blog.nginx.org/blog/pqc-nginx
    title: NGINX · Debian 12 OpenSSL version
    quote: Debian 12 “Bookworm” 3.0.x
    published: 2025-12-03
    accessed: 2026-12-03
scopes:
  - id: qualified-listener
    label: HTTPS listener
    operation: tls
    plane: data
    applies_when: Built with OpenSSL 3.5 or later, ssl_ecdh_curve set to auto, and a compatible peer.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - openssl-group-list
      - openssl-minimum
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - openssl-group-list
          - openssl-minimum
        note: The listener uses the built-in OpenSSL group list on the qualifying build.
        since_version: null
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange:
        status: complete
        note: The selected OpenSSL TLS group list supplies the hybrid group in this build.
        source_refs:
          - openssl-group-list
          - openssl-minimum
      signatures: unreviewed
    requirements:
      - id: listener-openssl
        role: server
        capability: key_exchange
        group: tls-provider
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: The HTTPS listener uses the built-in group list
        feature: X25519MLKEM768 group support
        source_refs:
          - openssl-group-list
          - openssl-minimum
        selection: selected
        evaluation:
          status: met
          bound_version: OpenSSL 3.5 or later
          source_refs:
            - tool/openssl#mlkem-since
            - tool/openssl#default-client-keyshare
          note: The built-in group list supplies X25519MLKEM768.
  - id: debian-12-listener
    label: Debian 12 stock listener
    operation: tls
    plane: data
    applies_when: The stock Debian 12 NGINX build in the documented matrix, using its bundled OpenSSL and the built-in group list.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - openssl-group-list
      - debian-12-build
    claims:
      - role: server
        capability: key_exchange
        status: not-pq
        basis: primary
        source_refs:
          - openssl-minimum
          - debian-12-build
        note: The stock build lacks the built-in hybrid TLS group. NGINX documents a workaround using a different build.
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: listener-openssl
        role: server
        capability: key_exchange
        group: tls-provider
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: The HTTPS listener uses the built-in group list
        feature: X25519MLKEM768 group support
        source_refs:
          - openssl-group-list
          - openssl-minimum
          - debian-12-build
        selection: selected
        evaluation:
          status: blocked
          bound_version: OpenSSL 3.0.x (Debian 12)
          source_refs:
            - debian-12-build
            - tool/openssl#mlkem-since
          note: OpenSSL 3.0.x predates built-in ML-KEM. Use a qualifying NGINX build with OpenSSL 3.5 or later for this path.
---

Check the nginx build and the ssl_ecdh_curve setting.

## Official statements

- [Post-Quantum Cryptography &#40;PQC&#41; support in NGINX](<https://blog.nginx.org/blog/pqc-nginx>) · 2025-12-03
