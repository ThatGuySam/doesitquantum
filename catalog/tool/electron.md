---
schema_version: 3
description: Electron uses Chromium networking for electron.net and renderer HTTPS requests.
description_source: https://www.electronjs.org/docs/latest/api/net
latest_known_version: v45.8.3
latest_known_version_source: https://github.com/electron/electron/releases.atom
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: Electron uses Chromium networking for electron.net and renderer HTTPS requests.
aliases: []
id: electron
name: Electron application runtime
kind: software
ecosystem: tool
vendor: OpenJS Foundation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-default
  algorithm: X25519MLKEM768
  since_version: null
  note: Electron 45.8.2 uses Chromium 156.0.8078.159 for net.fetch and renderer web fetch. With the default session policy, Chromium sends X25519MLKEM768 and X25519 key shares on fresh TLS 1.3 connections over TCP. The server must select the hybrid group. Node.js fetch and node:https use a different stack.
  sources:
    - id: electron-transport
      url: https://raw.githubusercontent.com/electron/electron/v45.8.2/docs/api/net.md
      title: Electron 45.8.2 · net.md
      published: null
      accessed: 2026-12-29
      quote: |-
        Sends a request, similarly to how `fetch()` works in the renderer, using
        Chromium's network stack. This differs from Node's `fetch()`, which uses
        Node.js's HTTP stack.
    - id: electron-fetch
      url: https://raw.githubusercontent.com/electron/electron/v45.8.2/lib/browser/api/net.ts
      title: Electron 45.8.2 · net.ts
      published: null
      accessed: 2026-12-29
      quote: |-
        function fetch(input: RequestInfo, init?: RequestInit): Promise<Response> {
          return session.defaultSession.fetch(input, init);
    - id: renderer-session
      url: https://raw.githubusercontent.com/electron/electron/v45.8.2/docs/api/structures/web-preferences.md
      title: Electron 45.8.2 · web-preferences.md
      published: null
      accessed: 2026-12-29
      quote: |-
        use the `partition` option instead, which accepts a partition string. When
          both `session` and `partition` are provided, `session` will be preferred.
          Default is the default session.
    - id: electron-pin
      url: https://raw.githubusercontent.com/electron/electron/v45.8.2/DEPS
      title: Electron 45.8.2 · DEPS
      published: null
      accessed: 2026-12-29
      quote: |-
        'chromium_version':
            '156.0.8078.159',
          'node_version':
            'v24.24.0',
    - id: electron-initial
      url: https://raw.githubusercontent.com/electron/electron/v45.8.2/shell/browser/electron_browser_context.cc
      title: Electron 45.8.2 · electron_browser_context.cc
      published: null
      accessed: 2026-12-29
      quote: ssl_config_(network::mojom::SSLConfig::New()) {
    - id: electron-context
      url: https://raw.githubusercontent.com/electron/electron/v45.8.2/shell/browser/net/network_context_service.cc
      title: Electron 45.8.2 · network_context_service.cc
      published: null
      accessed: 2026-12-29
      quote: network_context_params->initial_ssl_config = browser_context_->GetSSLConfig();
    - id: chromium-default
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/services/network/public/mojom/ssl_config.mojom
      title: Chromium 156.0.8078.159 · ssl_config.mojom
      published: null
      accessed: 2026-12-29
      quote: SSLNamedGroupsPreset named_groups_preset = kDefault;
    - id: chromium-shares
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/services/network/public/mojom/ssl_config.mojom
      title: Chromium 156.0.8078.159 · ssl_config.mojom
      published: null
      accessed: 2026-12-29
      quote: |-
        // Key shares:
          //   X25519MLKEM768 (0x11EC),
          //   X25519 (0x001D).
          kDefault,
    - id: chromium-preset
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/services/network/ssl_config_type_converter.cc
      title: Chromium 156.0.8078.159 · ssl_config_type_converter.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        case network::mojom::SSLNamedGroupsPreset::kDefault:
              // Do nothing, the `net::SSLContextConfig` constructor starts with the
              // default list.
              break;
    - id: chromium-group
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/net/ssl/ssl_config_service.cc
      title: Chromium 156.0.8078.159 · ssl_config_service.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        const SSLNamedGroupInfo kDefaultSSLSupportedGroups[] = {
            {.group_id = SSL_GROUP_X25519_MLKEM768, .send_key_share = true},
            {.group_id = SSL_GROUP_X25519, .send_key_share = true},
    - id: chromium-offer
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/net/socket/ssl_client_socket_impl.cc
      title: Chromium 156.0.8078.159 · ssl_client_socket_impl.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        const std::vector<uint16_t> key_shares =
              context_->config().GetSupportedGroups(/*key_shares_only=*/true);
          if (!key_shares.empty() &&
              !SSL_set1_client_key_shares(ssl_.get(), key_shares.data(),
                                          key_shares.size())) {
signatures:
  status: pq-opt-in
  algorithm: ML-DSA-44/65/87
  since_version: null
  requires:
    - private-pki
  note: For net.fetch and renderer web fetch, Electron 45.8.2 uses Chromium’s TLS client. Its verification list includes ML-DSA-44, 65 and 87. In this setup the server signs with an ML-DSA key and presents a matching certificate that chains to a locally trusted private CA. The built-in verifier must accept the chain. This covers TLS server authentication only.
  sources:
    - id: chromium-algorithms
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/net/socket/ssl_client_socket_impl.cc
      title: Chromium 156.0.8078.159 · ssl_client_socket_impl.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        static const uint16_t kVerifyPrefs[] = {
              SSL_SIGN_ML_DSA_44,
              SSL_SIGN_ML_DSA_65,
              SSL_SIGN_ML_DSA_87,
    - id: chromium-verify
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/net/socket/ssl_client_socket_impl.cc
      title: Chromium 156.0.8078.159 · ssl_client_socket_impl.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        if (!SSL_set_verify_algorithm_prefs(ssl_.get(), kVerifyPrefs,
                                              std::size(kVerifyPrefs))) {
    - id: chromium-backend
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/DEPS
      title: Chromium 156.0.8078.159 · DEPS
      published: null
      accessed: 2026-12-29
      quote: "'boringssl_revision': '2ea3200c3a3ec176613ab7a0b9a4ffc6db846120',"
    - id: chromium-tls13
      url: https://raw.githubusercontent.com/google/boringssl/2ea3200c3a3ec176613ab7a0b9a4ffc6db846120/ssl/ssl_privkey.cc
      title: Chromium’s BoringSSL 2ea3200c · ssl_privkey.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        {SSL_SIGN_ML_DSA_44, EVP_PKEY_ML_DSA_44, NID_undef, nullptr,
             /*is_rsa_pss=*/false, /*tls12_ok=*/false, /*tls13_ok=*/true,
             /*client_only=*/false},
    - id: chromium-policy
      url: https://raw.githubusercontent.com/chromium/chromium/156.0.8078.159/net/cert/cert_verify_proc_builtin.cc
      title: Chromium 156.0.8078.159 · cert_verify_proc_builtin.cc
      published: null
      accessed: 2026-12-29
      quote: "class PathBuilderDelegateImpl : public bssl::SimplePathBuilderDelegate {"
    - id: chromium-keys
      url: https://raw.githubusercontent.com/google/boringssl/2ea3200c3a3ec176613ab7a0b9a4ffc6db846120/pki/simple_path_builder_delegate.cc
      title: Chromium’s BoringSSL 2ea3200c · simple_path_builder_delegate.cc
      published: null
      accessed: 2026-12-29
      quote: |-
        if (pkey_id == EVP_PKEY_ML_DSA_44 || pkey_id == EVP_PKEY_ML_DSA_65 ||
              pkey_id == EVP_PKEY_ML_DSA_87) {
            // ML-DSA keys are acceptable.
            return true;
summary: Electron 45.8.2 offers hybrid key exchange for net.fetch and renderer fetch through Chromium. Server authentication with ML-DSA needs a trusted server certificate. Node.js fetch follows a separate path.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: tool/chromium
    basis: declared
    phase: runtime
    usage: possible
    constraint: 156.0.8078.159
    source: https://raw.githubusercontent.com/electron/electron/v45.8.2/DEPS
    scope: Electron 45.8.2 net.fetch and renderer web fetch
headline_scope: chromium-fetch
scopes:
  - id: chromium-fetch
    label: Chromium HTTPS client
    operation: tls
    plane: data
    roles:
      - client
    role_coverage: complete
    applies_when: Electron 45.8.2 uses the default session for main-process net.fetch or renderer web fetch. A new direct TLS 1.3 connection over TCP uses the built-in verifier, with no interception, custom protocol handler or policy override.
    role_source_refs:
      - electron-transport
      - electron-fetch
    claims:
      - role: client
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - electron-transport
          - electron-fetch
          - renderer-session
          - electron-pin
          - electron-initial
          - electron-context
          - chromium-default
          - chromium-shares
          - chromium-preset
          - chromium-group
          - chromium-offer
      - role: client
        capability: signatures
        from_capability: signatures
        source_refs:
          - chromium-algorithms
          - chromium-verify
          - chromium-backend
          - chromium-tls13
          - chromium-policy
          - chromium-keys
    dependency_review:
      key_exchange:
        status: complete
        note: The bundled Chromium TLS client sends the hybrid key share under its default policy.
        source_refs:
          - electron-pin
          - electron-context
          - chromium-default
          - chromium-group
          - chromium-offer
      signatures:
        status: complete
        note: The bundled Chromium client accepts ML-DSA signatures with a matching server credential and a trusted certificate chain.
        source_refs:
          - electron-pin
          - chromium-algorithms
          - chromium-verify
          - chromium-policy
          - chromium-keys
    requirements:
      - id: tls-groups
        role: client
        capability: key_exchange
        group: transport
        target: tool/chromium
        version_constraint: Chromium 156.0.8078.159
        applies_when: Electron 45.8.2 uses the default session for main-process net.fetch or renderer web fetch. A new direct TLS 1.3 connection over TCP uses the built-in verifier, with no interception, custom protocol handler or policy override.
        feature: TLS 1.3 supported groups and key shares
        source_refs:
          - electron-pin
          - electron-context
          - chromium-default
          - chromium-group
          - chromium-offer
        selection: selected
        evaluation:
          status: met
          bound_version: 156.0.8078.159
          note: The bundled Chromium TLS client sends the hybrid key share under its default policy.
          source_refs:
            - electron-pin
            - electron-context
            - chromium-default
            - chromium-group
            - chromium-offer
      - id: tls-auth
        role: client
        capability: signatures
        group: authentication
        target: tool/chromium
        version_constraint: Chromium 156.0.8078.159
        applies_when: Electron 45.8.2 uses the default session for main-process net.fetch or renderer web fetch. A new direct TLS 1.3 connection over TCP uses the built-in verifier, with no interception, custom protocol handler or policy override.
        feature: TLS 1.3 server signature verification
        source_refs:
          - electron-pin
          - chromium-algorithms
          - chromium-verify
          - chromium-policy
          - chromium-keys
        selection: selected
        evaluation:
          status: setup
          bound_version: 156.0.8078.159
          note: The bundled Chromium client accepts ML-DSA signatures with a matching server credential and a trusted certificate chain.
          source_refs:
            - electron-pin
            - chromium-algorithms
            - chromium-verify
            - chromium-policy
            - chromium-keys
---

Electron 45.8.2 offers hybrid key exchange for net.fetch and renderer fetch through Chromium. Server authentication with ML-DSA needs a trusted server certificate. Node.js fetch follows a separate path.
