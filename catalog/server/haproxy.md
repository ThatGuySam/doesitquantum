---
schema_version: 3
description: HAProxy distributes TCP and HTTP traffic across backend servers.
description_source: https://www.haproxy.org/
latest_known_version: 3.5.0
latest_known_version_source: https://www.haproxy.org/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "haproxy"
name: "HAProxy"
kind: "server"
ecosystem: "server"
vendor: "HAProxy Technologies"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  requires:
    - setting
  status: "pq-opt-in"
  since_version: "3.3 Community Performance / 3.2 Enterprise"
  algorithm: "X25519MLKEM768"
  note: "inherits from: aws-lc in vendor Community Performance 3.3+ or Enterprise 3.2+ packages; the documented configuration puts hybrid curves first."
  sources:
    - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
      title: "How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack"
      published: null
      accessed: "2026-12-03"
      quote: "HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively."
    - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
      title: "How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack"
      published: null
      accessed: "2026-12-03"
      quote: "ssl-default-bind-curves X25519MLKEM768:SecP256r1MLKEM768:X25519:P-384:P-256"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Verify the package flavor and both frontend and backend TLS settings."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.haproxy.com"
statements:
  - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
    title: "How to enable post-quantum cryptography and TLS termination with HAProxy"
    published: null
    accessed: "2026-12-03"
    quote: "HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively."
    publisher: "HAProxy Technologies"
    kind: "documentation"
headline_scope: tls
scope_sources:
  - url: https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy
    title: How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack
    published: null
    accessed: '2026-12-03'
    quote: HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively.
    id: key-exchange-1
  - url: https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy
    title: How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack
    published: null
    accessed: '2026-12-03'
    quote: ssl-default-bind-curves X25519MLKEM768:SecP256r1MLKEM768:X25519:P-384:P-256
    id: key-exchange-2
  - id: haproxy-aws-lc
    url: https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy
    title: HAProxy TLS termination with PQC
    quote: This works because both versions ship with AWS-LC as their cryptographic library
    published: null
    accessed: '2026-12-03'
  - id: ha-opt
    url: https://raw.githubusercontent.com/haproxy/haproxy/v3.5.0/doc/configuration.txt
    title: haproxy v3.5.0 configuration.txt
    published: null
    accessed: '2026-12-29'
    quote: "ssl-default-server-curves <curves>\n  This setting is only available when support for OpenSSL was built in."
  - id: ha-connect
    url: https://raw.githubusercontent.com/haproxy/haproxy/v3.5.0/src/cfgparse-ssl.c
    title: haproxy v3.5.0 cfgparse-ssl.c
    published: null
    accessed: '2026-12-29'
    quote: 'target = (args[0][12] == ''b'') ? &global_ssl.listen_default_curves : &global_ssl.connect_default_curves;'
  - id: ha-curves
    url: https://raw.githubusercontent.com/haproxy/haproxy/v3.5.0/src/ssl_sock.c
    title: haproxy v3.5.0 ssl_sock.c
    published: null
    accessed: '2026-12-29'
    quote: "conf_curves =  srv->ssl_ctx.curves;\n\tif (conf_curves) {\n\t\tif (!SSL_CTX_set1_curves_list(ctx, conf_curves)) {"
  - id: ha-parse
    url: https://raw.githubusercontent.com/haproxy/haproxy/v3.5.0/src/cfgparse-ssl.c
    title: haproxy v3.5.0 cfgparse-ssl.c
    published: null
    accessed: '2026-12-29'
    quote: '{ CFG_GLOBAL, "ssl-default-server-curves", ssl_parse_global_curves },'
  - id: ha-nooverride
    url: https://raw.githubusercontent.com/haproxy/haproxy/v3.5.0/src/cfgparse-ssl.c
    title: haproxy v3.5.0 cfgparse-ssl.c
    published: null
    accessed: '2026-12-29'
    quote: "if (global_ssl.connect_default_curves && !s->ssl_ctx.curves) {\n\t\ts->ssl_ctx.curves = strdup(global_ssl.connect_default_curves);"
  - id: os-alias
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/include/openssl/ssl.h.in
    title: openssl openssl-3.5.0 ssl.h.in
    published: null
    accessed: '2026-12-29'
    quote: '# define SSL_CTX_set1_curves_list      SSL_CTX_set1_groups_list'
  - id: os-groups
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CTX_set1_curves.pod
    title: openssl openssl-3.5.0 SSL_CTX_set1_curves.pod
    published: null
    accessed: '2026-12-29'
    quote: "SSL_CTX_set1_groups_list() sets the supported groups for B<ctx> to\nstring I<list>."
  - id: os-hybrid
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CTX_set1_curves.pod
    title: openssl openssl-3.5.0 SSL_CTX_set1_curves.pod
    published: null
    accessed: '2026-12-29'
    quote: "OpenSSL 3.5 also introduces support for three I<hybrid> ECDH PQ key exchange\nTLS groups: B<X25519MLKEM768>"
  - id: os-client
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CTX_set1_curves.pod
    title: openssl openssl-3.5.0 SSL_CTX_set1_curves.pod
    published: null
    accessed: '2026-12-29'
    quote: "For a TLS 1.3 client, all the groups in the string I<list> are added to the\nsupported groups extension of a C<ClientHello>"
  - id: os-share
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CTX_set1_curves.pod
    title: openssl openssl-3.5.0 SSL_CTX_set1_curves.pod
    published: null
    accessed: '2026-12-29'
    quote: "If no C<*> is used anywhere in the list,\na single key share for the leftmost valid group is sent."
  - id: ha-build
    url: https://raw.githubusercontent.com/haproxy/haproxy/v3.5.0/INSTALL
    title: haproxy v3.5.0 INSTALL
    published: null
    accessed: '2026-12-29'
    quote: "HAProxy currently\nsupports the OpenSSL library, and is known to build and work with branches\n1.1.1, and 3.0 to 4.1."
scopes:
  - id: tls
    label: HAProxy frontend TLS with hybrid curves
    operation: tls
    plane: data
    applies_when: HAProxy Technologies Enterprise 3.2+ or Community Performance 3.3+ with hybrid listener curves configured.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - haproxy-aws-lc
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: 'inherits from: aws-lc in vendor Community Performance 3.3+ or Enterprise 3.2+ packages; the documented configuration puts hybrid curves first.'
        basis: primary
        since_version: 3.3 Community Performance / 3.2 Enterprise
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: aws-lc
        target: tool/aws-lc
        version_constraint: AWS-LC bundled in the vendor package
        applies_when: HAProxy Technologies Enterprise 3.2+ or Community Performance 3.3+ with hybrid listener curves configured.
        feature: TLS group implementation
        source_refs:
          - haproxy-aws-lc
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The documented vendor packages ship AWS-LC. The operator selects the TLS policy.
  - id: backend-tls
    label: HAProxy backend TLS connection
    operation: tls
    plane: data
    applies_when: Verify the package flavor and both frontend and backend TLS settings.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The published frontend configuration does not establish the effective groups on backend connections.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: backend-openssl35
    label: HAProxy 3.5.0 TLS backend with OpenSSL 3.5.0
    operation: tls
    plane: data
    applies_when: HAProxy 3.5.0 built against OpenSSL 3.5.0 connects to a TLS 1.3 backend over TCP with the default provider and no per-server group override.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - ha-opt
      - ha-connect
      - ha-curves
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        algorithm: X25519MLKEM768
        since_version: null
        basis: primary
        note: Set ssl-default-server-curves X25519MLKEM768 to offer only this hybrid group to the backend. A full key exchange needs a backend that supports it.
        source_refs:
          - ha-opt
          - ha-parse
          - ha-connect
          - ha-nooverride
          - ha-curves
          - os-alias
          - os-groups
          - os-hybrid
          - os-client
          - os-share
    dependency_review:
      key_exchange:
        status: complete
        note: HAProxy passes the configured server group list to the OpenSSL client context. This scope assesses an explicit setting and leaves the unconfigured default open.
        source_refs:
          - ha-build
          - ha-nooverride
          - ha-curves
          - os-alias
          - os-hybrid
          - os-client
      signatures: unreviewed
    requirements:
      - id: tls-groups
        role: client
        group: tls
        target: tool/openssl
        version_constraint: 3.5.0
        capability: key_exchange
        applies_when: HAProxy 3.5.0 built against OpenSSL 3.5.0 connects to a TLS 1.3 backend over TCP with the default provider and no per-server group override.
        feature: TLS key exchange
        selection: selected
        source_refs:
          - ha-build
          - ha-nooverride
          - ha-curves
          - os-alias
          - os-hybrid
          - os-client
        evaluation:
          status: setup
          note: HAProxy passes the configured server group list to the OpenSSL client context. This scope assesses an explicit setting and leaves the unconfigured default open.
          bound_version: 3.5.0
          source_refs:
            - ha-build
            - ha-nooverride
            - ha-curves
            - os-alias
            - os-hybrid
            - os-client
---

Verify the package flavor and both frontend and backend TLS settings.

## Official statements

- [How to enable post-quantum cryptography and TLS termination with HAProxy](<https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy>) · read 2026-12-03
