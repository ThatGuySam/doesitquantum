---
schema_version: 3
description: Bun is a JavaScript runtime, bundler, package manager, and test runner.
description_source: https://bun.com/docs
latest_known_version: bun-v1.5.0
latest_known_version_source: https://github.com/oven-sh/bun/releases.atom
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: bun
name: Bun
kind: runtime
ecosystem: runtime
vendor: Bun
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  algorithm: X25519MLKEM768
  since_version: null
  note: On a fresh direct HTTPS connection over TCP, Bun 1.5.0 fetch uses the default BoringSSL group list and offers X25519MLKEM768 alongside X25519. The server must select the hybrid group. This covers the native client with stock TLS settings.
  sources:
    - id: bun-fetch
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/runtime/webcore/fetch.rs
      title: Bun 1.5.0 · fetch.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        if ssl_config.is_none() {
                ssl_config = crate::socket::http_client_defaults(vm);
            }
    - id: bun-task
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/runtime/webcore/fetch/FetchTasklet.rs
      title: Bun 1.5.0 · FetchTasklet.rs
      published: null
      accessed: 2026-12-29
      quote: "tls_props: fetch_options.ssl_config,"
    - id: bun-defaults
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/runtime/socket/SSLConfig.rs
      title: Bun 1.5.0 · SSLConfig.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        /// For a request without TLS options: its default context is built on the HTTP thread, which sees neither `tls.DEFAULT_CIPHERS` nor `tls.setDefaultCACertificates`.
        pub(crate) fn http_client_defaults(vm: &VirtualMachine) -> Option<bun_http::ssl_config::SharedPtr> {
            if !vm.tls_client_defaults_set() {
                return None;
    - id: bun-default-context
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/http/HTTPThread.rs
      title: Bun 1.5.0 · HTTPThread.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        /// The `SSL_CTX` of a TLS connection over TCP with these options: the default one, unless they need their own.
            pub(crate) fn ssl_ctx_for(
                &mut self,
                tls: Option<&ssl_config::SharedPtr>,
            ) -> crate::Result<OwnedSslCtx> {
                let Some(tls) = tls.filter(|tls| tls.get().requires_custom_request_ctx) else {
                    return Ok(self.default_ssl_ctx());
    - id: bun-context
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/http/HTTPContext.rs
      title: Bun 1.5.0 · HTTPContext.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        request_cert: 1,
                    ..Default::default()
                };
                self.init_with_opts(&opts)
    - id: bun-options
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/uws_sys/SocketContext.rs
      title: Bun 1.5.0 · SocketContext.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        sigalgs: None,
                    ecdh_curve: None,
    - id: bun-ssl
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/uws_sys/SocketContext.rs
      title: Bun 1.5.0 · SocketContext.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        /// Build a BoringSSL `SSL_CTX` from these options. The verify mode follows
            /// `request_cert`/`reject_unauthorized` only; see `us_ssl_ctx_from_options`.
            pub fn create_ssl_context(self, err: &mut create_bun_socket_error_t) -> Option<OwnedSslCtx> {
                c::us_ssl_ctx_from_options(self, err)
    - id: bun-curves
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/packages/bun-usockets/src/crypto/openssl.cpp
      title: Bun 1.5.0 · openssl.cpp
      published: null
      accessed: 2026-12-29
      quote: |-
        if (options.ecdh_curve) {
            if (!SSL_CTX_set1_groups_list(ssl_context.get(), options.ecdh_curve)) {
    - id: bun-pin
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/scripts/build/deps/boringssl.ts
      title: Bun 1.5.0 · boringssl.ts
      published: null
      accessed: 2026-12-29
      quote: const BORINGSSL_COMMIT = "3b0ec9f1c48faf732ff266a876053a503da3cb2d";
    - id: bun-fork
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/scripts/build/deps/boringssl.ts
      title: Bun 1.5.0 · boringssl.ts
      published: null
      accessed: 2026-12-29
      quote: |-
        repo: "oven-sh/boringssl",
            commit: BORINGSSL_COMMIT,
    - id: bun-initialize
      url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/ssl_lib.cc
      title: Bun’s BoringSSL 3b0ec9f1 · ssl_lib.cc
      published: null
      accessed: 2026-12-29
      quote: if (!ret->supported_group_list.CopyFrom(DefaultSupportedGroupIds())) {
    - id: bun-hybrid
      url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/ssl_key_share.cc
      title: Bun’s BoringSSL 3b0ec9f1 · ssl_key_share.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        static const uint16_t kDefaultSupportedGroupIds[] = {
              SSL_GROUP_X25519_MLKEM768,
              SSL_GROUP_X25519,
    - id: bun-first
      url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/extensions.cc
      title: Bun’s BoringSSL 3b0ec9f1 · extensions.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        // By default, predict the most preferred group.
            if (!default_key_shares.TryPushBack(supported_group_list[0])) {
    - id: bun-share
      url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/extensions.cc
      title: Bun’s BoringSSL 3b0ec9f1 · extensions.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        // We'll try to include one post-quantum and one classical initial key
            // share.
signatures:
  status: pq-opt-in
  algorithm: ML-DSA-44/65/87
  since_version: null
  requires:
    - private-pki
  note: Bun 1.5.0 fetch sets its own TLS verification preferences. The client offers ML-DSA-65, 87 and 44 for the TLS 1.3 server signature. This setup needs a server with an ML-DSA signing key and matching certificate, and a private CA trusted by Bun. The server can still use a classical credential.
  sources:
    - id: bun-sigalgs
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/packages/bun-usockets/src/crypto/openssl.cpp
      title: Bun 1.5.0 · openssl.cpp
      published: null
      accessed: 2026-12-29
      quote: |-
        if (options.sigalgs ? !SSL_CTX_set1_sigalgs_list(ssl_context.get(), options.sigalgs)
                              : !us_ssl_ctx_set_verify_signature_algorithms(ssl_context.get())) {
    - id: bun-algorithms
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/packages/bun-usockets/src/crypto/openssl.cpp
      title: Bun 1.5.0 · openssl.cpp
      published: null
      accessed: 2026-12-29
      quote: |-
        int us_ssl_ctx_set_verify_signature_algorithms(SSL_CTX *ctx) {
          static const uint16_t algorithms[] = {
              SSL_SIGN_ML_DSA_65,              SSL_SIGN_ML_DSA_87,           SSL_SIGN_ML_DSA_44,
    - id: bun-verify
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/packages/bun-usockets/src/crypto/openssl.cpp
      title: Bun 1.5.0 · openssl.cpp
      published: null
      accessed: 2026-12-29
      quote: return SSL_CTX_set_verify_algorithm_prefs(ctx, algorithms, sizeof(algorithms) / sizeof(algorithms[0]));
    - id: bun-ca
      url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/docs/runtime/networking/fetch.mdx
      title: Bun 1.5.0 · fetch.mdx
      published: null
      accessed: 2026-12-29
      quote: '// ca: [Bun.file("/path/to/ca.pem")],'
    - id: bun-tls13
      url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/ssl_privkey.cc
      title: Bun’s BoringSSL 3b0ec9f1 · ssl_privkey.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        {SSL_SIGN_ML_DSA_65, EVP_PKEY_ML_DSA_65, NID_undef, nullptr,
             /*is_rsa_pss=*/false, /*tls12_ok=*/false, /*tls13_ok=*/true,
             /*client_only=*/false},
    - id: bun-cert-verify
      url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/tls13_both.cc
      title: Bun’s BoringSSL 3b0ec9f1 · tls13_both.cc
      published: null
      accessed: 2026-12-29
      quote: if (!tls12_check_peer_sigalg(hs, &alert, signature_algorithm,
    - id: bun-verify-rules
      url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/extensions.cc
      title: Bun’s BoringSSL 3b0ec9f1 · extensions.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        // The peer must have selected an algorithm that is consistent with its public
          // key, the TLS version, and what we advertised.
          Span<const uint16_t> sigalgs = tls12_get_verify_sigalgs(hs);
          if (std::find(sigalgs.begin(), sigalgs.end(), sigalg) == sigalgs.end() ||
              !ssl_pkey_supports_algorithm(hs->ssl, pkey, sigalg, /*is_verify=*/true)) {
summary: Bun 1.5.0 fetch offers hybrid key exchange by default. For ML-DSA authentication the server needs a matching credential and Bun must trust its issuer.
last_verified: 2026-12-29
confidence: primary
headline_scope: fetch-https
scope_sources:
  - id: bun-node-library
    url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/docs/runtime/nodejs-compat.mdx
    title: Bun 1.5.0 · nodejs-compat.mdx
    published: null
    accessed: 2026-12-29
    quote: Bun uses BoringSSL
  - id: bun-node-auto
    url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/js/node/tls.ts
    title: Bun 1.5.0 · tls.ts
    published: null
    accessed: 2026-12-29
    quote: let DEFAULT_ECDH_CURVE = "auto";
  - id: bun-node-group
    url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/js/node/tls.ts
    title: Bun 1.5.0 · tls.ts
    published: null
    accessed: 2026-12-29
    quote: if (options.ecdhCurve === undefined) options.ecdhCurve = DEFAULT_ECDH_CURVE;
  - id: bun-node-server
    url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/js/node/tls.ts
    title: Bun 1.5.0 · tls.ts
    published: null
    accessed: 2026-12-29
    quote: |-
      sigalgs: given.sigalgs,
              ecdhCurve: given.ecdhCurve,
  - id: bun-node-tls
    url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/js/node/tls.ts
    title: Bun 1.5.0 · tls.ts
    published: null
    accessed: 2026-12-29
    quote: |-
      let DEFAULT_MIN_VERSION = "TLSv1.2",
        DEFAULT_MAX_VERSION = "TLSv1.3";
  - id: bun-node-default
    url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/src/runtime/socket/SSLConfig.rs
    title: Bun 1.5.0 · SSLConfig.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      // `ecdhCurve: 'auto'`, Node's default, means the library's default group list.
              result.ecdh_curve = generated.ecdh_curve.as_ref().and_then(|ecdh_curve| {
                  let bytes = ecdh_curve.to_utf8();
                  (bytes.slice() != b"auto").then(|| SensitiveCString::new(bytes.slice()))
  - id: bun-node-shared
    url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.5.0/packages/bun-usockets/src/crypto/openssl.cpp
    title: Bun 1.5.0 · openssl.cpp
    published: null
    accessed: 2026-12-29
    quote: |-
      /* SecureContext is mode-neutral (Node lets one back both tls.connect and
         * tls.createServer), so we can't bake client-vs-server into the CTX. CTX
  - id: bun-select
    url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/tls13_server.cc
    title: Bun’s BoringSSL 3b0ec9f1 · tls13_server.cc
    published: null
    accessed: 2026-12-29
    quote: if (!tls1_get_shared_group(hs, &hs->new_session->group_id)) {
  - id: bun-select-order
    url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/extensions.cc
    title: Bun’s BoringSSL 3b0ec9f1 · extensions.cc
    published: null
    accessed: 2026-12-29
    quote: |-
      for (size_t i = 0u; i < groups.size(); ++i) {
          uint16_t candidate_group = groups[i];
          auto match_it = std::find(supp.begin(), supp.end(), candidate_group);
  - id: bun-select-preference
    url: https://raw.githubusercontent.com/oven-sh/boringssl/3b0ec9f1c48faf732ff266a876053a503da3cb2d/ssl/extensions.cc
    title: Bun’s BoringSSL 3b0ec9f1 · extensions.cc
    published: null
    accessed: 2026-12-29
    quote: |-
      bool equal_with_next =
              !groups_flags.empty() &&
              (groups_flags[i] & SSL_GROUP_FLAG_EQUAL_PREFERENCE_WITH_NEXT);
          if (!equal_with_next && best_match.has_value()) {
            break;
scopes:
  - id: fetch-https
    label: Native fetch over HTTPS
    operation: tls
    plane: data
    roles:
      - client
    role_coverage: complete
    applies_when: Bun 1.5.0 makes a fresh, direct TLS 1.3 connection over TCP with native fetch. No proxy, HTTP/3, resumed session, custom groups or signature overrides.
    role_source_refs:
      - bun-fetch
      - bun-task
    claims:
      - role: client
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - bun-fetch
          - bun-task
          - bun-defaults
          - bun-default-context
          - bun-context
          - bun-options
          - bun-ssl
          - bun-curves
          - bun-pin
          - bun-fork
          - bun-initialize
          - bun-hybrid
          - bun-first
          - bun-share
      - role: client
        capability: signatures
        from_capability: signatures
        source_refs:
          - bun-sigalgs
          - bun-algorithms
          - bun-verify
          - bun-ca
          - bun-tls13
          - bun-cert-verify
          - bun-verify-rules
    dependency_review:
      key_exchange:
        status: complete
        note: The pinned BoringSSL build sends a hybrid key share under Bun’s default HTTPS settings.
        source_refs:
          - bun-pin
          - bun-fork
          - bun-curves
          - bun-hybrid
          - bun-first
      signatures:
        status: complete
        note: Bun enables verification of ML-DSA server signatures. This setup requires a compatible certificate and a trusted issuer.
        source_refs:
          - bun-pin
          - bun-sigalgs
          - bun-algorithms
          - bun-verify
          - bun-tls13
    requirements:
      - id: tls-groups
        role: client
        capability: key_exchange
        group: transport
        target: tool/boringssl
        version_constraint: Bun’s BoringSSL fork 3b0ec9f1c48faf732ff266a876053a503da3cb2d
        applies_when: Bun 1.5.0 makes a fresh, direct TLS 1.3 connection over TCP with native fetch. No proxy, HTTP/3, resumed session, custom groups or signature overrides.
        feature: TLS 1.3 supported groups and key shares
        source_refs:
          - bun-pin
          - bun-fork
          - bun-curves
          - bun-hybrid
          - bun-first
        selection: selected
        evaluation:
          status: met
          bound_version: 3b0ec9f1c48faf732ff266a876053a503da3cb2d
          note: The pinned BoringSSL build sends a hybrid key share under Bun’s default HTTPS settings.
          source_refs:
            - bun-pin
            - bun-fork
            - bun-curves
            - bun-hybrid
            - bun-first
      - id: tls-auth
        role: client
        capability: signatures
        group: authentication
        target: tool/boringssl
        version_constraint: Bun’s BoringSSL fork 3b0ec9f1c48faf732ff266a876053a503da3cb2d
        applies_when: Bun 1.5.0 makes a fresh, direct TLS 1.3 connection over TCP with native fetch. No proxy, HTTP/3, resumed session, custom groups or signature overrides.
        feature: TLS 1.3 server signature verification
        source_refs:
          - bun-pin
          - bun-sigalgs
          - bun-algorithms
          - bun-verify
          - bun-tls13
        selection: selected
        evaluation:
          status: setup
          bound_version: 3b0ec9f1c48faf732ff266a876053a503da3cb2d
          note: Bun enables verification of ML-DSA server signatures. This setup requires a compatible certificate and a trusted issuer.
          source_refs:
            - bun-pin
            - bun-sigalgs
            - bun-algorithms
            - bun-verify
            - bun-tls13
  - id: tls
    label: Node-compatible TLS sockets
    operation: tls
    plane: data
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - bun-node-library
      - bun-node-shared
    applies_when: Bun 1.5.0 node:tls uses tls.connect or tls.createServer for a full TLS 1.3 handshake with the default secure context, certificate authentication and the automatic group list.
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        algorithm: X25519MLKEM768
        since_version: null
        basis: primary
        note: The automatic group list includes X25519MLKEM768 first. The peer must select it.
        source_refs:
          - bun-node-library
          - bun-node-tls
          - bun-node-auto
          - bun-node-group
          - bun-node-default
          - bun-node-shared
          - bun-pin
          - bun-hybrid
          - bun-first
      - role: server
        capability: key_exchange
        status: pq-default
        algorithm: X25519MLKEM768
        since_version: null
        basis: primary
        note: The pinned TLS server implementation selects the first mutually supported group in its list. A client offering X25519MLKEM768 can negotiate it under the stock settings.
        source_refs:
          - bun-node-library
          - bun-node-tls
          - bun-node-auto
          - bun-node-group
          - bun-node-default
          - bun-node-shared
          - bun-pin
          - bun-hybrid
          - bun-node-server
          - bun-select
          - bun-select-order
          - bun-select-preference
    dependency_review:
      key_exchange:
        status: complete
        note: Bun’s Node-compatible sockets use the pinned BoringSSL group list.
        source_refs:
          - bun-node-library
          - bun-node-tls
          - bun-node-auto
          - bun-node-group
          - bun-node-default
          - bun-node-shared
          - bun-pin
          - bun-hybrid
      signatures: unreviewed
    requirements:
      - id: tls-groups
        role: client
        capability: key_exchange
        group: transport
        target: tool/boringssl
        version_constraint: Bun’s BoringSSL fork 3b0ec9f1c48faf732ff266a876053a503da3cb2d
        applies_when: Bun 1.5.0 node:tls under the default group policy.
        feature: TLS 1.3 supported groups and key shares
        source_refs:
          - bun-node-library
          - bun-node-tls
          - bun-node-auto
          - bun-node-group
          - bun-node-default
          - bun-node-shared
          - bun-pin
          - bun-hybrid
        selection: selected
        evaluation:
          status: met
          bound_version: 3b0ec9f1c48faf732ff266a876053a503da3cb2d
          note: The pinned TLS implementation lists X25519MLKEM768 first.
          source_refs:
            - bun-node-library
            - bun-node-tls
            - bun-node-auto
            - bun-node-group
            - bun-node-default
            - bun-node-shared
            - bun-pin
            - bun-hybrid
versions:
  - version: bun-v1.4.5
    released: 2026-11-19
    source: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5
    key_exchange:
      status: pq-default
      since_version: null
      algorithm: X25519MLKEM768
      note: "inherits from: boringssl at the revision pinned by Bun 1.4.5, whose node:tls default uses the library’s hybrid-first group list."
      sources:
        - url: https://bun.com/docs/runtime/nodejs-compat
          title: Node.js Compatibility | Bun Docs
          published: null
          accessed: 2026-12-03
          quote: Bun uses BoringSSL
        - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts
          title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts
          published: null
          accessed: 2026-12-03
          quote: DEFAULT_ECDH_CURVE = "auto"
        - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs
          title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs
          published: null
          accessed: 2026-12-03
          quote: use the library's default group list
        - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts
          title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts
          published: null
          accessed: 2026-12-03
          quote: const BORINGSSL_COMMIT = "fe703e9faa3bfd22b04eb192066856557b7e015c"
        - url: https://raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc
          title: raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc
          published: null
          accessed: 2026-12-03
          quote: kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768,
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: The release’s TLS signature selection and matching credentials were not established.
      sources: []
    summary: Check the TLS handshake independently of Bun’s WebCrypto methods.
    headline_scope: tls
    scopes:
      - id: tls
        label: Bun BoringSSL TLS
        operation: tls
        plane: data
        applies_when: The documented Bun build using its pinned BoringSSL and default TLS groups.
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
        claims:
          - role: client
            capability: key_exchange
            status: pq-default
            note: The pinned BoringSSL revision offers the hybrid group by default on the stock client path.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-4
              - key-exchange-5
          - role: server
            capability: key_exchange
            status: needs-info
            note: Bun serves TLS using BoringSSL. The cited default group table alone does not establish server negotiation under all options.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - key-exchange-1
              - key-exchange-4
              - key-exchange-5
        dependency_review:
          key_exchange:
            status: complete
            note: The pinned BoringSSL revision supplies the hybrid group for this build.
            source_refs:
              - key-exchange-1
              - key-exchange-4
              - key-exchange-5
          signatures: unreviewed
        requirements:
          - id: requirement-1
            role: client
            capability: key_exchange
            group: boringssl
            target: tool/boringssl
            version_constraint: Pinned BoringSSL revision in the documented Bun build
            applies_when: The documented Bun build using its pinned BoringSSL and default TLS groups.
            feature: Bundled TLS group implementation
            source_refs:
              - key-exchange-1
              - key-exchange-4
              - key-exchange-5
            selection: selected
            evaluation:
              status: met
              note: The bundled revision lists the hybrid group by default.
              bound_version: fe703e9faa3bfd22b04eb192066856557b7e015c
              source_refs:
                - key-exchange-1
                - key-exchange-4
                - key-exchange-5
    scope_sources:
      - url: https://bun.com/docs/runtime/nodejs-compat
        title: Node.js Compatibility | Bun Docs
        published: null
        accessed: 2026-12-03
        quote: Bun uses BoringSSL
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts
        title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts
        published: null
        accessed: 2026-12-03
        quote: DEFAULT_ECDH_CURVE = "auto"
        id: key-exchange-2
      - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs
        title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs
        published: null
        accessed: 2026-12-03
        quote: use the library's default group list
        id: key-exchange-3
      - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts
        title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts
        published: null
        accessed: 2026-12-03
        quote: const BORINGSSL_COMMIT = "fe703e9faa3bfd22b04eb192066856557b7e015c"
        id: key-exchange-4
      - url: https://raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc
        title: raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc
        published: null
        accessed: 2026-12-03
        quote: kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768,
        id: key-exchange-5
---

Bun 1.5.0 fetch offers hybrid key exchange by default. For ML-DSA authentication the server needs a matching credential and Bun must trust its issuer.
