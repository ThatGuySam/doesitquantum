---
schema_version: 3
description: Firefox is Mozilla's web browser.
description_source: https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/
latest_known_version: "162.0"
latest_known_version_source: https://product-details.mozilla.org/1.0/firefox_versions.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "firefox"
name: "Mozilla Firefox"
kind: "app"
ecosystem: "tool"
vendor: "Mozilla"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "132 (desktop, final ML-KEM)"
  algorithm: "X25519MLKEM768"
  note: "Firefox turns the group on through its own preference and uses its bundled NSS for TLS. 131 stable still had the preference on only in Nightly builds; 132 enables it on desktop, 135 enables desktop HTTP/3 and 145 enables Android. Firefox for iOS is not covered. The connection is hybrid only when the website also supports it. This describes the HTTPS connection between Firefox and the website, which stays hybrid inside a VPN. The VPN tunnel itself is a separate connection, and its key exchange depends on the VPN software and service."
  sources:
    - url: "https://www.firefox.com/en-US/firefox/132.0/releasenotes/"
      title: "Firefox 132.0, See All New Features, Updates and Fixes"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519)"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "security.tls.enable_kyber type: RelaxedAtomicBool value: @IS_NOT_ANDROID@"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_135_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_135_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "network.http.http3.enable_kyber type: RelaxedAtomicBool value: @IS_NOT_ANDROID@"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_145_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_145_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "security.tls.enable_kyber type: RelaxedAtomicBool value: true"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_131_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_131_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "value: @IS_NIGHTLY_BUILD@"
signatures:
  status: pq-opt-in
  since_version: "162"
  algorithm: ML-DSA
  note: Firefox 162 includes ML-DSA certificate support for private certificate authorities. It is off by default in release builds and needs the security.tls.enable_mldsa preference. The public Web PKI remains a separate migration.
  sources:
    - id: firefox-private
      url: https://blog.mozilla.org/en/mozilla/post-quantum-transition/
      title: Accelerating our post-quantum transition
      published: 2026-12-03
      quote: Support for post-quantum authentication in TLS landed in Firefox last month and is usable by organizations running private certificate infrastructures.
      accessed: 2026-12-10
    - id: firefox-162
      url: https://bugzilla.mozilla.org/show_bug.cgi?id=2092696
      title: Support ML-DSA certificates (Bug 2092696)
      published: null
      quote: Support ML-DSA certificates
      accessed: 2026-12-10
    - id: firefox-162-mldsa-pref
      url: https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_162_0_RELEASE/modules/libpref/init/StaticPrefList.yaml
      title: Firefox 162.0 · modules/libpref/init/StaticPrefList.yaml
      published: null
      quote: 'security.tls.enable_mldsa type: RelaxedAtomicBool value: @IS_NIGHTLY_BUILD@'
      accessed: 2026-12-13
  requires:
    - private-pki
    - flag
summary: "Firefox offers hybrid post-quantum key exchange for HTTPS by default: on desktop since 132, over HTTP/3 since 135 and on Android since 145. Websites still prove their identity with classical certificates. Since 162, Firefox can accept ML-DSA certificates from a private certificate authority once the security.tls.enable_mldsa preference is turned on. That preference is off by default in release builds."
last_verified: 2026-12-13
confidence: "primary"
statement_hosts:
  - blog.mozilla.org
  - firefox-admin-docs.mozilla.org
  - www.firefox.com
  - www.mozilla.org
statements:
  - url: https://blog.mozilla.org/en/mozilla/post-quantum-transition/
    title: Accelerating our post-quantum transition
    published: 2026-12-03
    quote: Support for post-quantum authentication in TLS landed in Firefox last month and is usable by organizations running private certificate infrastructures.
    accessed: 2026-12-10
    kind: announcement
    publisher: Mozilla
  - url: https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/
    title: "Firefox policy: CNSA2KeyAgreementEnabled"
    published: 2026-12-01
    accessed: 2026-12-03
    quote: ML-KEM-1024 is not offered by default.
    publisher: Mozilla
    kind: policy
  - url: https://www.firefox.com/en-US/firefox/132.0/releasenotes/
    title: Firefox 132.0 Release Notes
    publisher: Mozilla
    published: 2024-10-29
    accessed: 2026-12-03
    kind: release-notes
    quote: Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519) which secures communications against advanced / long-term threats.
  - url: https://www.mozilla.org/en-US/firefox/132.0/releasenotes/
    title: Firefox 132.0 release notes
    published: 2024-10-29
    quote: Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519)
    accessed: 2026-12-10
    kind: release-notes
    publisher: Mozilla
  - url: https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/
    title: PostQuantumKeyAgreementEnabled
    published: null
    quote: Firefox offers hybrid X25519 + ML-KEM-768 key agreement by default, so most deployments do not need this policy.
    accessed: 2026-12-10
    kind: policy
    publisher: Mozilla
headline_scope: outbound-https
scope_sources:
  - id: firefox-132-release
    url: https://www.firefox.com/en-US/firefox/132.0/releasenotes/
    title: Firefox 132.0, See All New Features, Updates and Fixes
    quote: Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519)
    published: null
    accessed: 2026-12-03
  - id: desktop-preference
    url: https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/modules/libpref/init/StaticPrefList.yaml
    title: raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/modules/libpref/init/StaticPrefList.yaml
    quote: 'security.tls.enable_kyber type: RelaxedAtomicBool value: @IS_NOT_ANDROID@'
    published: null
    accessed: 2026-12-03
  - id: browser-tls-provider
    url: https://firefox-source-docs.mozilla.org/networking/sec-necko-components.html
    title: Firefox NSS networking implementation
    published: null
    accessed: '2026-12-03'
    quote: will call into NSS for security functionality
  - id: nss-tag-132
    url: https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/security/nss/TAG-INFO
    title: Firefox 132.0 · security/nss/TAG-INFO
    quote: NSS_3_105_RTM
    published: null
    accessed: 2026-12-13
  - id: no-public-pq-ca
    url: https://blog.mozilla.org/en/mozilla/post-quantum-transition/
    title: Accelerating our post-quantum transition
    quote: As yet, there are no publicly trusted post-quantum certificate authorities.
    published: 2026-12-03
    accessed: 2026-12-13
scopes:
  - id: outbound-https
    label: Outbound HTTPS
    operation: tls
    plane: data
    applies_when: Firefox 132 desktop uses the default TLS preference for HTTPS over TCP with a compatible peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - firefox-132-release
      - desktop-preference
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - firefox-132-release
          - desktop-preference
        note: Firefox’s tagged desktop preference enables hybrid TLS 1.3 key exchange. HTTP/3 and Android have separate rollout thresholds.
        since_version: '132'
        algorithm: X25519MLKEM768
      - role: client
        capability: signatures
        status: pq-opt-in
        basis: primary
        source_refs:
          - firefox-private
          - no-public-pq-ca
          - firefox-162-mldsa-pref
        note: Public websites still present classical certificates, because no publicly trusted certificate authority issues post-quantum ones yet. Firefox 162 can accept ML-DSA certificates from a private certificate authority once security.tls.enable_mldsa is turned on. The preference is off by default in release builds.
        since_version: '162'
        algorithm: ML-DSA
    dependency_review:
      key_exchange:
        status: complete
        note: Firefox 132 bundles NSS 3.105, which supplies the hybrid TLS group that the Firefox preference turns on.
        source_refs:
          - browser-tls-provider
          - nss-tag-132
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: tool/nss
        version_constraint: Browser build using its documented bundled TLS implementation
        applies_when: Firefox 132 desktop uses the default TLS preference for HTTPS over TCP with a compatible peer.
        feature: Browser TLS implementation
        source_refs:
          - browser-tls-provider
        selection: selected
        evaluation:
          status: met
          bound_version: 3.105 in Firefox 132
          note: Firefox 132 bundles NSS 3.105, whose TLS library supports mlkem768x25519. The Firefox preference decides whether it is offered.
          source_refs:
            - nss-tag-132
            - tool/nss#key-exchange-1
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NZVDKPMR9RD
    url: https://apps.microsoft.com/detail/9NZVDKPMR9RD?hl=en-US&gl=US
  - platform: macos
    store: direct
    id: firefox-macos
    url: https://www.firefox.com/en-US/download/all/
  - platform: linux
    store: direct
    id: firefox-linux
    url: https://www.firefox.com/en-US/download/all/
registry: microsoft-store/9NZVDKPMR9RD
dependencies:
  - target: tool/nss
    constraint: Bundled NSS (3.105 in Firefox 132)
    usage: runtime
    basis: bundled-observed
    phase: runtime
    source: https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/security/nss/TAG-INFO
---

Firefox offers hybrid post-quantum key exchange for HTTPS by default: on desktop since 132, over HTTP/3 since 135 and on Android since 145. Websites still prove their identity with classical certificates. Since 162, Firefox can accept ML-DSA certificates from a private certificate authority once the security.tls.enable_mldsa preference is turned on. That preference is off by default in release builds.

## Official statements

- [Accelerating our post-quantum transition](<https://blog.mozilla.org/en/mozilla/post-quantum-transition/>) · 2026-12-03
- [Firefox policy: CNSA2KeyAgreementEnabled](<https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/>) · 2026-12-01
- [Firefox 132.0 Release Notes](<https://www.firefox.com/en-US/firefox/132.0/releasenotes/>) · 2024-10-29
- [Firefox 132.0 release notes](<https://www.mozilla.org/en-US/firefox/132.0/releasenotes/>) · 2024-10-29
- [PostQuantumKeyAgreementEnabled](<https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/>) · read 2026-12-10
