# First-party post-quantum evidence, round two

Reviewed publisher material on December 3, 2026. The branch adds official statements to 6 more entries and changes 1 capability ratings so far. 283 entries marked as using public-key cryptography directly or indirectly still have at least one unresolved capability. The search notes record the scope of the checks and sources that need another pass.

## Catalog counts

Stored statuses at baseline `cad589c` and at this checkpoint. Each capability is counted independently. Entries count once per ecosystem.

| Ecosystem | Entries | With statements | Key exchange unknown | Key exchange needs more info | Signatures unknown | Signatures needs more info |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| cloud | 95 | 71 → 71 | 28 → 28 | 4 → 4 | 40 → 40 | 1 → 1 |
| crates | 141 | 4 → 4 | 5 → 5 | 4 → 4 | 9 → 9 | 0 → 0 |
| crypto | 34 | 0 → 0 | 11 → 11 | 0 → 0 | 0 → 0 | 0 → 0 |
| go | 136 | 1 → 1 | 40 → 40 | 0 → 0 | 40 → 40 | 0 → 0 |
| messaging | 7 | 6 → 6 | 0 → 0 | 0 → 0 | 1 → 1 | 0 → 0 |
| npm | 141 | 1 → 1 | 19 → 19 | 0 → 0 | 17 → 17 | 0 → 0 |
| os | 45 | 9 → 14 | 4 → 4 | 10 → 10 | 24 → 24 | 0 → 0 |
| pypi | 133 | 1 → 1 | 31 → 31 | 0 → 0 | 33 → 33 | 0 → 0 |
| rubygems | 141 | 0 → 0 | 44 → 44 | 0 → 0 | 44 → 44 | 0 → 0 |
| runtime | 11 | 6 → 7 | 1 → 0 | 1 → 2 | 2 → 2 | 0 → 0 |
| server | 16 | 4 → 4 | 0 → 0 | 0 → 0 | 8 → 8 | 0 → 0 |
| tool | 49 | 12 → 12 | 4 → 4 | 1 → 1 | 18 → 18 | 0 → 0 |
| vpn | 12 | 9 → 9 | 0 → 0 | 0 → 0 | 6 → 6 | 0 → 0 |
| web | 1 | 0 → 0 | 0 → 0 | 0 → 0 | 0 → 0 | 0 → 0 |
| **Total** | 962 | 124 → 130 | 187 → 186 | 20 → 21 | 242 → 242 | 1 → 1 |

## Changed ratings

- [`runtime/dotnet`](<catalog/runtime/dotnet.md>) · key exchange · `unknown` → `needs-info`. SslStream inherits the system TLS provider. On Linux with stock OpenSSL 3.5 and default groups the library offers the hybrid; the .NET release alone does not identify the provider, policy or peer. [1](<https://learn.microsoft.com/en-us/dotnet/core/extensions/sslstream-troubleshooting>) · [2](<https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/>)

## Operating systems

- Canonical confirms that hybrid OpenSSH key exchange remains the default in 26.10. The release notes also cover the separate libp11 post-quantum signing API. The 26.04 and 25.10 publications document their defaults. [Ubuntu 26.10 security](https://ubuntu.com/blog/ubuntu-26-10-security) · [26.10 release notes](https://documentation.ubuntu.com/release-notes/26.10/) · [26.04.1 update](https://ubuntu.com/blog/upgrade-your-desktop-ubuntu-26-04-lts) · [25.10 security](https://ubuntu.com/blog/ubuntu-25-10-security-updates)
- Red Hat describes the 10.0 preview and the 10.1 default in separate announcements. AlmaLinux 9.7 introduces a PQ subpolicy. Rocky Linux 9.8 documents ML-KEM and ML-DSA in GnuTLS. Fedora's change log records an NSS policy setting. [RHEL 10.0](https://www.redhat.com/en/blog/post-quantum-cryptography-red-hat-enterprise-linux-10) · [RHEL 10.1](https://www.redhat.com/en/blog/whats-new-post-quantum-cryptography-rhel-101) · [AlmaLinux 9.7](https://wiki.almalinux.org/release-notes/9.7) · [Rocky Linux 9.8](https://rockylinux.org/news/rocky-linux-9-8-ga-release) · [Fedora 45 crypto-policies](https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/fedora-45.html)
- Apple's WWDC25 transcript covers application signing with CryptoKit. It does not settle system TLS certificate authentication for iOS 26 or macOS 26. [Apple Developer session](https://developer.apple.com/videos/play/wwdc2025/314/) · [Apple networking support](https://support.apple.com/en-us/122756)

## Browsers

- Chrome’s draft Kyber rollout, switch to ML-KEM and subsequent HTTPS authentication roadmap are separate records. The root program’s testing still used a traditional trusted X.509 certificate alongside the experimental MTC. It does not settle general HTTPS authentication. [Original rollout](https://blog.chromium.org/2023/08/protecting-chrome-traffic-with-hybrid.html) · [ML-KEM transition](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html) · [Authentication roadmap](https://www.chromium.org/Home/chromium-security/post-quantum-auth-roadmap/) · [Root program experiment](https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/)
- Firefox’s December enterprise policies describe the default hybrid and the separate opt-in ML-KEM-1024 group. NSS 3.128 contains implementation work. Mozilla’s Firefox certificate tracker still describes integration work, so the Firefox authentication rating stays open. [Default policy](https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/) · [CNSA 2.0 policy](https://firefox-admin-docs.mozilla.org/reference/policies/cnsa2keyagreementenabled/) · [NSS 3.128](https://firefox-source-docs.mozilla.org/security/nss/releases/nss_3_128.html) · [Firefox certificate tracker](https://bugzilla.mozilla.org/show_bug.cgi?id=2092696)
- Edge’s archive confirms the 131 hybrid TLS change. Neither it nor the policy establishes post-quantum certificate authentication. Brave’s own release identifies the Chromium build. The release does not establish Brave-specific HTTPS authentication. Apple’s developer session names Safari for hybrid TLS, and the WebKit feature notes do not identify a released PQ certificate configuration. [Edge stable archive](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel) · [Brave release](https://github.com/brave/brave-browser/releases/tag/v1.73.89) · [Safari 26 notes](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)

## Runtimes and standard TLS stacks

- .NET's SslStream documentation and the OpenSSL default group reference establish provider-dependent key exchange. The cross-platform table gives the OpenSSL requirement for the ML-DSA API. [SslStream](https://learn.microsoft.com/en-us/dotnet/core/extensions/sslstream-troubleshooting) · [.NET cryptography matrix](https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography)
- The Deno 2.8.3 notes cover the Web Crypto signing API. Deno 2.9.8 pins Rustls 0.23.40 with AWS-LC and its defaults disabled. Rustls 0.23.48's newer default does not prove a 2.9.8 binary's resolved TLS feature set. Bun's documentation and 1.4.5 release link TLS to BoringSSL. They leave the released TLS signature and certificate path open. [Deno release notes](https://github.com/denoland/deno/releases/tag/v2.8.3) · [Deno manifest](https://raw.githubusercontent.com/denoland/deno/v2.9.8/Cargo.toml) · [Rustls 0.23.48](https://github.com/rustls/rustls/releases/tag/v/0.23.48) · [Bun TLS](https://bun.com/docs/runtime/http/tls) · [Bun 1.4.5](https://bun.com/blog/bun-v1.4.5)
- Erlang publishes the default group in its SSL changelog. Go 1.26 adds two default hybrid groups between the 1.24 and 1.27 releases already in the entry. OpenJDK's delivered JEP describes the TLS default. Node's Web Crypto support and PHP's new Sodium extension are application APIs. [Erlang SSL](https://www.erlang.org/doc/apps/ssl/notes.html) · [Go 1.26](https://go.dev/doc/go1.26) · [OpenJDK JEP 527](https://openjdk.org/jeps/527) · [Node.js Web Crypto](https://nodejs.org/api/webcrypto.html) · [PHP 8.6](https://www.php.net/releases/8.6/en.php)
