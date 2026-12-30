# Does It Quantum

Find out which software, packages, operating systems, and cloud services use post-quantum cryptography. The catalog tracks key exchange and signatures separately and links to the evidence for both. [Browse the site](https://doesitquantum.com).

[Read the status](#how-to-read-a-status) · [Recent changes](#recent-changes) · [Algorithms](#algorithms-and-math) · [Apps](#most-popular-apps) · [Infrastructure](#critical-infrastructure) · [Packages](#top-200-packages) · [Q&A](#qa) · [Contribute](#how-to-contribute) · [CLI](#cli) · [Sitemap](#sitemap)

## How to read a status

- ✅ **Post-quantum by default** means the cited configuration negotiates or uses post-quantum cryptography without extra setup. Negotiation still requires a compatible peer.
- 🔶 **Available with setup** means use depends on a documented condition such as a setting, an API choice, a compatible signing key, or an upgrade. The entry explains who controls it.
- ❌ **Not post-quantum** means the evidence identifies quantum-vulnerable public-key cryptography in the stated scope.
- 🟠 **Needs more info** means the evidence leaves a specific question open.
- ❓ **Unknown** means the catalog lacks enough evidence for a rating.
- ➖ **Not applicable** means the capability is outside the stated scope.
- 🟡 **Partly** summarizes a provider whose products have mixed coverage.
- ⚑ marks a row with an open evidence flag. Open the entry for the scope, sources, and verification date.

## Recent changes

<!-- BEGIN GENERATED: recent -->

| Date | Entry | Capability | Change | Evidence update |
| --- | --- | --- | --- | --- |
| 2026-12-29 | [github.com/smartystreets/goconvey](catalog/go/github.com/smartystreets/goconvey.md) | Signatures | ➖ → ❓ | The web UI uses plain HTTP on loopback by default. The separate asset refresh script uses curl with… |
| 2026-12-29 | [github.com/smartystreets/goconvey](catalog/go/github.com/smartystreets/goconvey.md) | Key exchange | ➖ → ❓ | The web UI uses plain HTTP on loopback by default. The separate asset refresh script uses curl with… |
| 2026-12-29 | [Traefik](catalog/server/traefik.md) | Signatures | ❓ → 🔶 | Traefik offers hybrid key exchange by default. TLS 1.3 server signing with ML-DSA requires a certif… |
| 2026-12-29 | [Electron application runtime](catalog/tool/electron.md) | Signatures | ❓ → 🔶 | Electron’s Chromium client accepts ML-DSA server authentication with a suitable credential and trus… |
| 2026-12-29 | [Electron application runtime](catalog/tool/electron.md) | Key exchange | ❓ → ✅ | Electron 45.8.2 uses Chromium 156’s default hybrid key share for net.fetch and renderer web fetch. |
| 2026-12-29 | [Bun](catalog/runtime/bun.md) | Signatures | ❓ → 🔶 | Bun 1.5.0 fetch enables ML-DSA verification with a compatible server credential and trusted private… |
| 2026-12-29 | [AWS SDK multi-region request signer](catalog/npm/%40aws-sdk/signature-v4-multi-region.md) | Key exchange | ❓ → ➖ | The multi-region presigner returns the request for the caller to send. The reviewed Node.js all-reg… |
| 2026-12-29 | [AWS SDK CRT request signer](catalog/npm/%40aws-sdk/signature-v4-crt.md) | Key exchange | ❓ → ➖ | CrtSignerV4 returns a signed request to the application. Selecting SigV4a uses ECDSA P-256. The def… |
| 2026-12-29 | [Go standard HTTP transport](catalog/go/net/http.md) | Signatures | ❓ → 🔶 | Go 1.27 supports ML-DSA handshake signatures in TLS 1.3 with a compatible server certificate, key a… |
| 2026-12-29 | [Go standard HTTP transport](catalog/go/net/http.md) | Key exchange | ❓ → ✅ | Go 1.27.5 offers X25519MLKEM768 on default HTTPS connections. The server selects the group. |
| 2026-12-29 | [dnspython](catalog/pypi/dnspython.md) | Key exchange | ❓ → 🔶 | dnspython can use hybrid key exchange for DNS over TLS with a configured Python SSL context. The op… |
| 2026-12-29 | [oauthlib](catalog/pypi/oauthlib.md) | Key exchange | ❓ → ➖ | OAuthLib returns request components to the HTTP client, which handles TLS. Its OAuth 1 RSA signing … |
| 2026-12-28 | [asyncssh](catalog/pypi/asyncssh.md) | Key exchange | 🔶 → ✅ | AsyncSSH 2.24.0 and later offer hybrid ML-KEM by default with standard PyCA wheels. A compatible SS… |
| 2026-12-28 | [Cloudflare Tunnel &#40;cloudflared&#41;](catalog/cloud/cloudflare/cloudflare-tunnel.md) | Signatures | ❌ → 🔶 | Cloudflared 2026.12.2 adds beta ML-DSA-44 endpoint authentication with --pq on each replica. Trust … |
| 2026-12-28 | [golang.org/x/mod](catalog/go/golang.org/x/mod.md) | Signatures | ➖ → 🔶 | The sumdb/note package supports ML-DSA-44 checkpoint cosignatures with explicitly configured keys o… |

<!-- END GENERATED: recent -->

## Algorithms and math

<!-- BEGIN GENERATED: algorithms -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [ECDH](catalog/standard/ecdh.md) | ❌ | ❌ | ➖ | This algorithm does not support post-quantum encryption. |
| [X25519](catalog/standard/x25519.md) | ❌ | ❌ | ➖ | This algorithm does not support post-quantum encryption. |
| [Finite-field Diffie–Hellman](catalog/standard/ffdhe.md) | ❌ | ❌ | ➖ | This algorithm does not support post-quantum encryption. |
| [AES-GCM](catalog/standard/aes-gcm.md) | ➖ | ➖ | ➖ | AES-GCM is a symmetric authenticated-encryption mode for th… |
| [ML-KEM](catalog/standard/ml-kem.md) | ✅ | ✅ | ➖ | Post-quantum algorithm |
| [ML-KEM-768](catalog/standard/ml-kem-768.md) | ✅ | ✅ | ➖ | Post-quantum algorithm |
| [ECDSA](catalog/standard/ecdsa.md) | ❌ | ➖ | ❌ | This algorithm does not support post-quantum signatures. |
| [ML-DSA](catalog/standard/ml-dsa.md) | ✅ | ➖ | ✅ | Post-quantum algorithm |
| [X25519MLKEM768](catalog/standard/x25519mlkem768.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [Ed25519](catalog/standard/ed25519.md) | ❌ | ➖ | ❌ | This algorithm does not support post-quantum signatures. |
| [P-256 ECDH](catalog/standard/p-256-ecdh.md) | ❌ | ❌ | ➖ | This algorithm does not support post-quantum encryption. |
| [RSA](catalog/standard/rsa.md) | ❌ | ❌ | ❌ | This algorithm does not support post-quantum encryption or … |
| [sntrup761](catalog/standard/sntrup761.md) | ✅ | ✅ | ➖ | Post-quantum algorithm |
| [WebRTC DTLS-SRTP &#40;RFC 8827 baseline&#41;](catalog/protocol/webrtc-dtls-srtp.md) | ❌ | ❌ | ❓ | The RFC 8827 DTLS 1.2 interoperability baseline uses classi… |
| [FN-DSA &#40;Falcon&#41;](catalog/standard/fn-dsa.md) | ✅ | ➖ | ✅ | Post-quantum algorithm |
| [HQC](catalog/standard/hqc.md) | ✅ | ✅ | ➖ | Post-quantum algorithm |
| [mlkem1024nistp384-sha384](catalog/standard/mlkem1024nistp384-sha384.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [mlkem768nistp256-sha256](catalog/standard/mlkem768nistp256-sha256.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [mlkem768x25519-sha256](catalog/standard/mlkem768x25519-sha256.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [SecP256r1MLKEM768](catalog/standard/secp256r1mlkem768.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [SecP384r1MLKEM1024](catalog/standard/secp384r1mlkem1024.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [SLH-DSA](catalog/standard/slh-dsa.md) | ✅ | ➖ | ✅ | Post-quantum algorithm |
| [sntrup761x25519-sha512](catalog/standard/sntrup761x25519-sha512.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [ssh-mldsa44-ed25519](catalog/standard/ssh-mldsa44-ed25519.md) | ✅ | ➖ | ✅ | Hybrid: post-quantum combined with a classical algorithm |
| [ssh-mldsa87-p384](catalog/standard/ssh-mldsa87-p384.md) | ✅ | ➖ | ✅ | Hybrid: post-quantum combined with a classical algorithm |

<!-- END GENERATED: algorithms -->

## Most popular apps

<!-- BEGIN GENERATED: apps -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [Muse from Meta for Android](catalog/android-apps/com.facebook.aura.md) | 🟠 | 🟠 | ❓ | Meta reports internal post-quantum deployment. |
| [ChatGPT for desktop](catalog/desktop-apps/chatgpt.md) | 🟠 | 🟠 | ❓ | OpenAI and Anthropic announced an accelerated systems migra… |
| [Claude](catalog/desktop-apps/claude.md) | 🟠 | 🟠 | ❓ | Claude’s desktop app is available on Windows and macOS, wit… |
| [Muse from Meta for iOS](catalog/ios-apps/com.facebook.hatch.md) | 🟠 | 🟠 | ❓ | Meta reports internal post-quantum deployment. |
| [ChatGPT for Android](catalog/android-apps/com.openai.chatgpt.md) | ❌ | ❌ | ❓ | Inferred from Android Conscrypt |
| [WhatsApp &#40;Windows&#41;](catalog/desktop-apps/whatsapp-inc-whatsapp.md) | ❌ | ❌ | ❌ | WhatsApp’s October 2026 specification uses Curve25519 for c… |
| [ChatGPT for iOS](catalog/ios-apps/com.openai.chat.md) | 🟠 | 🟠 | ❓ | OpenAI and Anthropic announced an accelerated systems migra… |
| [T-Life for Android](catalog/android-apps/com.tmobile.tuesdays.md) | ❌ | ❌ | ❓ | Inferred from Android Conscrypt |
| [Trump Accounts for Android](catalog/android-apps/gov.trumpaccounts.goldeneagle.md) | ❌ | ❌ | ❓ | Inferred from Android Conscrypt |
| [Telegram Messenger](catalog/ios-apps/ph.telegra.telegraph.md) | ❌ | ❌ | ❓ | Telegram documents classical Diffie–Hellman for MTProto cli… |
| [WhatsApp &#40;Android&#41;](catalog/android-apps/com.whatsapp.md) | ❌ | ❌ | ❌ | WhatsApp’s October 2026 specification uses Curve25519 for c… |
| [Trump Accounts for iOS](catalog/ios-apps/gov.trumpaccounts.release.goldeneagle.md) | ❓ | 🟠 | ❓ | Apple documents hybrid key exchange for system TLS on iOS 2… |
| [مبادرة وطن](catalog/android-apps/iq.gov.ur.mubadarat.md) | ❌ | ❌ | ❓ | Inferred from Android Conscrypt |
| [Windows Scan](catalog/desktop-apps/windows-scan.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Claude for iOS](catalog/ios-apps/com.anthropic.claude.md) | 🟠 | 🟠 | ❓ | Anthropic and OpenAI announced an accelerated systems migra… |
| [Apple Devices](catalog/desktop-apps/apple-devices.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Shop for iOS](catalog/ios-apps/com.jadedlabs.arrive.md) | 🟠 | 🟠 | ❓ | iOS 26 offers X25519MLKEM768 through system TLS. Whether Sh… |
| [HP](catalog/desktop-apps/hp.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Google Gemini for iOS](catalog/ios-apps/com.google.gemini.md) | 🟠 | 🟠 | ❓ | Google describes post-quantum protection for traffic in tra… |
| [Health100 for iOS](catalog/ios-apps/com.health100.h100.app.md) | 🟠 | 🟠 | ❓ | iOS 26 offers X25519MLKEM768 through system TLS. Whether He… |

<!-- END GENERATED: apps -->

## Critical infrastructure

<!-- BEGIN GENERATED: infrastructure -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [golang.org/x/crypto](catalog/go/golang.org/x/crypto.md) | ✅ | ✅ | 🔶 | Go 1.27 or later can use an ML-DSA SSH signer. Provision a … |
| [cryptography](catalog/pypi/cryptography.md) | 🔶 | 🔶 | 🔶 | Use the ML-KEM and ML-DSA APIs in a compatible cryptography… |
| [requests](catalog/pypi/requests.md) | ❓ | ❓ | ❓ | Requests 2.34.2 uses urllib3 for its standard connection po… |
| [golang.org/x/oauth2](catalog/go/golang.org/x/oauth2.md) | ✅ | ✅ | ❌ | v0.38.0 requires Go 1.26. By default, HTTPS token requests … |
| [socket2](catalog/crates/socket2.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [pyjwt](catalog/pypi/pyjwt.md) | ❌ | ➖ | ❌ | PyJWT 2.15.1&#39;s documented JWT algorithms use classical publ… |
| [golang.org/x/mod](catalog/go/golang.org/x/mod.md) | 🔶 | ➖ | 🔶 | The sumdb/note package supports ML-DSA-44 checkpoint cosign… |
| [aws-sigv4](catalog/rubygems/aws-sigv4.md) | ❌ | ➖ | ❌ | The aws-sigv4 gem signs AWS requests with HMAC-SHA-256 by d… |
| [rustls](catalog/crates/rustls.md) | ✅ | ✅ | 🔶 | Select compatible credentials to authenticate with ML-DSA. … |
| [mini&#95;portile2](catalog/rubygems/mini_portile2.md) | ❓ | ❓ | ❓ | During a build, MiniPortile downloads configured source arc… |
| [hyper](catalog/crates/hyper.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [virtualenv](catalog/pypi/virtualenv.md) | ❓ | ❓ | ❓ | The tool can download updated seed wheels from PyPI. |
| [nix](catalog/crates/nix.md) | ❓ | ❓ | ❓ | The crate exposes POSIX socket operations, including connec… |
| [jwt](catalog/rubygems/jwt.md) | 🔶 | ➖ | 🔶 | JWT 3.5.0 adds optional ML-DSA signing and verification wit… |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | h2 0.4.21 starts its HTTP/2 handshake on a connection that … |
| [execnet](catalog/pypi/execnet.md) | ❓ | ❓ | ❓ | Creates gateways to remote Python interpreters over sockets… |
| [google-auth](catalog/pypi/google-auth.md) | ❌ | ➖ | ❌ | Google Auth signs service-account JWTs with classical algor… |
| [distlib](catalog/pypi/distlib.md) | 🟠 | 🟠 | ❓ | The package queries package indexes and can upload distribu… |
| [dnspython](catalog/pypi/dnspython.md) | 🔶 | 🔶 | 🔶 | dnspython can use hybrid key exchange for DNS over TLS with… |
| [rustls-webpki](catalog/crates/rustls-webpki.md) | 🔶 | ➖ | 🔶 | Enable the aws-lc-rs feature for ML-DSA certificate signatu… |
| [github.com/go-sql-driver/mysql](catalog/go/github.com/go-sql-driver/mysql.md) | ❌ | ❌ | ❓ | The driver uses RSA-OAEP for RSA password wrapping. Go hand… |
| [ring](catalog/crates/ring.md) | ❌ | ❌ | ❌ | The ring crate supports X25519 and ECDH on P-256 or P-384 f… |
| [reqwest](catalog/crates/reqwest.md) | 🟠 | 🟠 | ❓ | Reqwest 0.13.5 defaults to Rustls on native targets. An ins… |
| [werkzeug](catalog/pypi/werkzeug.md) | ❓ | ❓ | ❓ | The development server listens for HTTP requests and suppor… |
| [google-api-core](catalog/pypi/google-api-core.md) | 🟠 | 🟠 | ❓ | The documented interface implements a network client, netwo… |
| [drb](catalog/rubygems/drb.md) | 🔶 | 🔶 | 🔶 | With drb/ssl enabled, two OpenSSL 3.5 or later peers use hy… |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [Mozilla Firefox](catalog/tool/firefox.md) | ✅ | ✅ | 🔶 | Firefox offers hybrid post-quantum key exchange for HTTPS b… |
| [nodeenv](catalog/pypi/nodeenv.md) | ❓ | ❓ | ❓ | Nodeenv downloads Node.js over HTTPS with urllib. The --wit… |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [Pexpect](catalog/pypi/pexpect.md) | 🟠 | 🟠 | 🟠 | For remote sessions, the selected child program controls th… |
| [mcp](catalog/pypi/mcp.md) | ❓ | ❓ | ❓ | The MCP SDK supports network connections over streamable HT… |
| [signet](catalog/rubygems/signet.md) | ❓ | ❓ | ❌ | Signet selects HS256 or RS256 for JWT assertions. HTTPS dep… |
| [net-protocol](catalog/rubygems/net-protocol.md) | ❓ | ❓ | ❓ | The package supplies shared socket I/O and TLS helpers to n… |
| [pre-commit](catalog/pypi/pre-commit.md) | 🟠 | 🟠 | 🟠 | Remote hook installation uses Git. Key exchange and authent… |
| [googleauth](catalog/rubygems/googleauth.md) | ❓ | ❓ | ❌ | The googleauth gem uses RSA to sign service account JWTs. T… |
| [net-smtp](catalog/rubygems/net-smtp.md) | ❓ | ❓ | ❓ | SMTP client that opens connections; STARTTLS/SMTPS via Ruby… |
| [pynacl](catalog/pypi/pynacl.md) | ❌ | ❌ | ❌ | PyNaCl 1.6.2 uses Curve25519 for the Box shared secret and … |
| [pyopenssl](catalog/pypi/pyopenssl.md) | ✅ | ✅ | 🔶 | pyOpenSSL inherits hybrid TLS defaults when linked to OpenS… |
| [github.com/miekg/dns](catalog/go/github.com/miekg/dns.md) | ❓ | ❓ | ❌ | The miekg/dns DNSSEC registry lists classical signing algor… |
| [psycopg-binary](catalog/pypi/psycopg-binary.md) | ❓ | ❓ | ❓ | C optimisation package for psycopg 3 bundling libpq, which … |
| [rubygems-update](catalog/rubygems/rubygems-update.md) | ❓ | ❓ | 🔶 | RubyGems 4.1.0 can sign gems with an ML-DSA key and a compa… |
| [OpenSSL](catalog/tool/openssl.md) | ✅ | ✅ | 🔶 | OpenSSL 3.5&#43; offers hybrid ML-KEM TLS key exchange by defau… |
| [byebug](catalog/rubygems/byebug.md) | ❓ | ❓ | ❓ | Debugger that also offers a remote debugging server/client … |
| [net-ssh](catalog/rubygems/net-ssh.md) | ❌ | ❌ | ❌ | Net::SSH 8.2.0 lists classical algorithms for SSH key excha… |
| [hf-xet](catalog/pypi/hf-xet.md) | ❓ | ❓ | ❓ | The package uploads and downloads data from Hugging Face Xe… |
| [github.com/dgrijalva/jwt-go](catalog/go/github.com/dgrijalva/jwt-go.md) | ❌ | ➖ | ❌ | The archived dgrijalva/jwt-go implementation bundles classi… |
| [oauthlib](catalog/pypi/oauthlib.md) | ❌ | ➖ | ❌ | OAuthLib returns request components to the HTTP client, whi… |
| [webrick](catalog/rubygems/webrick.md) | ❓ | ❓ | ❓ | The web server listens for HTTP and HTTPS requests and can … |
| [Network.framework / URLSession](catalog/tool/network-framework.md) | ✅ | ✅ | ❓ | Apple’s Network framework offers hybrid ML-KEM by default f… |
| [scikit-learn](catalog/pypi/scikit-learn.md) | ❓ | ❓ | ❓ | The dataset utilities can download data over HTTPS. |
| [asyncpg](catalog/pypi/asyncpg.md) | 🟠 | 🟠 | 🟠 | The driver prefers TLS and can fall back to a plaintext con… |
| [github.com/docker/go-connections](catalog/go/github.com/docker/go-connections.md) | ❓ | ❓ | ❓ | Socket, proxy and TLS-configuration helpers for Docker clie… |
| [eventmachine](catalog/rubygems/eventmachine.md) | ❓ | ❓ | ❓ | Event-driven network engine; its start&#95;tls integrates OpenS… |
| [aws-sdk-resources](catalog/rubygems/aws-sdk-resources.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [github.com/decred/dcrd/dcrec/secp256k1/v4](catalog/go/github.com/decred/dcrd/dcrec/secp256k1/v4.md) | ❌ | ❌ | ❌ | Decred’s Go secp256k1 module provides classical elliptic-cu… |
| [vite](catalog/npm/vite.md) | ❓ | ❓ | ❓ | Vite runs HTTP and WebSocket servers for development and ca… |
| [Debian](catalog/os/debian.md) | ✅ | ✅ | 🔶 | Debian 13 ships OpenSSL 3.5 and OpenSSH 10.0 with upstream … |
| [github.com/go-openapi/swag](catalog/go/github.com/go-openapi/swag.md) | ❓ | ❓ | ❓ | The module includes a loader that retrieves OpenAPI documen… |
| [Ubuntu](catalog/os/ubuntu.md) | ✅ | ✅ | 🔶 | The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSS… |
| [github.com/armon/go-metrics](catalog/go/github.com/armon/go-metrics.md) | ❓ | ❓ | ❓ | The package can send metrics to network sinks such as Stats… |
| [rsa &#40;Python package&#41;](catalog/pypi/rsa.md) | ❌ | ❌ | ❌ | The Python rsa package implements classical RSA public-key … |
| [google-cloud-core](catalog/pypi/google-cloud-core.md) | 🟠 | 🟠 | ❓ | The documented interface implements a network client, netwo… |
| [aws-sdk](catalog/rubygems/aws-sdk.md) | ❓ | ❓ | ❓ | Meta gem for the AWS SDK; aws-sdk-core sends HTTPS requests… |
| [jose](catalog/npm/jose.md) | ❌ | ❌ | 🔶 | Choose an ML-DSA algorithm explicitly. The runtime must sup… |
| [selenium-webdriver](catalog/rubygems/selenium-webdriver.md) | ❓ | ❓ | ❓ | The package communicates over WebDriver HTTP and WebSocket … |
| [Node.js](catalog/runtime/nodejs.md) | ✅ | ✅ | 🔶 | Check process.versions.openssl for the node:tls and node:ht… |
| [github.com/docker/distribution](catalog/go/github.com/docker/distribution.md) | ❓ | ❓ | ❓ | The module includes an HTTP registry server and a client fo… |
| [github.com/Azure/go-autorest](catalog/go/github.com/Azure/go-autorest.md) | ❓ | ❓ | ❓ | The client sends requests for Azure SDKs using Go HTTP tran… |
| [Python ssl &#40;CPython&#41;](catalog/runtime/python.md) | ✅ | ✅ | 🔶 | Read ssl.OPENSSL&#95;VERSION in the exact Python interpreter se… |
| [Google Resumable Media](catalog/pypi/google-resumable-media.md) | 🟠 | 🟠 | 🟠 | The download API accepts a Requests session. Key exchange a… |
| [paramiko](catalog/pypi/paramiko.md) | ✅ | ✅ | ❌ | Paramiko 5.1.0 prefers mlkem768x25519-sha256 when cryptogra… |
| [prompt-toolkit](catalog/pypi/prompt-toolkit.md) | ❓ | ❓ | ❓ | The package can serve terminal applications over Telnet or … |
| [websocket-client](catalog/pypi/websocket-client.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [Amazon Linux](catalog/os/amazon-linux.md) | 🔶 | 🔶 | 🔶 | The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 w… |
| [debian &#40;Docker image&#41;](catalog/docker-images/debian.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [authlib](catalog/pypi/authlib.md) | ❌ | ❌ | ❌ | Authlib’s bundled JOSE algorithms include RSA-OAEP for JWE … |
| [Azure Identity](catalog/pypi/azure-identity.md) | 🟠 | 🟠 | 🟠 | The default authority is in Azure Public Cloud. Key exchang… |
| [uv](catalog/pypi/uv.md) | ❓ | ❓ | ❓ | The package manager downloads packages and Python builds fr… |
| [crypto/tls](catalog/go/crypto/tls.md) | ✅ | ✅ | 🔶 | Check CurvePreferences, GODEBUG and the Go version embedded… |
| [Android Conscrypt](catalog/tool/conscrypt.md) | ❌ | ❌ | ❌ | Conscrypt uses a platform build of BoringSSL to provide And… |
| [joserfc](catalog/pypi/joserfc.md) | ❌ | ❌ | ❌ | The built-in JOSE algorithms use classical public-key crypt… |
| [aws-lc-rs](catalog/crates/aws-lc-rs.md) | 🔶 | 🔶 | 🔶 | Applications can select ML-KEM for key encapsulation and ML… |
| [SunJSSE TLS provider](catalog/tool/sunjsse.md) | ✅ | ✅ | ❌ | SunJSSE supplies a TLS implementation for Java applications… |
| [pymysql](catalog/pypi/pymysql.md) | ❌ | ❌ | ❓ | PyMySQL 1.2.4 uses classical RSA for password wrapping. TLS… |
| [Alpine Linux](catalog/os/alpine.md) | ✅ | ✅ | 🔶 | Alpine 3.22&#43; packages OpenSSL 3.5 and OpenSSH 10.0&#43; with up… |
| [openssl &#40;Ruby gem&#41;](catalog/rubygems/openssl.md) | ✅ | ✅ | 🔶 | Ruby can inherit the X25519MLKEM768 TLS offer from OpenSSL … |
| [Java &#40;OpenJDK / SunJSSE&#41;](catalog/runtime/java.md) | ✅ | ✅ | 🔶 | Check the JSSE provider, named groups and JDK update line. |
| [Schannel](catalog/tool/schannel.md) | 🔶 | 🔶 | 🔶 | Check Windows servicing level and the supported-groups poli… |
| [net-http](catalog/rubygems/net-http.md) | ❓ | ❓ | ❓ | Net::HTTP 0.11.0 tests X25519MLKEM768 with ML-DSA-65 certif… |
| [pymupdf](catalog/pypi/pymupdf.md) | ❓ | ❓ | ❓ | A PyMuPDF source build downloads the MuPDF source archive w… |
| [BoringSSL](catalog/tool/boringssl.md) | ✅ | ✅ | 🔶 | Identify the application’s pinned BoringSSL revision and gr… |
| [ubuntu &#40;Docker image&#41;](catalog/docker-images/ubuntu.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [github.com/google/gnostic-models](catalog/go/github.com/google/gnostic-models.md) | 🟠 | 🟠 | 🟠 | The compiler can load remote files. Key exchange and certif… |
| [LangChain Core](catalog/pypi/langchain-core.md) | 🟠 | 🟠 | 🟠 | Graph rendering can call a remote API. Key exchange and cer… |
| [github.com/smartystreets/goconvey](catalog/go/github.com/smartystreets/goconvey.md) | ❓ | ❓ | ❓ | The web UI uses plain HTTP on loopback by default. The sepa… |
| [buildpack-deps &#40;Docker image&#41;](catalog/docker-images/buildpack-deps.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [k8s.io/streaming](catalog/go/k8s.io/streaming.md) | 🟠 | 🟠 | 🟠 | The SPDY transport accepts Go TLS settings. Key exchange an… |
| [SecretStorage](catalog/pypi/secretstorage.md) | 🟠 | 🟠 | 🟠 | SecretStorage documents encrypted sessions by default. The … |
| [jaraco.context](catalog/pypi/jaraco-context.md) | 🟠 | 🟠 | 🟠 | The archive helper can download remote content. HTTPS key e… |
| [github.com/gomodule/redigo](catalog/go/github.com/gomodule/redigo.md) | ❓ | ❓ | ❓ | Redis client; optional TLS via crypto/tls. |
| [Go](catalog/runtime/go.md) | ✅ | ✅ | 🔶 | Read the toolchain version in the running Go binary. |
| [prometheus-client](catalog/pypi/prometheus-client.md) | ❓ | ❓ | ❓ | The package runs a metrics HTTP server and can send metrics… |
| [github.com/hashicorp/go-retryablehttp](catalog/go/github.com/hashicorp/go-retryablehttp.md) | ❓ | ❓ | ❓ | HTTP client with retries; TLS via net/http and crypto/tls. |
| [golang-jwt](catalog/go/github.com/golang-jwt/jwt.md) | ❌ | ➖ | ❌ | The golang-jwt v5.4.0 release bundles classical and symmetr… |
| [x25519-dalek](catalog/crates/x25519-dalek.md) | ❌ | ❌ | ➖ | The x25519-dalek crate implements classical X25519 Diffie–H… |
| [etcd Go client utilities v3](catalog/go/go.etcd.io/etcd/client/pkg/v3.md) | ❓ | ❓ | ❓ | The transport package builds Go TLS configurations for clie… |
| [npm CLI registry client](catalog/tool/npm.md) | ❓ | ❓ | ❓ | The npm CLI queries a configured package registry through n… |
| [google-cloud-storage](catalog/pypi/google-cloud-storage.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [Ruby / OpenSSL](catalog/runtime/ruby.md) | ✅ | ✅ | 🔶 | Check the Ruby/OpenSSL gem and the loaded SSL library. |
| [alpine &#40;Docker image&#41;](catalog/docker-images/alpine.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [Go standard HTTP transport](catalog/go/net/http.md) | ✅ | ✅ | 🔶 | Go 1.27.5 offers hybrid key exchange on default HTTPS conne… |
| [@smithy/core](catalog/npm/%40smithy/core.md) | ❓ | ❓ | ❓ | Commands use the configured request handler. HTTP signing m… |
| [github.com/valyala/fasthttp](catalog/go/github.com/valyala/fasthttp.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [p256](catalog/crates/p256.md) | ❌ | ❌ | ❌ | RustCrypto’s p256 crate implements classical ECDH key agree… |
| [p384](catalog/crates/p384.md) | ❌ | ❌ | ❌ | The p384 crate uses the classical NIST P-384 curve for key … |
| [eclipse-temurin &#40;Docker image&#41;](catalog/docker-images/eclipse-temurin.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [php &#40;Docker image&#41;](catalog/docker-images/php.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [@hpke/common](catalog/npm/%40hpke/common.md) | ❓ | ❓ | ❓ | The hpke-js modules share this internal implementation. The… |
| [Minipass fetch transport](catalog/npm/minipass-fetch.md) | ❓ | ❓ | ❓ | Minipass fetch uses Node.js HTTP and HTTPS client APIs. |
| [pycryptodome](catalog/pypi/pycryptodome.md) | 🔶 | 🔶 | 🔶 | PyCryptodome 4.8.0 adds composite ML-DSA signatures and two… |
| [LangChain](catalog/pypi/langchain.md) | 🟠 | 🟠 | 🟠 | Hosted model calls use provider integrations. The transport… |
| [Docker SDK for Python](catalog/pypi/docker.md) | 🟠 | 🟠 | 🟠 | The client supports TLS for remote Docker Engine connection… |
| [ml-kem &#40;Rust crate&#41;](catalog/crates/ml-kem.md) | 🔶 | 🔶 | ➖ | Choose an ML-KEM parameter set in the RustCrypto API. The c… |
| [p521](catalog/crates/p521.md) | ❌ | ❌ | ❌ | The p521 crate uses the classical NIST P-521 curve for key … |
| [rsa &#40;Rust crate&#41;](catalog/crates/rsa.md) | ❌ | ❌ | ❌ | RustCrypto’s rsa crate implements RSA encryption and signat… |
| [npm make-fetch-happen](catalog/npm/make-fetch-happen.md) | ❓ | ❓ | ❓ | The make-fetch-happen library uses Minipass fetch for remot… |
| [.NET](catalog/runtime/dotnet.md) | 🟠 | 🟠 | 🔶 | Check both the OS TLS provider and the PQ API’s IsSupported… |
| [PHP OpenSSL streams](catalog/runtime/php.md) | ✅ | ✅ | 🔶 | Check the OpenSSL library reported by the PHP installation … |
| [Sentry SDK for Python](catalog/pypi/sentry-sdk.md) | 🟠 | 🟠 | 🟠 | The SDK can send events over HTTPS. Key exchange and certif… |
| [ed25519-dalek](catalog/crates/ed25519-dalek.md) | ❌ | ➖ | ❌ | The ed25519-dalek crate generates keys and signs and verifi… |
| [openssl &#40;Rust crate&#41;](catalog/crates/openssl.md) | ✅ | ✅ | 🔶 | Check which OpenSSL library the Rust application loads. Imp… |
| [github.com/nats-io/nats.go](catalog/go/github.com/nats-io/nats.go.md) | ❓ | ❓ | ❓ | NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth s… |
| [github.com/coreos/etcd](catalog/go/github.com/coreos/etcd.md) | ❓ | ❓ | ❓ | The legacy etcd module includes the server and its TLS tran… |
| [webencodings](catalog/pypi/webencodings.md) | ❓ | ❓ | ❓ | Encoding lookup is local. Regenerating the label table fetc… |
| [github.com/btcsuite/btcd/btcec/v2](catalog/go/github.com/btcsuite/btcd/btcec/v2.md) | ❌ | ❌ | ❌ | The Go btcec module uses the classical secp256k1 curve for … |
| [ml-dsa &#40;Rust crate&#41;](catalog/crates/ml-dsa.md) | 🔶 | ➖ | 🔶 | The Rust ml-dsa crate lets callers choose an ML-DSA paramet… |
| [github.com/cloudflare/circl](catalog/go/github.com/cloudflare/circl.md) | 🔶 | 🔶 | 🔶 | Select the desired KEM or signature scheme in CIRCL. Suppor… |
| [github.com/coreos/go-oidc/v3](catalog/go/github.com/coreos/go-oidc/v3.md) | ✅ | ✅ | 🔶 | v3.22.0 requires Go 1.25 and defaults to http.DefaultClient… |
| [AWS Common Runtime for Node.js](catalog/npm/aws-crt.md) | ❌ | ➖ | ❌ | The AWS Common Runtime Node bindings expose native ECDSA P-… |
| [ecdsa &#40;Python package&#41;](catalog/pypi/ecdsa.md) | ❌ | ❌ | ❌ | The Python ecdsa package uses classical elliptic curves for… |
| [Windows SMB 3.1.1 encryption](catalog/tool/windows-smb.md) | 🟠 | ➖ | ➖ | Windows SMB 3.1.1 supports AES-GCM encryption for network s… |
| [WireGuard](catalog/vpn/wireguard.md) | ❌ | ❌ | ➖ | WireGuard’s own key exchange &#40;Curve25519&#41; is not post-quant… |
| [github.com/ethereum/go-ethereum](catalog/go/github.com/ethereum/go-ethereum.md) | ❌ | ❌ | ❌ | Geth uses classical ECIES for peer encryption and ECDSA on … |
| [GitPython](catalog/pypi/gitpython.md) | 🟠 | 🟠 | 🟠 | Remote operations use the configured Git transport. Key exc… |
| [RapidFuzz](catalog/pypi/rapidfuzz.md) | ❓ | ❓ | ❓ | String comparison runs locally. Benchmark and Unicode data … |
| [Playwright for Python](catalog/pypi/playwright.md) | 🟠 | 🟠 | 🟠 | Page navigation uses the selected browser. Its key exchange… |
| [Chromium browser networking](catalog/tool/chromium.md) | ✅ | ✅ | 🔶 | Chromium offers hybrid X25519MLKEM768 key exchange by defau… |
| [Docutils](catalog/pypi/docutils.md) | 🟠 | 🟠 | 🟠 | Some directives can fetch remote content. Key exchange and … |
| [x-wing](catalog/crates/x-wing.md) | 🔶 | 🔶 | ➖ | Call the X-Wing API to use hybrid encapsulation. Applicatio… |
| [node &#40;Docker image&#41;](catalog/docker-images/node.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [github.com/rabbitmq/amqp091-go](catalog/go/github.com/rabbitmq/amqp091-go.md) | 🟠 | 🟠 | 🟠 | For amqps connections, the client uses Go TLS. The negotiat… |
| [@hpke/core](catalog/npm/%40hpke/core.md) | 🔶 | 🔶 | ➖ | Use a compatible HPKE extension to select a post-quantum KE… |
| [Node XML Crypto](catalog/npm/xml-crypto.md) | ❌ | ➖ | ❌ | XML Crypto implements XML digital signatures for Node.js. |
| [json-jwt](catalog/rubygems/json-jwt.md) | ❌ | ❌ | ❌ | The json-jwt gem supports RSA or symmetric algorithms for J… |
| [Rustls with ring](catalog/tool/rustls-ring.md) | ❌ | ❌ | ❌ | Rustls 0.23.48 deprecates its ring provider because it does… |
| [GNU Wget](catalog/tool/wget.md) | 🔶 | 🔶 | 🔶 | GNU Wget 1.25.0 can negotiate hybrid key exchange and verif… |
| [pypdfium2](catalog/pypi/pypdfium2.md) | 🟠 | 🟠 | 🟠 | Source setup can fetch PDFium over HTTPS. Key exchange and … |
| [github.com/go-git/go-git/v5](catalog/go/github.com/go-git/go-git/v5.md) | ❓ | ❓ | ❓ | The package clones and pushes repositories over HTTPS, SSH … |
| [Google API Python Client](catalog/pypi/google-api-python-client.md) | 🟠 | 🟠 | 🟠 | The client uses httplib2 for HTTP requests. Key exchange an… |
| [Deno](catalog/runtime/deno.md) | ✅ | ✅ | 🔶 | Deno 2.9.9’s built-in TLS client prefers X25519MLKEM768 by … |
| [Erlang/OTP &#40;TLS and SSH&#41;](catalog/runtime/erlang-otp.md) | ✅ | ✅ | 🔶 | OTP 29 prefers hybrid key exchange for TLS and SSH connecti… |
| [Rust](catalog/runtime/rust.md) | ❌ | ❌ | ➖ | Inspect Cargo.lock and enabled features to identify which T… |
| [Electron application runtime](catalog/tool/electron.md) | ✅ | ✅ | 🔶 | Electron 45.8.2 offers hybrid key exchange for net.fetch an… |
| [Windows HTTP Services &#40;WinHTTP&#41;](catalog/tool/winhttp.md) | ❓ | ❓ | ❓ | WinHTTP is a Windows HTTP client API that uses the system S… |
| [gunicorn](catalog/pypi/gunicorn.md) | ❓ | ❓ | ❓ | Gunicorn listens for HTTP requests and supports TLS through… |
| [hpke](catalog/crates/hpke.md) | 🔶 | 🔶 | ➖ | Rust applications can choose an HPKE suite with ML-KEM or X… |
| [slh-dsa &#40;Rust crate&#41;](catalog/crates/slh-dsa.md) | 🔶 | ➖ | 🔶 | Select the SLH-DSA parameter set when creating a signing ke… |
| [ssh-key](catalog/crates/ssh-key.md) | 🔶 | ➖ | 🔶 | Composite ML-DSA signatures are optional since 0.7.0. Versi… |
| [amazonlinux &#40;Docker image&#41;](catalog/docker-images/amazonlinux.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [AWS App Runner Corretto 11 both &#40;Docker image&#41;](catalog/docker-images/aws-app-runner-corretto11.md) | ❓ | ❓ | ❓ | AWS App Runner Corretto 11 both. AWS supplies the managed i… |
| [AWS App Runner Corretto 8 both &#40;Docker image&#41;](catalog/docker-images/aws-app-runner-corretto8.md) | ❓ | ❓ | ❓ | AWS App Runner Corretto 8 both. AWS supplies the managed im… |
| [AWS App Runner Node.js 22 build &#40;Docker image&#41;](catalog/docker-images/aws-app-runner-nodejs22-build.md) | ❓ | ❓ | ❓ | AWS App Runner Node.js 22 build. AWS supplies the managed i… |
| [AWS App Runner Node.js 22 runtime &#40;Docker image&#41;](catalog/docker-images/aws-app-runner-nodejs22-runtime.md) | ❓ | ❓ | ❓ | AWS App Runner Node.js 22 runtime. AWS supplies the managed… |
| [AWS App Runner Python 3.11 build &#40;Docker image&#41;](catalog/docker-images/aws-app-runner-python311-build.md) | ❓ | ❓ | ❓ | AWS App Runner Python 3.11 build. AWS supplies the managed … |
| [AWS App Runner Python 3.11 runtime &#40;Docker image&#41;](catalog/docker-images/aws-app-runner-python311-runtime.md) | ❓ | ❓ | ❓ | AWS App Runner Python 3.11 runtime. AWS supplies the manage… |
| [AWS CodeBuild amazonlinux-aarch64-standard 3.0 &#40;Docker image&#41;](catalog/docker-images/aws-codebuild-amazonlinux-aarch64-standard-3-0.md) | ❓ | ❓ | ❓ | AWS CodeBuild amazonlinux-aarch64-standard 3.0. Managed bui… |
| [AWS CodeBuild amazonlinux-aarch64-standard 4.0 &#40;Docker image&#41;](catalog/docker-images/aws-codebuild-amazonlinux-aarch64-standard-4-0.md) | ❓ | ❓ | ❓ | AWS CodeBuild amazonlinux-aarch64-standard 4.0. Managed bui… |
| [AWS CodeBuild amazonlinux-x86&#95;64-standard 5.0 &#40;Docker image&#41;](catalog/docker-images/aws-codebuild-amazonlinux-x86_64-standard-5-0.md) | ❓ | ❓ | ❓ | AWS CodeBuild amazonlinux-x86&#95;64-standard 5.0. Managed buil… |
| [AWS CodeBuild amazonlinux-x86&#95;64-standard 6.0 &#40;Docker image&#41;](catalog/docker-images/aws-codebuild-amazonlinux-x86_64-standard-6-0.md) | ❓ | ❓ | ❓ | AWS CodeBuild amazonlinux-x86&#95;64-standard 6.0. Managed buil… |
| [AWS CodeBuild standard 6.0 &#40;Docker image&#41;](catalog/docker-images/aws-codebuild-standard-6-0.md) | ❓ | ❓ | ❓ | AWS CodeBuild standard 6.0. Managed build image after choos… |
| [AWS CodeBuild standard 7.0 &#40;Docker image&#41;](catalog/docker-images/aws-codebuild-standard-7-0.md) | ❓ | ❓ | ❓ | AWS CodeBuild standard 7.0. Managed build image after choos… |
| [AWS CodeBuild standard 8.0 &#40;Docker image&#41;](catalog/docker-images/aws-codebuild-standard-8-0.md) | ❓ | ❓ | ❓ | AWS CodeBuild standard 8.0. Managed build image after choos… |
| [Azure App Service .NET Linux run &#40;Docker image&#41;](catalog/docker-images/azure-app-service-dotnet.md) | ❓ | ❓ | ❓ | Azure App Service .NET Linux run. App Service selects a man… |
| [Azure App Service Java Linux run &#40;Docker image&#41;](catalog/docker-images/azure-app-service-java.md) | ❓ | ❓ | ❓ | Azure App Service Java Linux run. App Service selects a man… |
| [Azure App Service Node.js Linux run &#40;Docker image&#41;](catalog/docker-images/azure-app-service-node.md) | ❓ | ❓ | ❓ | Azure App Service Node.js Linux run. App Service provides t… |
| [Azure App Service Oryx source build &#40;Docker image&#41;](catalog/docker-images/azure-app-service-oryx-build.md) | ❓ | ❓ | ❓ | Azure App Service Oryx source build. App Service source bui… |
| [Azure App Service PHP Linux run &#40;Docker image&#41;](catalog/docker-images/azure-app-service-php.md) | ❓ | ❓ | ❓ | Azure App Service PHP Linux run. App Service selects a mana… |
| [Azure App Service Python Linux run &#40;Docker image&#41;](catalog/docker-images/azure-app-service-python.md) | ❓ | ❓ | ❓ | Azure App Service Python Linux run. App Service provides th… |
| [Azure Container Apps GitHub Action Oryx&#43;&#43; bookworm build &#40;Docker image&#41;](catalog/docker-images/azure-container-apps-oryx-builder-bookworm.md) | ❓ | ❓ | ❓ | Azure Container Apps GitHub Action Oryx&#43;&#43; bookworm build. T… |
| [Azure Container Apps GitHub Action Oryx&#43;&#43; bullseye build &#40;Docker image&#41;](catalog/docker-images/azure-container-apps-oryx-builder-bullseye.md) | ❓ | ❓ | ❓ | Azure Container Apps GitHub Action Oryx&#43;&#43; bullseye build. T… |
| [Azure Container Apps GitHub Action Oryx CLI helper &#40;Docker image&#41;](catalog/docker-images/azure-container-apps-oryx-cli.md) | ❓ | ❓ | ❓ | Azure Container Apps GitHub Action Oryx CLI helper. The sou… |
| [centos &#40;Docker image&#41;](catalog/docker-images/centos.md) | ❓ | ❓ | ❓ | Docker Hub marks all CentOS official image tags as end of l… |
| [DigitalOcean App Platform buildpack build/run &#40;Docker image&#41;](catalog/docker-images/digitalocean-app-platform-ubuntu-22.md) | ❓ | ❓ | ❓ | DigitalOcean App Platform buildpack build/run. App Platform… |
| [Fly.io Bridgetown build/run &#40;Docker image&#41;](catalog/docker-images/fly-bridgetown.md) | ❓ | ❓ | ❓ | Fly.io Bridgetown build/run. Fly Launch generates these sta… |
| [Fly.io Bun framework build/run &#40;Docker image&#41;](catalog/docker-images/fly-bun.md) | ❓ | ❓ | ❓ | Fly.io Bun framework build/run. Fly Launch generates these … |
| [Fly.io Deno binary stage &#40;Docker image&#41;](catalog/docker-images/fly-deno-binary.md) | ❓ | ❓ | ❓ | Fly.io Deno binary stage. Fly Launch generates these stages… |
| [Fly.io Deno library stage &#40;Docker image&#41;](catalog/docker-images/fly-deno-distroless.md) | ❓ | ❓ | ❓ | Fly.io Deno library stage. Fly Launch generates these stage… |
| [Fly.io Deno run &#40;Docker image&#41;](catalog/docker-images/fly-deno-run.md) | ❓ | ❓ | ❓ | Fly.io Deno run. Fly Launch generates these stages when it … |
| [Fly.io Depot remote builder &#40;Docker image&#41;](catalog/docker-images/fly-depot-builder.md) | ❓ | ❓ | ❓ | Fly.io Depot remote builder. Fly&#39;s remote Dockerfile build … |
| [Fly.io Django build/run &#40;Docker image&#41;](catalog/docker-images/fly-django.md) | ❓ | ❓ | ❓ | Fly.io Django build/run. Fly Launch generates these stages … |
| [Fly.io .NET SDK build &#40;Docker image&#41;](catalog/docker-images/fly-dotnet-build.md) | ❓ | ❓ | ❓ | Fly.io .NET SDK build. Fly Launch generates these stages wh… |
| [Fly.io ASP.NET run &#40;Docker image&#41;](catalog/docker-images/fly-dotnet-run.md) | ❓ | ❓ | ❓ | Fly.io ASP.NET run. Fly Launch generates these stages when … |
| [Fly.io Flask build/run &#40;Docker image&#41;](catalog/docker-images/fly-flask.md) | ❓ | ❓ | ❓ | Fly.io Flask build/run. Fly Launch generates these stages w… |
| [Fly.io Go build &#40;Docker image&#41;](catalog/docker-images/fly-go-builder.md) | ❓ | ❓ | ❓ | Fly.io Go build. Fly Launch generates these stages when it … |
| [Fly.io Go run &#40;Docker image&#41;](catalog/docker-images/fly-go-run.md) | ❓ | ❓ | ❓ | Fly.io Go run. Fly Launch generates these stages when it de… |
| [Fly.io Laravel PHP run &#40;Docker image&#41;](catalog/docker-images/fly-laravel.md) | ❓ | ❓ | ❓ | Fly.io Laravel PHP run. Fly Launch generates these stages w… |
| [Fly.io Laravel frontend asset build &#40;Docker image&#41;](catalog/docker-images/fly-laravel-assets.md) | ❓ | ❓ | ❓ | Fly.io Laravel frontend asset build. Fly&#39;s Laravel generato… |
| [Fly.io Lucky Crystal build &#40;Docker image&#41;](catalog/docker-images/fly-lucky-crystal.md) | ❓ | ❓ | ❓ | Fly.io Lucky Crystal build. Fly Launch generates these stag… |
| [Fly.io Lucky assets build &#40;Docker image&#41;](catalog/docker-images/fly-lucky-node.md) | ❓ | ❓ | ❓ | Fly.io Lucky assets build. Fly Launch generates these stage… |
| [Fly.io Lucky run &#40;Docker image&#41;](catalog/docker-images/fly-lucky-run.md) | ❓ | ❓ | ❓ | Fly.io Lucky run. Fly Launch generates these stages when it… |
| [Fly.io Node.js framework build/run &#40;Docker image&#41;](catalog/docker-images/fly-node.md) | ❓ | ❓ | ❓ | Fly.io Node.js framework build/run. Fly Launch generates th… |
| [Fly.io Phoenix build &#40;Docker image&#41;](catalog/docker-images/fly-phoenix-build.md) | ❓ | ❓ | ❓ | Fly.io Phoenix build. Fly Launch generates these stages whe… |
| [Fly.io Phoenix run &#40;Docker image&#41;](catalog/docker-images/fly-phoenix-run.md) | ❓ | ❓ | ❓ | Fly.io Phoenix run. Fly Launch generates these stages when … |
| [Fly.io Python build &#40;Docker image&#41;](catalog/docker-images/fly-python-build.md) | ❓ | ❓ | ❓ | Fly.io Python build. Fly Launch generates these stages when… |
| [Fly.io Python run &#40;Docker image&#41;](catalog/docker-images/fly-python-run.md) | ❓ | ❓ | ❓ | Fly.io Python run. Fly Launch generates these stages when i… |
| [Fly.io Rails build/run &#40;Docker image&#41;](catalog/docker-images/fly-rails.md) | ❓ | ❓ | ❓ | Fly.io Rails build/run. Fly Launch generates these stages w… |
| [Fly.io RedwoodJS build/run &#40;Docker image&#41;](catalog/docker-images/fly-redwood.md) | ❓ | ❓ | ❓ | Fly.io RedwoodJS build/run. Fly Launch generates these stag… |
| [Fly.io Ruby build/run &#40;Docker image&#41;](catalog/docker-images/fly-ruby.md) | ❓ | ❓ | ❓ | Fly.io Ruby build/run. Fly Launch generates these stages wh… |
| [Fly.io Rust Cargo Chef build &#40;Docker image&#41;](catalog/docker-images/fly-rust-builder.md) | ❓ | ❓ | ❓ | Fly.io Rust Cargo Chef build. Fly Launch generates these st… |
| [Fly.io Rust run &#40;Docker image&#41;](catalog/docker-images/fly-rust-run.md) | ❓ | ❓ | ❓ | Fly.io Rust run. Fly Launch generates these stages when it … |
| [Fly.io Static site run &#40;Docker image&#41;](catalog/docker-images/fly-static.md) | ❓ | ❓ | ❓ | Fly.io Static site run. Fly Launch generates these stages w… |
| [Google Cloud Buildpacks google-24 build &#40;Docker image&#41;](catalog/docker-images/gcp-buildpacks-google-24-build.md) | ❓ | ❓ | ❓ | Google Cloud Buildpacks google-24 build. Cloud Run chooses … |
| [Google Cloud Buildpacks google-24 builder &#40;Docker image&#41;](catalog/docker-images/gcp-buildpacks-google-24-builder.md) | ❓ | ❓ | ❓ | Google Cloud Buildpacks google-24 builder. Cloud Run choose… |
| [Google Cloud Buildpacks google-24 run &#40;Docker image&#41;](catalog/docker-images/gcp-buildpacks-google-24-run.md) | ❓ | ❓ | ❓ | Google Cloud Buildpacks google-24 run. Cloud Run chooses th… |
| [Google Cloud Cloud Run functions dotnet10 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-dotnet10.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions dotnet10. Google&#39;s default… |
| [Google Cloud Cloud Run functions dotnet8 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-dotnet8.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions dotnet8. Google&#39;s default … |
| [Google Cloud Cloud Run functions go124 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-go124.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions go124. Google&#39;s default st… |
| [Google Cloud Cloud Run functions go125 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-go125.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions go125. Google&#39;s default st… |
| [Google Cloud Cloud Run functions go126 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-go126.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions go126. Google&#39;s default st… |
| [Google Cloud Cloud Run functions go127 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-go127.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions go127. Google&#39;s default st… |
| [Google Cloud Cloud Run functions java17 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-java17.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions java17. Google&#39;s default s… |
| [Google Cloud Cloud Run functions java21 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-java21.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions java21. Google&#39;s default s… |
| [Google Cloud Cloud Run functions java25 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-java25.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions java25. Google&#39;s default s… |
| [Google Cloud Cloud Run functions nodejs22 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-nodejs22.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions nodejs22. Google&#39;s default… |
| [Google Cloud Cloud Run functions nodejs24 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-nodejs24.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions nodejs24. Google&#39;s default… |
| [Google Cloud Cloud Run functions nodejs26 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-nodejs26.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions nodejs26. Google&#39;s default… |
| [Google Cloud Cloud Run functions php82 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-php82.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions php82. Google&#39;s default st… |
| [Google Cloud Cloud Run functions php83 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-php83.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions php83. Google&#39;s default st… |
| [Google Cloud Cloud Run functions php84 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-php84.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions php84. Google&#39;s default st… |
| [Google Cloud Cloud Run functions php85 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-php85.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions php85. Google&#39;s default st… |
| [Google Cloud Cloud Run functions python310 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-python310.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions python310. Google&#39;s defaul… |
| [Google Cloud Cloud Run functions python311 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-python311.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions python311. Google&#39;s defaul… |
| [Google Cloud Cloud Run functions python312 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-python312.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions python312. Google&#39;s defaul… |
| [Google Cloud Cloud Run functions python313 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-python313.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions python313. Google&#39;s defaul… |
| [Google Cloud Cloud Run functions python314 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-python314.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions python314. Google&#39;s defaul… |
| [Google Cloud Cloud Run functions python315 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-python315.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions python315. Google&#39;s defaul… |
| [Google Cloud Cloud Run functions ruby33 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-ruby33.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions ruby33. Google&#39;s default s… |
| [Google Cloud Cloud Run functions ruby34 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-ruby34.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions ruby34. Google&#39;s default s… |
| [Google Cloud Cloud Run functions ruby40 &#40;Docker image&#41;](catalog/docker-images/gcp-functions-ruby40.md) | ❓ | ❓ | ❓ | Google Cloud Cloud Run functions ruby40. Google&#39;s default s… |
| [GitHub Codespaces default dev container &#40;Docker image&#41;](catalog/docker-images/github-codespaces-universal.md) | ❓ | ❓ | ❓ | GitHub Codespaces default dev container. Codespaces selects… |
| [GitLab GitLab.com hosted Linux CI &#40;Docker image&#41;](catalog/docker-images/gitlab-ci-ruby-3-1.md) | 🟠 | 🟠 | ❓ | GitLab GitLab.com hosted Linux CI. GitLab.com hosted Linux … |
| [Heroku 24 run base &#40;Docker image&#41;](catalog/docker-images/heroku-24.md) | ❓ | ❓ | ❓ | Heroku 24 run base. New Cedar buildpack apps use heroku-24.… |
| [Heroku 24 build base &#40;Docker image&#41;](catalog/docker-images/heroku-24-build.md) | ❓ | ❓ | ❓ | Heroku 24 build base. Selected with the default Heroku-24 b… |
| [Heroku 24 CNB builder &#40;Docker image&#41;](catalog/docker-images/heroku-24-cnb-builder.md) | ❓ | ❓ | ❓ | Heroku 24 CNB builder. Selected with the default Heroku-24 … |
| [Netlify managed build &#40;Docker image&#41;](catalog/docker-images/netlify-build-noble.md) | ❓ | ❓ | ❓ | Netlify managed build. Netlify documents Noble as the curre… |
| [python &#40;Docker image&#41;](catalog/docker-images/python.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [Railway Railpack builder &#40;Docker image&#41;](catalog/docker-images/railway-railpack-builder.md) | ❓ | ❓ | ❓ | Railway Railpack builder. Railpack auto-detects source proj… |
| [Railway Railpack runtime &#40;Docker image&#41;](catalog/docker-images/railway-railpack-runtime.md) | ❓ | ❓ | ❓ | Railway Railpack runtime. Railpack auto-detects source proj… |
| [Render native runtimes &#40;Docker image&#41;](catalog/docker-images/render-native.md) | ❓ | ❓ | ❓ | Render native runtimes. Render chooses a native environment… |
| [Vercel managed build &#40;Docker image&#41;](catalog/docker-images/vercel-build.md) | ❓ | ❓ | ❓ | Vercel managed build. Vercel selects its managed build imag… |
| [JWX](catalog/go/github.com/lestrrat-go/jwx.md) | 🔶 | 🔶 | 🔶 | Choose a compatible JWE extension for post-quantum encrypti… |
| [github.com/ProtonMail/go-crypto](catalog/go/github.com/ProtonMail/go-crypto.md) | 🔶 | 🔶 | 🔶 | Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DS… |
| [github.com/refraction-networking/utls](catalog/go/github.com/refraction-networking/utls.md) | 🔶 | 🔶 | ❌ | uTLS v1.8.2 can offer hybrid ML-KEM through profiles such a… |
| [@hpke/dhkem-x25519](catalog/npm/%40hpke/dhkem-x25519.md) | ❌ | ❌ | ➖ | This extension selects classical X25519. Other HPKE cipher … |
| [@noble/curves](catalog/npm/%40noble/curves.md) | ❌ | ❌ | ❌ | Uses classical elliptic curves for key agreement and signat… |
| [@peculiar/x509](catalog/npm/%40peculiar/x509.md) | 🔶 | ➖ | 🔶 | Version 2.1.0 adds ML-DSA and SLH-DSA certificate handlers … |
| [Smithy Node HTTP handler](catalog/npm/%40smithy/node-http-handler.md) | ❓ | ❓ | ❓ | The Smithy Node HTTP handler uses the Node HTTPS request AP… |
| [jws](catalog/npm/jws.md) | ❌ | ➖ | ❌ | The jws package supports classical and symmetric JSON Web S… |
| [tweetnacl](catalog/npm/tweetnacl.md) | ❌ | ❌ | ❌ | TweetNaCl.js uses X25519 for public-key box encryption and … |
| [fido2](catalog/pypi/fido2.md) | ❌ | ❌ | ✅ | The fido2 2.3.0 server offers ML-DSA credentials by default… |
| [python-jose](catalog/pypi/python-jose.md) | ❌ | ❌ | ❌ | The python-jose algorithm lists include RSA-OAEP for JWE ke… |
| [ed25519 &#40;Ruby gem&#41;](catalog/rubygems/ed25519.md) | ❌ | ➖ | ❌ | The Ruby ed25519 gem implements classical Ed25519 signature… |
| [EventMachine HTTP request client](catalog/rubygems/em-http-request.md) | ❓ | ❓ | ❓ | The em-http-request gem uses EventMachine to start TLS for … |
| [gpgme](catalog/rubygems/gpgme.md) | 🔶 | 🔶 | 🔶 | GPGME can use ML-KEM for OpenPGP encryption with GnuPG 2.5.… |
| [Ruby IO Endpoint](catalog/rubygems/io-endpoint.md) | ❓ | ❓ | ❓ | The io-endpoint Ruby gem uses Ruby OpenSSL for its SSL endp… |
| [rbsecp256k1](catalog/rubygems/rbsecp256k1.md) | ❌ | ❌ | ❌ | The rbsecp256k1 gem supports classical ECDSA and BIP340 Sch… |
| [ruby-saml](catalog/rubygems/ruby-saml.md) | ❓ | ❓ | ❌ | The ruby-saml toolkit supports RSA with SHA-256 for XML sig… |
| [Bun](catalog/runtime/bun.md) | ✅ | ✅ | 🔶 | Bun 1.5.0 fetch offers hybrid key exchange by default. For … |
| [Google Chrome](catalog/tool/chrome.md) | ✅ | ✅ | 🔶 | Chrome offers hybrid X25519MLKEM768 key exchange by default… |
| [Microsoft Edge](catalog/tool/edge.md) | ✅ | ✅ | ❓ | Microsoft Edge offers hybrid ML-KEM &#40;X25519MLKEM768&#41; key ex… |
| [GnuTLS](catalog/tool/gnutls.md) | 🔶 | 🔶 | 🔶 | Check the distribution build and effective priority string. |
| [libsignal](catalog/tool/libsignal.md) | ✅ | ✅ | ❌ | libsignal sets up Signal Protocol sessions with PQXDH and r… |
| [NSS](catalog/tool/nss.md) | ✅ | ✅ | 🔶 | NSS added hybrid key exchange support in 3.105 and put it f… |
| [OpenSSL 3.0 TLS](catalog/tool/openssl-3-0.md) | ❌ | ❌ | ❌ | OpenSSL 3.0 offers X25519, P-256, X448, P-521, P-384 and fi… |
| [Tokio Rustls with ring](catalog/tool/tokio-rustls-ring.md) | ❓ | ❓ | ❓ | The Tokio Rustls ring feature enables the ring provider in … |
| [github.com/streadway/amqp](catalog/go/github.com/streadway/amqp.md) | ❓ | ❓ | ❓ | AMQP 0.9.1 client; AMQPS TLS via crypto/tls. |
| [Fedora Linux](catalog/os/fedora.md) | ✅ | ✅ | 🔶 | The stable package index pairs OpenSSL 4.0.3-1.fc45 with Op… |
| [Microsoft Edge WebView2 Runtime](catalog/tool/edge-webview2.md) | ❓ | ❓ | ❓ | The WebView2 Runtime embeds the Microsoft Edge web platform… |

<!-- END GENERATED: infrastructure -->

## Top 200 packages

The full registry pages in the [sitemap](#sitemap) include package scope and dependency evidence.

<!-- BEGIN GENERATED: packages -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [golang.org/x/crypto](catalog/go/golang.org/x/crypto.md) | ✅ | ✅ | 🔶 | Go 1.27 or later can use an ML-DSA SSH signer. Provision a … |
| [cryptography](catalog/pypi/cryptography.md) | 🔶 | 🔶 | 🔶 | Use the ML-KEM and ML-DSA APIs in a compatible cryptography… |
| [requests](catalog/pypi/requests.md) | ❓ | ❓ | ❓ | Requests 2.34.2 uses urllib3 for its standard connection po… |
| [golang.org/x/oauth2](catalog/go/golang.org/x/oauth2.md) | ✅ | ✅ | ❌ | v0.38.0 requires Go 1.26. By default, HTTPS token requests … |
| [socket2](catalog/crates/socket2.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [pyjwt](catalog/pypi/pyjwt.md) | ❌ | ➖ | ❌ | PyJWT 2.15.1&#39;s documented JWT algorithms use classical publ… |
| [golang.org/x/mod](catalog/go/golang.org/x/mod.md) | 🔶 | ➖ | 🔶 | The sumdb/note package supports ML-DSA-44 checkpoint cosign… |
| [aws-sigv4](catalog/rubygems/aws-sigv4.md) | ❌ | ➖ | ❌ | The aws-sigv4 gem signs AWS requests with HMAC-SHA-256 by d… |
| [typing-extensions](catalog/pypi/typing-extensions.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/sys](catalog/go/golang.org/x/sys.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rand](catalog/crates/rand.md) | ➖ | ➖ | ➖ | The crate provides local random number generation and sampl… |
| [libc](catalog/crates/libc.md) | ➖ | ➖ | ➖ | The crate supplies raw declarations and bindings for platfo… |
| [getrandom](catalog/crates/getrandom.md) | ➖ | ➖ | ➖ | The crate obtains random bytes from a system source for use… |
| [syn](catalog/crates/syn.md) | 🟠 | ➖ | ➖ | Syn 3.0.12 parses Rust source locally. Its nightly reposito… |
| [packaging](catalog/pypi/packaging.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rustls](catalog/crates/rustls.md) | ✅ | ✅ | 🔶 | Select compatible credentials to authenticate with ML-DSA. … |
| [serde](catalog/crates/serde.md) | ➖ | ➖ | ➖ | The crate defines serialization and deserialization traits. |
| [rand&#95;core](catalog/crates/rand_core.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [proc-macro2](catalog/crates/proc-macro2.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [quote](catalog/crates/quote.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [idna &#40;Python package&#41;](catalog/pypi/idna.md) | ➖ | ➖ | ➖ | The package converts internationalized domain names as text. |
| [golang.org/x/text](catalog/go/golang.org/x/text.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/stretchr/testify](catalog/go/github.com/stretchr/testify.md) | ➖ | ➖ | ➖ | The package supplies test assertions and mocks. |
| [certifi](catalog/pypi/certifi.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [golang.org/x/net](catalog/go/golang.org/x/net.md) | ❓ | ❓ | ❓ | The x/net HTTP/2 transport uses Go’s tls.Dial unless the ap… |
| [pyyaml](catalog/pypi/pyyaml.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [mini&#95;portile2](catalog/rubygems/mini_portile2.md) | ❓ | ❓ | ❓ | During a build, MiniPortile downloads configured source arc… |
| [memchr](catalog/crates/memchr.md) | ➖ | ➖ | ➖ | The crate searches caller-supplied byte slices. |
| [indexmap](catalog/crates/indexmap.md) | ➖ | ➖ | ➖ | The crate implements insertion-ordered maps and sets in mem… |
| [serde&#95;derive](catalog/crates/serde_derive.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [serde&#95;json](catalog/crates/serde_json.md) | ➖ | ➖ | ➖ | The crate converts caller-supplied data between Rust values… |
| [urllib3](catalog/pypi/urllib3.md) | ❓ | ❓ | ❓ | urllib3 can create a Python SSL context for HTTPS. The link… |
| [github.com/google/go-cmp](catalog/go/github.com/google/go-cmp.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [cfg-if](catalog/crates/cfg-if.md) | ➖ | ➖ | ➖ | The crate expands conditional compilation macros. |
| [pluggy](catalog/pypi/pluggy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [charset-normalizer](catalog/pypi/charset-normalizer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pytest](catalog/pypi/pytest.md) | 🟠 | ➖ | ➖ | Pytest’s development task for updating the plugin list quer… |
| [pygments](catalog/pypi/pygments.md) | ➖ | ➖ | ➖ | The package lexes and highlights text supplied by the calle… |
| [hyper](catalog/crates/hyper.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [virtualenv](catalog/pypi/virtualenv.md) | ❓ | ❓ | ❓ | The tool can download updated seed wheels from PyPI. |
| [setuptools](catalog/pypi/setuptools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [numpy](catalog/pypi/numpy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [itoa](catalog/crates/itoa.md) | ➖ | ➖ | ➖ | The crate formats integers as text. |
| [nix](catalog/crates/nix.md) | ❓ | ❓ | ❓ | The crate exposes POSIX socket operations, including connec… |
| [windows-sys](catalog/crates/windows-sys.md) | ➖ | ➖ | ➖ | The crate exposes generated Windows API declarations that a… |
| [golang.org/x/tools](catalog/go/golang.org/x/tools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [attrs](catalog/pypi/attrs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [hashbrown](catalog/crates/hashbrown.md) | ➖ | ➖ | ➖ | The crate implements an in-memory hash table. |
| [iniconfig](catalog/pypi/iniconfig.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [jwt](catalog/rubygems/jwt.md) | 🔶 | ➖ | 🔶 | JWT 3.5.0 adds optional ML-DSA signing and verification wit… |
| [log](catalog/crates/log.md) | ➖ | ➖ | ➖ | The crate defines a logging facade and sends records to the… |
| [github.com/golang/protobuf](catalog/go/github.com/golang/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/sync](catalog/go/golang.org/x/sync.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [itertools](catalog/crates/itertools.md) | ➖ | ➖ | ➖ | The crate extends Rust iterators and works on caller-suppli… |
| [cffi](catalog/pypi/cffi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google.golang.org/protobuf](catalog/go/google.golang.org/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [json](catalog/rubygems/json.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | h2 0.4.21 starts its HTTP/2 handshake on a connection that … |
| [unicode-ident](catalog/crates/unicode-ident.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [execnet](catalog/pypi/execnet.md) | ❓ | ❓ | ❓ | Creates gateways to remote Python interpreters over sockets… |
| [google-auth](catalog/pypi/google-auth.md) | ❌ | ➖ | ❌ | Google Auth signs service-account JWTs with classical algor… |
| [github.com/google/uuid](catalog/go/github.com/google/uuid.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [bitflags](catalog/crates/bitflags.md) | ➖ | ➖ | ➖ | The crate expands macros that define bit flag types. |
| [regex &#40;Rust crate&#41;](catalog/crates/regex.md) | ➖ | ➖ | ➖ | The crate compiles regular expressions and searches caller-… |
| [thiserror](catalog/crates/thiserror.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [distlib](catalog/pypi/distlib.md) | 🟠 | 🟠 | ❓ | The package queries package indexes and can upload distribu… |
| [github.com/davecgh/go-spew](catalog/go/github.com/davecgh/go-spew.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [base64 &#40;Rust crate&#41;](catalog/crates/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [dnspython](catalog/pypi/dnspython.md) | 🔶 | 🔶 | 🔶 | dnspython can use hybrid key exchange for DNS over TLS with… |
| [click](catalog/pypi/click.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [concurrent-ruby](catalog/rubygems/concurrent-ruby.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/term](catalog/go/golang.org/x/term.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [i18n](catalog/rubygems/i18n.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rustls-webpki](catalog/crates/rustls-webpki.md) | 🔶 | ➖ | 🔶 | Enable the aws-lc-rs feature for ML-DSA certificate signatu… |
| [once&#95;cell](catalog/crates/once_cell.md) | ➖ | ➖ | ➖ | The crate provides cells that initialize their stored value… |
| [pip](catalog/pypi/pip.md) | ❓ | ❓ | ❓ | pip uses its bundled Requests library for downloads. For HT… |
| [filelock](catalog/pypi/filelock.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [activesupport](catalog/rubygems/activesupport.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/cespare/xxhash/v2](catalog/go/github.com/cespare/xxhash/v2.md) | ➖ | ➖ | ➖ | The package computes noncryptographic xxHash digests locall… |
| [pycparser](catalog/pypi/pycparser.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [cc](catalog/crates/cc.md) | ➖ | ➖ | ➖ | The crate launches a C compiler as a local Cargo build step. |
| [bytes](catalog/crates/bytes.md) | ➖ | ➖ | ➖ | The crate provides byte buffers and interfaces for manipula… |
| [rack](catalog/rubygems/rack.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [tzinfo](catalog/rubygems/tzinfo.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [regex-syntax](catalog/crates/regex-syntax.md) | ➖ | ➖ | ➖ | The crate parses regular expressions and represents their s… |
| [minitest](catalog/rubygems/minitest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [google.golang.org/grpc](catalog/go/google.golang.org/grpc.md) | 🔶 | 🔶 | ❓ | A gRPC application can select Go TLS credentials. Go 1.24 i… |
| [python-dateutil](catalog/pypi/python-dateutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [regex-automata](catalog/crates/regex-automata.md) | ➖ | ➖ | ➖ | The crate builds automata for matching regular expressions … |
| [ryu](catalog/crates/ryu.md) | ➖ | ➖ | ➖ | The crate formats floating-point numbers as text. |
| [github.com/go-sql-driver/mysql](catalog/go/github.com/go-sql-driver/mysql.md) | ❌ | ❌ | ❓ | The driver uses RSA-OAEP for RSA password wrapping. Go hand… |
| [github.com/go-logr/logr](catalog/go/github.com/go-logr/logr.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [anyhow](catalog/crates/anyhow.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rustix](catalog/crates/rustix.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [ring](catalog/crates/ring.md) | ❌ | ❌ | ❌ | The ring crate supports X25519 and ECDH on P-256 or P-384 f… |
| [tzdata](catalog/pypi/tzdata.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [anyio](catalog/pypi/anyio.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [nokogiri](catalog/rubygems/nokogiri.md) | ❓ | ❓ | ❓ | A Nokogiri source build can fetch libxml2 and libxslt throu… |
| [ruff](catalog/pypi/ruff.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [platformdirs](catalog/pypi/platformdirs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [smallvec](catalog/crates/smallvec.md) | ➖ | ➖ | ➖ | The crate stores vector elements inline until the collectio… |
| [pin-project-lite](catalog/crates/pin-project-lite.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [markupsafe](catalog/pypi/markupsafe.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pathspec](catalog/pypi/pathspec.md) | ➖ | ➖ | ➖ | The package matches paths against caller-supplied patterns. |
| [aho-corasick](catalog/crates/aho-corasick.md) | ➖ | ➖ | ➖ | The crate performs local multi-pattern substring searches o… |
| [parking&#95;lot&#95;core](catalog/crates/parking_lot_core.md) | ➖ | ➖ | ➖ | The crate implements the primitives used to build synchroni… |
| [rustversion](catalog/crates/rustversion.md) | ➖ | ➖ | ➖ | Compile-time macro for conditional compilation by rustc ver… |
| [autocfg](catalog/crates/autocfg.md) | ➖ | ➖ | ➖ | This tool helps compile or package software during a build. |
| [github.com/spf13/pflag](catalog/go/github.com/spf13/pflag.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [jinja2](catalog/pypi/jinja2.md) | ➖ | ➖ | ➖ | The package renders templates against caller-supplied data. |
| [tokio](catalog/crates/tokio.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [faraday](catalog/rubygems/faraday.md) | ❓ | ❓ | ❓ | Faraday 2.17.0 defaults to the net&#95;http adapter. The select… |
| [reqwest](catalog/crates/reqwest.md) | 🟠 | 🟠 | ❓ | Reqwest 0.13.5 defaults to Rustls on native targets. An ins… |
| [fastrand](catalog/crates/fastrand.md) | ➖ | ➖ | ➖ | The crate produces pseudorandom values for local callers. |
| [digest](catalog/crates/digest.md) | ➖ | ➖ | ➖ | The crate defines traits and wrappers for hash and message … |
| [werkzeug](catalog/pypi/werkzeug.md) | ❓ | ❓ | ❓ | The development server listens for HTTP requests and suppor… |
| [block-buffer](catalog/crates/block-buffer.md) | ➖ | ➖ | ➖ | The crate buffers caller-supplied blocks for use by other a… |
| [zerocopy](catalog/crates/zerocopy.md) | ➖ | ➖ | ➖ | The crate converts between structured values and their byte… |
| [thiserror-impl](catalog/crates/thiserror-impl.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [h11](catalog/pypi/h11.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [parking&#95;lot](catalog/crates/parking_lot.md) | ➖ | ➖ | ➖ | The crate provides in-process synchronization primitives. |
| [golang.org/x/time](catalog/go/golang.org/x/time.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [psutil](catalog/pypi/psutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google-api-core](catalog/pypi/google-api-core.md) | 🟠 | 🟠 | ❓ | The documented interface implements a network client, netwo… |
| [rake](catalog/rubygems/rake.md) | ➖ | ➖ | ➖ | This tool helps compile or package software during a build. |
| [futures-core](catalog/crates/futures-core.md) | ➖ | ➖ | ➖ | The crate defines core future and stream interfaces. |
| [coverage](catalog/pypi/coverage.md) | ➖ | ➖ | ➖ | Code coverage measurement and reporting; local test tooling. |
| [drb](catalog/rubygems/drb.md) | 🔶 | 🔶 | 🔶 | With drb/ssl enabled, two OpenSSL 3.5 or later peers use hy… |
| [github.com/stretchr/objx](catalog/go/github.com/stretchr/objx.md) | ➖ | ➖ | ➖ | The package accesses and transforms nested maps and JSON da… |
| [num-traits](catalog/crates/num-traits.md) | ➖ | ➖ | ➖ | The crate defines numeric conversion and arithmetic traits. |
| [cpufeatures](catalog/crates/cpufeatures.md) | ➖ | ➖ | ➖ | The crate queries CPU instruction-set features on the host. |
| [protobuf](catalog/pypi/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [futures-util](catalog/crates/futures-util.md) | ➖ | ➖ | ➖ | The crate provides adapters and combinators for futures and… |
| [mio](catalog/crates/mio.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [pydantic](catalog/pypi/pydantic.md) | ➖ | ➖ | ➖ | The package validates and parses Python data using type ann… |
| [equivalent](catalog/crates/equivalent.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [serde&#95;core](catalog/crates/serde_core.md) | ➖ | ➖ | ➖ | Serde serialization traits only; pure computation. |
| [github.com/json-iterator/go](catalog/go/github.com/json-iterator/go.md) | ➖ | ➖ | ➖ | The package encodes and decodes caller-supplied JSON. |
| [pydantic-core](catalog/pypi/pydantic-core.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [http &#40;Rust crate&#41;](catalog/crates/http.md) | ➖ | ➖ | ➖ | The crate defines HTTP request and response types for calle… |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [python-dotenv](catalog/pypi/python-dotenv.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [typing-inspection](catalog/pypi/typing-inspection.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/pmezard/go-difflib](catalog/go/github.com/pmezard/go-difflib.md) | ➖ | ➖ | ➖ | The package computes and formats local sequence diffs. |
| [github.com/klauspost/compress](catalog/go/github.com/klauspost/compress.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [lxml](catalog/pypi/lxml.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/mattn/go-isatty](catalog/go/github.com/mattn/go-isatty.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [connection&#95;pool](catalog/rubygems/connection_pool.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [tslib](catalog/npm/tslib.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [pillow](catalog/pypi/pillow.md) | ➖ | ➖ | ➖ | The package decodes and transforms images from files and ca… |
| [opentelemetry-api](catalog/pypi/opentelemetry-api.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [annotated-types](catalog/pypi/annotated-types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [importlib-metadata](catalog/pypi/importlib-metadata.md) | ➖ | ➖ | ➖ | The package reads metadata from installed Python distributi… |
| [github.com/fsnotify/fsnotify](catalog/go/github.com/fsnotify/fsnotify.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [base64 &#40;Ruby gem&#41;](catalog/rubygems/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [aiohttp](catalog/pypi/aiohttp.md) | ❓ | ❓ | ❓ | The aiohttp client accepts a Python SSL context for HTTPS. … |
| [racc](catalog/rubygems/racc.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/modern-go/reflect2](catalog/go/github.com/modern-go/reflect2.md) | ➖ | ➖ | ➖ | The package provides in-process reflection helpers. |
| [public&#95;suffix](catalog/rubygems/public_suffix.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [httpx &#40;Python package&#41;](catalog/pypi/httpx.md) | ❓ | ❓ | ❓ | HTTPX 0.29.0 uses Python’s SSL context by default. Hybrid e… |
| [github.com/spf13/cobra](catalog/go/github.com/spf13/cobra.md) | ➖ | ➖ | ➖ | The package parses arguments and defines command trees for … |
| [nodeenv](catalog/pypi/nodeenv.md) | ❓ | ❓ | ❓ | Nodeenv downloads Node.js over HTTPS with urllib. The --wit… |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [addressable](catalog/rubygems/addressable.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [wheel](catalog/pypi/wheel.md) | ➖ | ➖ | ➖ | Build-time command line tool for manipulating wheel archive… |
| [yarl](catalog/pypi/yarl.md) | ➖ | ➖ | ➖ | The package parses and manipulates URL values. |
| [rich](catalog/pypi/rich.md) | ➖ | ➖ | ➖ | The package formats text and structured values for terminal… |
| [colorama](catalog/pypi/colorama.md) | ➖ | ➖ | ➖ | Cross-platform ANSI terminal colour output. |
| [ms](catalog/npm/ms.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [builder](catalog/rubygems/builder.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/mattn/go-colorable](catalog/go/github.com/mattn/go-colorable.md) | ➖ | ➖ | ➖ | Coloured console writer for Windows. |
| [debug](catalog/npm/debug.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [httpcore](catalog/pypi/httpcore.md) | ❓ | ❓ | ❓ | HTTPCore 1.0.9 delegates HTTPS to Python’s SSL context. The… |
| [aws-eventstream](catalog/rubygems/aws-eventstream.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [faraday-net&#95;http](catalog/rubygems/faraday-net_http.md) | ❓ | ❓ | ❓ | The faraday-net&#95;http adapter enables SSL on Net::HTTP for H… |
| [aws-sdk-core](catalog/rubygems/aws-sdk-core.md) | ❓ | ❓ | ❓ | The AWS SDK for Ruby uses Net::HTTP for API requests. The R… |
| [github.com/pkg/errors](catalog/go/github.com/pkg/errors.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rack-test](catalog/rubygems/rack-test.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [signet](catalog/rubygems/signet.md) | ❓ | ❓ | ❌ | Signet selects HS256 or RS256 for JWT assertions. HTTPS dep… |
| [github.com/sirupsen/logrus](catalog/go/github.com/sirupsen/logrus.md) | ➖ | ➖ | ➖ | Logrus formats logs and passes them to a caller-selected wr… |
| [google.golang.org/genproto](catalog/go/google.golang.org/genproto.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [actionpack](catalog/rubygems/actionpack.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [brace-expansion](catalog/npm/brace-expansion.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [minimatch](catalog/npm/minimatch.md) | ➖ | ➖ | ➖ | The package matches strings against glob patterns. |
| [ansi-regex](catalog/npm/ansi-regex.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [balanced-match](catalog/npm/balanced-match.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [ansi-styles](catalog/npm/ansi-styles.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [picomatch](catalog/npm/picomatch.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [strip-ansi](catalog/npm/strip-ansi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [string-width](catalog/npm/string-width.md) | ➖ | ➖ | ➖ | The package calculates the terminal display width of a stri… |
| [semver &#40;npm&#41;](catalog/npm/semver.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [iconv-lite](catalog/npm/iconv-lite.md) | ➖ | ➖ | ➖ | The package converts between character encodings. |
| [@babel/types](catalog/npm/%40babel/types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [undici-types](catalog/npm/undici-types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [safe-buffer](catalog/npm/safe-buffer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [@types/node](catalog/npm/%40types/node.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [@babel/helper-validator-identifier](catalog/npm/%40babel/helper-validator-identifier.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [wrap-ansi](catalog/npm/wrap-ansi.md) | ➖ | ➖ | ➖ | The package wraps terminal text while preserving ANSI seque… |
| [@babel/parser](catalog/npm/%40babel/parser.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |

<!-- END GENERATED: packages -->

## Q&A

**What does post-quantum mean?** These algorithms resist attacks from both conventional and quantum computers under current knowledge. A software product can use different algorithms for encryption, key exchange, and signatures.

**Why is key exchange often ready first?** An attacker can save encrypted traffic now and try to decrypt it later. Changing the key exchange protects future connections whose peers support the new groups. Certificates, release signing, and other signatures have their own upgrade paths.

**What does hybrid mean?** A hybrid exchange combines a conventional component and a post-quantum component. For example, `X25519MLKEM768` combines X25519 and ML-KEM-768 in one TLS group.

**What does “no quantum-vulnerable dependencies found yet” mean?** It describes the dependency evidence reviewed for that entry. Check the scope and version before relying on it.

**What does a probe tell me?** A TLS probe offers a group and reads the server’s response for a specific endpoint and time. The result depends on the offered groups and network path. Endpoint observations cover the endpoint and handshake tested.

## How to contribute

Catalog entries live under [catalog/](catalog/). For a correction, propose an entry change with a public source, a short quote, and the version or configuration it covers. Agents can submit one updater change per JSONL line with `method: "agent"`, the catalog key, and an evidence URL. The [contribution guide](CONTRIBUTING.md) explains reviewer checks and application. Use the [private reporting process](SECURITY.md) for security vulnerabilities.

## CLI

The [CLI reference](packages/cli/README.md) covers dependency scans, catalog lookup and opt-in probes. Run CLI commands from this checkout with Bun.

<a id="catalog"></a>

## Sitemap

<!-- BEGIN GENERATED: sitemap -->

- [Algorithms and standards](docs/catalog/standard.md) · 24
- [Android apps](docs/catalog/android-apps.md) · 70
- [Cloud](docs/catalog/cloud.md) · 101
- [Cryptocurrency](docs/catalog/crypto.md) · 90
- [Desktop apps](docs/catalog/desktop-apps.md) · 98
- [Docker Official Images](docs/catalog/docker-images.md) · 195
- [Go](docs/catalog/go.md) · 316
- [iPhone and iPad apps](docs/catalog/ios-apps.md) · 109
- [Messaging](docs/catalog/messaging.md) · 7
- [npm](docs/catalog/npm.md) · 269
- [Operating systems](docs/catalog/os.md) · 16
- [Protocols](docs/catalog/protocol.md) · 1
- [Python &#40;PyPI&#41;](docs/catalog/pypi.md) · 288
- [RubyGems](docs/catalog/rubygems.md) · 243
- [Runtimes](docs/catalog/runtime.md) · 11
- [Rust &#40;crates.io&#41;](docs/catalog/crates.md) · 263
- [Servers](docs/catalog/server.md) · 16
- [Tools and libraries](docs/catalog/tool.md) · 64
- [VPNs](docs/catalog/vpn.md) · 12
- [Websites](docs/catalog/web.md) · 1

<!-- END GENERATED: sitemap -->

### Licences

Catalog entries, the changelog, and generated catalog lists are [CC BY 4.0](LICENSE-DATA). Use the attribution “Does It Quantum, <https://doesitquantum.com>” when reusing the data. Where an entry has `list_credits`, retain the publisher credit, notice, dated source and licence links, and transformation note. The code is [Apache-2.0](LICENSE).
