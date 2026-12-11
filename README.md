# Does It Quantum

Find out which software, packages, operating systems, and cloud services use post-quantum cryptography. The catalog tracks key exchange and signatures separately and links to the evidence for both. [Browse the site](https://doesitquantum.com).

[Read the status](#how-to-read-a-status) · [Recent changes](#recent-changes) · [Algorithms](#algorithms-and-math) · [Apps](#most-popular-apps) · [Infrastructure](#critical-infrastructure) · [Packages](#top-200-packages) · [Q&A](#qa) · [Contribute](#how-to-contribute) · [CLI](#cli) · [Sitemap](#sitemap)

## How to read a status

- ✅ **Post-quantum by default** means the cited configuration negotiates or uses post-quantum cryptography without extra setup. Negotiation still requires a compatible peer.
- 🔶 **Available with setup** means a flag, setting, preview, deployment policy, API call, or client upgrade is required.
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
| 2026-12-11 | [Microsoft Teams for Android](catalog/android-apps/com.microsoft.teams.md) | Key exchange | ❌ → ❓ | Restored the previous assessment. Microsoft publishes SlimCore releases alongside Teams for Android… |
| 2026-12-11 | [Google Gemini for Android](catalog/android-apps/com.google.android.apps.bard.md) | Key exchange | ❌ → ❓ | Restored the previous assessment. Google reports production post-quantum protection for traffic to … |
| 2026-12-11 | [Google Authenticator for Android](catalog/android-apps/com.google.android.apps.authenticator2.md) | Key exchange | ❌ → ❓ | Restored the previous assessment. Google reports production post-quantum protection for traffic to … |
| 2026-12-11 | [Muse from Meta for Android](catalog/android-apps/com.facebook.aura.md) | Key exchange | ❌ → ❓ | Restored the previous assessment. Meta documents use of its own Fizz and Proxygen network stack in … |
| 2026-12-11 | [مبادرة وطن](catalog/android-apps/iq.gov.ur.mubadarat.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [Trump Accounts for Android](catalog/android-apps/gov.trumpaccounts.goldeneagle.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [Spark Driver for Android](catalog/android-apps/com.walmart.sparkdriver.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [VIZIO](catalog/android-apps/com.vizio.vue.launcher.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [Venmo for Android](catalog/android-apps/com.venmo.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [TradingView for Android](catalog/android-apps/com.tradingview.tradingviewapp.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [T-Life for Android](catalog/android-apps/com.tmobile.tuesdays.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [Cash App for Android](catalog/android-apps/com.squareup.cash.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [Shop for Android](catalog/android-apps/com.shopify.arrive.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [Roku App &#40;Official&#41;](catalog/android-apps/com.roku.web.trc.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |
| 2026-12-11 | [Roku Remote &#40;Official&#41;](catalog/android-apps/com.roku.remote.md) | Key exchange | ❓ → ❌ | Inferred from Android Conscrypt. AOSP android-17.0.0&#95;r2 initializes TLS with X25519, P-256 and P-38… |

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
| [Trump Accounts for iOS](catalog/ios-apps/gov.trumpaccounts.release.goldeneagle.md) | ❓ | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [مبادرة وطن](catalog/android-apps/iq.gov.ur.mubadarat.md) | ❌ | ❌ | ❓ | Inferred from Android Conscrypt |
| [Windows Scan](catalog/desktop-apps/windows-scan.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Claude for iOS](catalog/ios-apps/com.anthropic.claude.md) | 🟠 | 🟠 | ❓ | Anthropic and OpenAI announced an accelerated systems migra… |
| [Apple Devices](catalog/desktop-apps/apple-devices.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Shop for iOS](catalog/ios-apps/com.jadedlabs.arrive.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [HP](catalog/desktop-apps/hp.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Google Gemini for iOS](catalog/ios-apps/com.google.gemini.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [Health100 for iOS](catalog/ios-apps/com.health100.h100.app.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |

<!-- END GENERATED: apps -->

## Critical infrastructure

<!-- BEGIN GENERATED: infrastructure -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [golang.org/x/crypto](catalog/go/golang.org/x/crypto.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [cryptography](catalog/pypi/cryptography.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [requests](catalog/pypi/requests.md) | ❓ | ❓ | ❓ | Check urllib3 and Python ssl for the effective algorithms. |
| [golang.org/x/oauth2](catalog/go/golang.org/x/oauth2.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [pyjwt](catalog/pypi/pyjwt.md) | ❌ | ➖ | ❌ | Check JWS signing and verification where this dependency is… |
| [aws-sigv4](catalog/rubygems/aws-sigv4.md) | ❌ | ➖ | ❌ | Check SigV4 HMAC and SigV4a ECDSA where this dependency is … |
| [socket2](catalog/crates/socket2.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [mini&#95;portile2](catalog/rubygems/mini_portile2.md) | ❓ | ❓ | ❓ | During a build, MiniPortile downloads configured source arc… |
| [virtualenv](catalog/pypi/virtualenv.md) | ❓ | ❓ | ❓ | The tool can download updated seed wheels from PyPI. |
| [jwt](catalog/rubygems/jwt.md) | ❌ | ➖ | ❌ | Check JWS signing and verification where this dependency is… |
| [rustls](catalog/crates/rustls.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [execnet](catalog/pypi/execnet.md) | ❓ | ❓ | ❓ | Creates gateways to remote Python interpreters over sockets… |
| [google-auth](catalog/pypi/google-auth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [dnspython](catalog/pypi/dnspython.md) | ❓ | ❓ | 🔶 | The package makes DNS queries over UDP, TCP, TLS, HTTPS and… |
| [distlib](catalog/pypi/distlib.md) | 🟠 | 🟠 | ❓ | The package queries package indexes and can upload distribu… |
| [github.com/go-sql-driver/mysql](catalog/go/github.com/go-sql-driver/mysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [rustls-webpki](catalog/crates/rustls-webpki.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ring](catalog/crates/ring.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [hyper](catalog/crates/hyper.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [drb](catalog/rubygems/drb.md) | 🔶 | 🔶 | ❓ | Distributed Ruby objects over TCP/UNIX sockets, with drb/ss… |
| [google-api-core](catalog/pypi/google-api-core.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [werkzeug](catalog/pypi/werkzeug.md) | ❓ | ❓ | ❓ | The development server listens for HTTP requests and suppor… |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | The crate implements HTTP/2 over a transport supplied by it… |
| [Mozilla Firefox](catalog/tool/firefox.md) | ✅ | ✅ | 🔶 | Check the Firefox version, platform and transport. |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [mcp](catalog/pypi/mcp.md) | ❓ | ❓ | ❓ | The MCP SDK supports network connections over streamable HT… |
| [signet](catalog/rubygems/signet.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [net-protocol](catalog/rubygems/net-protocol.md) | ❓ | ❓ | ❓ | The package supplies shared socket I/O and TLS helpers to n… |
| [googleauth](catalog/rubygems/googleauth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [net-smtp](catalog/rubygems/net-smtp.md) | ❓ | ❓ | ❓ | SMTP client that opens connections; STARTTLS/SMTPS via Ruby… |
| [pyopenssl](catalog/pypi/pyopenssl.md) | ✅ | ✅ | ❓ | Check the recorded algorithm, minimum version and provider … |
| [github.com/miekg/dns](catalog/go/github.com/miekg/dns.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [pynacl](catalog/pypi/pynacl.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [psycopg-binary](catalog/pypi/psycopg-binary.md) | ❓ | ❓ | ❓ | C optimisation package for psycopg 3 bundling libpq, which … |
| [OpenSSL](catalog/tool/openssl.md) | ✅ | ✅ | 🔶 | Check the active providers and group list when an applicati… |
| [rubygems-update](catalog/rubygems/rubygems-update.md) | ❓ | ❓ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [byebug](catalog/rubygems/byebug.md) | ❓ | ❓ | ❓ | Debugger that also offers a remote debugging server/client … |
| [net-ssh](catalog/rubygems/net-ssh.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [hf-xet](catalog/pypi/hf-xet.md) | ❓ | ❓ | ❓ | The package uploads and downloads data from Hugging Face Xe… |
| [github.com/dgrijalva/jwt-go](catalog/go/github.com/dgrijalva/jwt-go.md) | ❌ | ➖ | ❌ | Check JWT signature algorithm selection where this dependen… |
| [oauthlib](catalog/pypi/oauthlib.md) | ❓ | ❓ | 🟠 | The library implements OAuth protocol logic and request sig… |
| [nix](catalog/crates/nix.md) | ❓ | ❓ | ❓ | The crate exposes POSIX socket operations, including connec… |
| [webrick](catalog/rubygems/webrick.md) | ❓ | ❓ | ❓ | The web server listens for HTTP and HTTPS requests and can … |
| [Network.framework / URLSession](catalog/tool/network-framework.md) | ✅ | ✅ | ❓ | Use Apple’s system networking APIs on the 26 releases. |
| [scikit-learn](catalog/pypi/scikit-learn.md) | ❓ | ❓ | ❓ | The dataset utilities can download data over HTTPS. |
| [github.com/docker/go-connections](catalog/go/github.com/docker/go-connections.md) | ❓ | ❓ | ❓ | Socket, proxy and TLS-configuration helpers for Docker clie… |
| [eventmachine](catalog/rubygems/eventmachine.md) | ❓ | ❓ | ❓ | Event-driven network engine; its start&#95;tls integrates OpenS… |
| [aws-sdk-resources](catalog/rubygems/aws-sdk-resources.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [github.com/decred/dcrd/dcrec/secp256k1/v4](catalog/go/github.com/decred/dcrd/dcrec/secp256k1/v4.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [vite](catalog/npm/vite.md) | ❓ | ❓ | ❓ | Vite runs HTTP and WebSocket servers for development and ca… |
| [github.com/go-openapi/swag](catalog/go/github.com/go-openapi/swag.md) | ❓ | ❓ | ❓ | The module includes a loader that retrieves OpenAPI documen… |
| [Ubuntu](catalog/os/ubuntu.md) | ✅ | ✅ | 🔶 | The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSS… |
| [Debian](catalog/os/debian.md) | ✅ | ✅ | 🔶 | The release package index pairs OpenSSL 3.5.10-1&#126;deb13u1 wi… |
| [github.com/armon/go-metrics](catalog/go/github.com/armon/go-metrics.md) | ❓ | ❓ | ❓ | The package can send metrics to network sinks such as Stats… |
| [rsa &#40;Python package&#41;](catalog/pypi/rsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [google-cloud-core](catalog/pypi/google-cloud-core.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [aws-sdk](catalog/rubygems/aws-sdk.md) | ❓ | ❓ | ❓ | Meta gem for the AWS SDK; aws-sdk-core sends HTTPS requests… |
| [jose](catalog/npm/jose.md) | ❌ | ❌ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [selenium-webdriver](catalog/rubygems/selenium-webdriver.md) | ❓ | ❓ | ❓ | The package communicates over WebDriver HTTP and WebSocket … |
| [github.com/docker/distribution](catalog/go/github.com/docker/distribution.md) | ❓ | ❓ | ❓ | The module includes an HTTP registry server and a client fo… |
| [Node.js](catalog/runtime/nodejs.md) | ✅ | ✅ | 🔶 | Check process.versions.openssl for the node:tls and node:ht… |
| [github.com/Azure/go-autorest](catalog/go/github.com/Azure/go-autorest.md) | ❓ | ❓ | ❓ | The client sends requests for Azure SDKs using Go HTTP tran… |
| [Python ssl &#40;CPython&#41;](catalog/runtime/python.md) | ✅ | ✅ | 🔶 | Read ssl.OPENSSL&#95;VERSION in the exact Python interpreter se… |
| [prompt-toolkit](catalog/pypi/prompt-toolkit.md) | ❓ | ❓ | ❓ | The package can serve terminal applications over Telnet or … |
| [Amazon Linux](catalog/os/amazon-linux.md) | 🔶 | 🔶 | 🔶 | The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 w… |
| [authlib](catalog/pypi/authlib.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [uv](catalog/pypi/uv.md) | ❓ | ❓ | ❓ | The package manager downloads packages and Python builds fr… |
| [Android Conscrypt](catalog/tool/conscrypt.md) | ❌ | ❌ | ❌ | Conscrypt uses a platform build of BoringSSL to provide And… |
| [joserfc](catalog/pypi/joserfc.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [SunJSSE TLS provider](catalog/tool/sunjsse.md) | ✅ | ✅ | ❌ | SunJSSE supplies a TLS implementation for Java applications… |
| [debian &#40;Docker image&#41;](catalog/docker-images/debian.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [pymysql](catalog/pypi/pymysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [openssl &#40;Ruby gem&#41;](catalog/rubygems/openssl.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [Java &#40;OpenJDK / SunJSSE&#41;](catalog/runtime/java.md) | ✅ | ✅ | 🔶 | Check the JSSE provider, named groups and JDK update line. |
| [paramiko](catalog/pypi/paramiko.md) | ✅ | ✅ | ❌ | Check the recorded algorithm, minimum version and provider … |
| [Schannel](catalog/tool/schannel.md) | 🔶 | 🔶 | 🔶 | Check Windows servicing level and the supported-groups poli… |
| [crypto/tls](catalog/go/crypto/tls.md) | ✅ | ✅ | 🔶 | Check CurvePreferences, GODEBUG and the Go version embedded… |
| [Alpine Linux](catalog/os/alpine.md) | ✅ | ✅ | 🔶 | The x86&#95;64 main repository pairs OpenSSL 3.5.10-r0 with Ope… |
| [net-http](catalog/rubygems/net-http.md) | ❓ | ❓ | ❓ | Check Ruby OpenSSL for the effective algorithms. |
| [nodeenv](catalog/pypi/nodeenv.md) | ❓ | ❓ | ❓ | Downloads Node.js distributions from nodejs.org over HTTPS … |
| [BoringSSL](catalog/tool/boringssl.md) | ✅ | ✅ | 🔶 | Identify the application’s pinned BoringSSL revision and gr… |
| [pymupdf](catalog/pypi/pymupdf.md) | ❓ | ❓ | ❓ | A PyMuPDF source build downloads the MuPDF source archive w… |
| [ubuntu &#40;Docker image&#41;](catalog/docker-images/ubuntu.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [aws-lc-rs](catalog/crates/aws-lc-rs.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [buildpack-deps &#40;Docker image&#41;](catalog/docker-images/buildpack-deps.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [reqwest](catalog/crates/reqwest.md) | 🟠 | 🟠 | ❓ | Check rustls or native-tls depending on version and feature… |
| [websocket-client](catalog/pypi/websocket-client.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [Go](catalog/runtime/go.md) | ✅ | ✅ | 🔶 | Read the toolchain version in the running Go binary. |
| [github.com/gomodule/redigo](catalog/go/github.com/gomodule/redigo.md) | ❓ | ❓ | ❓ | Redis client; optional TLS via crypto/tls. |
| [prometheus-client](catalog/pypi/prometheus-client.md) | ❓ | ❓ | ❓ | The package runs a metrics HTTP server and can send metrics… |
| [github.com/hashicorp/go-retryablehttp](catalog/go/github.com/hashicorp/go-retryablehttp.md) | ❓ | ❓ | ❓ | HTTP client with retries; TLS via net/http and crypto/tls. |
| [golang-jwt](catalog/go/github.com/golang-jwt/jwt.md) | ❌ | ➖ | ❌ | Check JWT signature algorithm selection where this dependen… |
| [google-cloud-storage](catalog/pypi/google-cloud-storage.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [Ruby / OpenSSL](catalog/runtime/ruby.md) | ✅ | ✅ | 🔶 | Check the Ruby/OpenSSL gem and the loaded SSL library. |
| [github.com/valyala/fasthttp](catalog/go/github.com/valyala/fasthttp.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [p256](catalog/crates/p256.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [p384](catalog/crates/p384.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [eclipse-temurin &#40;Docker image&#41;](catalog/docker-images/eclipse-temurin.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [pycryptodome](catalog/pypi/pycryptodome.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ml-kem &#40;Rust crate&#41;](catalog/crates/ml-kem.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [p521](catalog/crates/p521.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [rsa &#40;Rust crate&#41;](catalog/crates/rsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [alpine &#40;Docker image&#41;](catalog/docker-images/alpine.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [php &#40;Docker image&#41;](catalog/docker-images/php.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [.NET](catalog/runtime/dotnet.md) | 🟠 | 🟠 | 🔶 | Check both the OS TLS provider and the PQ API’s IsSupported… |
| [PHP OpenSSL streams](catalog/runtime/php.md) | ✅ | ✅ | 🔶 | Check the OpenSSL library reported by the PHP installation … |
| [ed25519-dalek](catalog/crates/ed25519-dalek.md) | ❌ | ➖ | ❌ | Check Ed25519 where this dependency is used. |
| [x25519-dalek](catalog/crates/x25519-dalek.md) | ❌ | ❌ | ➖ | Check X25519 where this dependency is used. |
| [github.com/nats-io/nats.go](catalog/go/github.com/nats-io/nats.go.md) | ❓ | ❓ | ❓ | NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth s… |
| [Minipass fetch transport](catalog/npm/minipass-fetch.md) | ❓ | ❓ | ❓ | Minipass fetch uses Node.js HTTP and HTTPS client APIs. |
| [github.com/coreos/etcd](catalog/go/github.com/coreos/etcd.md) | ❓ | ❓ | ❓ | The legacy etcd module includes the server and its TLS tran… |
| [github.com/btcsuite/btcd/btcec/v2](catalog/go/github.com/btcsuite/btcd/btcec/v2.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ml-dsa &#40;Rust crate&#41;](catalog/crates/ml-dsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/cloudflare/circl](catalog/go/github.com/cloudflare/circl.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [Go standard HTTP transport](catalog/go/net/http.md) | ❓ | ❓ | ❓ | The Go standard library HTTP transport uses crypto/tls for … |
| [AWS Common Runtime for Node.js](catalog/npm/aws-crt.md) | ❌ | ➖ | ❌ | The AWS Common Runtime Node bindings expose native ECDSA P-… |
| [npm make-fetch-happen](catalog/npm/make-fetch-happen.md) | ❓ | ❓ | ❓ | The make-fetch-happen library uses Minipass fetch for remot… |
| [ecdsa &#40;Python package&#41;](catalog/pypi/ecdsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [Windows SMB 3.1.1 encryption](catalog/tool/windows-smb.md) | 🟠 | ➖ | ➖ | Windows SMB 3.1.1 supports AES-GCM encryption for network s… |
| [WireGuard](catalog/vpn/wireguard.md) | ❌ | ❌ | ➖ | A securely provisioned 256-bit PSK supplements the stock Cu… |
| [github.com/ethereum/go-ethereum](catalog/go/github.com/ethereum/go-ethereum.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [Chromium browser networking](catalog/tool/chromium.md) | ❓ | ❓ | ❓ | The Chromium network stack uses BoringSSL to handle TLS. |
| [openssl &#40;Rust crate&#41;](catalog/crates/openssl.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [x-wing](catalog/crates/x-wing.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [node &#40;Docker image&#41;](catalog/docker-images/node.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [Node XML Crypto](catalog/npm/xml-crypto.md) | ❌ | ➖ | ❌ | XML Crypto implements XML digital signatures for Node.js. |
| [json-jwt](catalog/rubygems/json-jwt.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [Rustls with ring](catalog/tool/rustls-ring.md) | ❓ | ❓ | ❓ | The Rustls ring provider uses the ring cryptography crate f… |
| [github.com/go-git/go-git/v5](catalog/go/github.com/go-git/go-git/v5.md) | ❓ | ❓ | ❓ | The package clones and pushes repositories over HTTPS, SSH … |
| [Deno](catalog/runtime/deno.md) | 🟠 | 🟠 | ❓ | Check Deno’s enabled rustls features and effective provider. |
| [Erlang/OTP &#40;TLS and SSH&#41;](catalog/runtime/erlang-otp.md) | ✅ | ✅ | 🔶 | OTP 29 prefers hybrid key exchange for TLS and SSH connecti… |
| [Rust](catalog/runtime/rust.md) | ❌ | ❌ | ➖ | Inspect Cargo.lock and enabled features to identify which T… |
| [Microsoft Edge](catalog/tool/edge.md) | ✅ | ✅ | ❓ | Check Edge policy and version independently of the Windows … |
| [Electron application runtime](catalog/tool/electron.md) | ❓ | ❓ | ❓ | Electron uses Chromium networking for electron.net and rend… |
| [Windows HTTP Services &#40;WinHTTP&#41;](catalog/tool/winhttp.md) | ❓ | ❓ | ❓ | WinHTTP is a Windows HTTP client API that uses the system S… |
| [gunicorn](catalog/pypi/gunicorn.md) | ❓ | ❓ | ❓ | Gunicorn listens for HTTP requests and supports TLS through… |
| [hpke](catalog/crates/hpke.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [slh-dsa &#40;Rust crate&#41;](catalog/crates/slh-dsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ssh-key](catalog/crates/ssh-key.md) | 🔶 | ➖ | 🔶 | Version 0.7.0 supports opt-in composite ML-DSA signatures f… |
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
| [centos &#40;Docker image&#41;](catalog/docker-images/centos.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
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
| [Railway Railpack builder &#40;Docker image&#41;](catalog/docker-images/railway-railpack-builder.md) | ❓ | ❓ | ❓ | Railway Railpack builder. Railpack auto-detects source proj… |
| [Railway Railpack runtime &#40;Docker image&#41;](catalog/docker-images/railway-railpack-runtime.md) | ❓ | ❓ | ❓ | Railway Railpack runtime. Railpack auto-detects source proj… |
| [Render native runtimes &#40;Docker image&#41;](catalog/docker-images/render-native.md) | ❓ | ❓ | ❓ | Render native runtimes. Render chooses a native environment… |
| [Vercel managed build &#40;Docker image&#41;](catalog/docker-images/vercel-build.md) | ❓ | ❓ | ❓ | Vercel managed build. Vercel selects its managed build imag… |
| [JWX](catalog/go/github.com/lestrrat-go/jwx.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/ProtonMail/go-crypto](catalog/go/github.com/ProtonMail/go-crypto.md) | 🔶 | 🔶 | 🔶 | Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DS… |
| [github.com/refraction-networking/utls](catalog/go/github.com/refraction-networking/utls.md) | 🔶 | 🔶 | ❓ | Check the recorded algorithm, minimum version and provider … |
| [@hpke/core](catalog/npm/%40hpke/core.md) | 🔶 | 🔶 | ➖ | Use a compatible HPKE extension to select a post-quantum KE… |
| [@noble/curves](catalog/npm/%40noble/curves.md) | ❌ | ❌ | ❌ | Uses classical elliptic curves for key agreement and signat… |
| [@peculiar/x509](catalog/npm/%40peculiar/x509.md) | 🔶 | ➖ | 🔶 | Version 2.1.0 adds ML-DSA and SLH-DSA certificate handlers … |
| [Smithy Node HTTP handler](catalog/npm/%40smithy/node-http-handler.md) | ❓ | ❓ | ❓ | The Smithy Node HTTP handler uses the Node HTTPS request AP… |
| [jws](catalog/npm/jws.md) | ❌ | ➖ | ❌ | Check JOSE JWS algorithm selection via jwa where this depen… |
| [tweetnacl](catalog/npm/tweetnacl.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [fido2](catalog/pypi/fido2.md) | ❌ | ❌ | ✅ | Check the recorded algorithm, minimum version and provider … |
| [python-jose](catalog/pypi/python-jose.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ed25519 &#40;Ruby gem&#41;](catalog/rubygems/ed25519.md) | ❌ | ➖ | ❌ | Check Ed25519 where this dependency is used. |
| [EventMachine HTTP request client](catalog/rubygems/em-http-request.md) | ❓ | ❓ | ❓ | The em-http-request gem uses EventMachine to start TLS for … |
| [gpgme](catalog/rubygems/gpgme.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [Ruby IO Endpoint](catalog/rubygems/io-endpoint.md) | ❓ | ❓ | ❓ | The io-endpoint Ruby gem uses Ruby OpenSSL for its SSL endp… |
| [rbsecp256k1](catalog/rubygems/rbsecp256k1.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ruby-saml](catalog/rubygems/ruby-saml.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [Bun](catalog/runtime/bun.md) | ✅ | ✅ | ❓ | Check the TLS handshake independently of Bun’s WebCrypto me… |
| [Google Chrome](catalog/tool/chrome.md) | ✅ | ✅ | 🔶 | Check the TLS group separately from the browser’s certifica… |
| [GnuTLS](catalog/tool/gnutls.md) | 🔶 | 🔶 | 🔶 | Check the distribution build and effective priority string. |
| [OpenSSL 3.0 TLS](catalog/tool/openssl-3-0.md) | ❌ | ❌ | ❌ | OpenSSL 3.0 offers X25519, P-256, X448, P-521, P-384 and fi… |
| [Tokio Rustls with ring](catalog/tool/tokio-rustls-ring.md) | ❓ | ❓ | ❓ | The Tokio Rustls ring feature enables the ring provider in … |
| [github.com/streadway/amqp](catalog/go/github.com/streadway/amqp.md) | ❓ | ❓ | ❓ | AMQP 0.9.1 client; AMQPS TLS via crypto/tls. |
| [Fedora Linux](catalog/os/fedora.md) | ✅ | ✅ | 🔶 | The stable package index pairs OpenSSL 4.0.3-1.fc45 with Op… |
| [Microsoft Edge WebView2 Runtime](catalog/tool/edge-webview2.md) | ❓ | ❓ | ❓ | The WebView2 Runtime embeds the Microsoft Edge web platform… |
| [Windows Web Services for Devices &#40;WSDAPI&#41;](catalog/tool/windows-wsd.md) | ❓ | ❓ | ❓ | This trace covers WSD over HTTPS through WinHTTP when secur… |
| [Akamai delivery](catalog/cloud/akamai.md) | 🟡 | [See products](docs/catalog/cloud.md) | [See products](docs/catalog/cloud.md) | Partly · 1 of 2 products post-quantum by default |
| [AWS](catalog/cloud/aws.md) | 🟡 | [See products](docs/catalog/cloud.md) | [See products](docs/catalog/cloud.md) | Partly · 5 of 21 products post-quantum by default |
| [Microsoft Azure](catalog/cloud/azure.md) | 🟡 | [See products](docs/catalog/cloud.md) | [See products](docs/catalog/cloud.md) | Partly · 1 of 16 products post-quantum by default |
| [Cloudflare](catalog/cloud/cloudflare.md) | 🟡 | [See products](docs/catalog/cloud.md) | [See products](docs/catalog/cloud.md) | Partly · 9 of 20 products post-quantum by default |
| [DigitalOcean managed load-balancer TLS](catalog/cloud/digitalocean.md) | ❓ | ❓ | ❌ | Check the load-balancer handshake and distinguish managed L… |
| [DigitalOcean App Platform HTTPS](catalog/cloud/digitalocean-app-platform.md) | ✅ | ✅ | ❌ | A tested DigitalOcean App Platform hostname used hybrid key… |
| [DigitalOcean Spaces CDN HTTPS](catalog/cloud/digitalocean-spaces-cdn.md) | ✅ | ✅ | ❌ | DigitalOcean reports post-quantum cipher support on the Spa… |
| [Fastly CDN TLS 1.3](catalog/cloud/fastly.md) | ✅ | ✅ | ❌ | Enable a TLS 1.3 configuration and verify the actual client… |
| [Fly.io Fly Proxy TLS](catalog/cloud/fly.md) | ❓ | ❓ | ❌ | Verify the negotiated group on the specific Fly Proxy endpo… |
| [Google Cloud](catalog/cloud/gcp.md) | 🟡 | [See products](docs/catalog/cloud.md) | [See products](docs/catalog/cloud.md) | Partly · 7 of 15 products post-quantum by default |
| [GitHub](catalog/cloud/github.md) | 🟡 | [See products](docs/catalog/cloud.md) | [See products](docs/catalog/cloud.md) | Partly · 1 of 4 products post-quantum by default |
| [GitLab.com Hosted Linux CI Runners](catalog/cloud/gitlab.md) | ❓ | ❓ | ❓ | GitLab.com hosted Linux Docker runners use Ruby 3.1 when a … |
| [Heroku](catalog/cloud/heroku.md) | ✅ | [See products](docs/catalog/cloud.md) | [See products](docs/catalog/cloud.md) | Yes · 1 of 1 products post-quantum by default |
| [Let’s Encrypt production public certificate issuance](catalog/cloud/letsencrypt.md) | ❌ | ➖ | ❌ | Let’s Encrypt is aiming for general availability of Merkle … |
| [Linear GraphQL API TLS](catalog/cloud/linear-api.md) ⚑ | 🟠 | 🟠 | ❓ | Linear&#39;s GraphQL API accepted hybrid key exchange in a date… |
| [Netlify-managed HTTPS](catalog/cloud/netlify.md) | ❓ | ❓ | ❌ | Use the managed certificate and check the negotiated key ex… |
| [npm public registry TLS and registry package signatures](catalog/cloud/npm.md) ⚑ | ❓ | ❓ | 🟠 | npm documents classical ECDSA package signatures. The regis… |
| [Railway Public Networking HTTPS](catalog/cloud/railway.md) | 🟠 | 🟠 | ❌ | Railway documents ECDSA certificates. Its public TLS docume… |
| [Render Web Services HTTPS](catalog/cloud/render.md) | ✅ | ✅ | ❌ | A tested Render Web Service hostname used hybrid key exchan… |
| [Scaleway Edge Services HTTPS](catalog/cloud/scaleway-edge-services.md) | 🟠 | 🟠 | 🟠 | Scaleway documents managed and imported certificates. Hybri… |
| [Stripe public API TLS](catalog/cloud/stripe.md) | ❓ | ❓ | ❓ | A December 5 sample used classical X25519. Stripe expects t… |
| [Vercel CDN](catalog/cloud/vercel.md) | ✅ | ✅ | ❌ | Use a current browser for the Vercel edge and verify any up… |
| [age &#40;Rust crate&#41;](catalog/crates/age.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [fips203](catalog/crates/fips203.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [fips204](catalog/crates/fips204.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [jsonwebtoken &#40;Rust crate&#41;](catalog/crates/jsonwebtoken.md) | ❌ | ➖ | ❌ | Check JWT signing and verification where this dependency is… |
| [k256](catalog/crates/k256.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [oqs](catalog/crates/oqs.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [pqcrypto-mldsa](catalog/crates/pqcrypto-mldsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |

<!-- END GENERATED: infrastructure -->

## Top 200 packages

The full registry pages in the [sitemap](#sitemap) include package scope and dependency evidence.

<!-- BEGIN GENERATED: packages -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [golang.org/x/crypto](catalog/go/golang.org/x/crypto.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [cryptography](catalog/pypi/cryptography.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [requests](catalog/pypi/requests.md) | ❓ | ❓ | ❓ | Check urllib3 and Python ssl for the effective algorithms. |
| [golang.org/x/oauth2](catalog/go/golang.org/x/oauth2.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [pyjwt](catalog/pypi/pyjwt.md) | ❌ | ➖ | ❌ | Check JWS signing and verification where this dependency is… |
| [aws-sigv4](catalog/rubygems/aws-sigv4.md) | ❌ | ➖ | ❌ | Check SigV4 HMAC and SigV4a ECDSA where this dependency is … |
| [golang.org/x/sys](catalog/go/golang.org/x/sys.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [typing-extensions](catalog/pypi/typing-extensions.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [socket2](catalog/crates/socket2.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [packaging](catalog/pypi/packaging.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [mini&#95;portile2](catalog/rubygems/mini_portile2.md) | ❓ | ❓ | ❓ | During a build, MiniPortile downloads configured source arc… |
| [syn](catalog/crates/syn.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/text](catalog/go/golang.org/x/text.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/stretchr/testify](catalog/go/github.com/stretchr/testify.md) | ➖ | ➖ | ➖ | The package supplies test assertions and mocks. |
| [golang.org/x/net](catalog/go/golang.org/x/net.md) | ❓ | ❓ | ❓ | Check Go crypto/tls in HTTP/2 and other network packages fo… |
| [idna &#40;Python package&#41;](catalog/pypi/idna.md) | ➖ | ➖ | ➖ | The package converts internationalized domain names as text. |
| [quote](catalog/crates/quote.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [proc-macro2](catalog/crates/proc-macro2.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/google/go-cmp](catalog/go/github.com/google/go-cmp.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pyyaml](catalog/pypi/pyyaml.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [certifi](catalog/pypi/certifi.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [urllib3](catalog/pypi/urllib3.md) | ❓ | ❓ | ❓ | Check Python ssl and linked OpenSSL for the effective algor… |
| [pluggy](catalog/pypi/pluggy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [charset-normalizer](catalog/pypi/charset-normalizer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pytest](catalog/pypi/pytest.md) | ➖ | ➖ | ➖ | The package discovers and executes user-supplied test code. |
| [serde](catalog/crates/serde.md) | ➖ | ➖ | ➖ | The crate defines serialization and deserialization traits. |
| [pygments](catalog/pypi/pygments.md) | ➖ | ➖ | ➖ | The package lexes and highlights text supplied by the calle… |
| [serde&#95;derive](catalog/crates/serde_derive.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [libc](catalog/crates/libc.md) | ➖ | ➖ | ➖ | The crate supplies raw declarations and bindings for platfo… |
| [virtualenv](catalog/pypi/virtualenv.md) | ❓ | ❓ | ❓ | The tool can download updated seed wheels from PyPI. |
| [setuptools](catalog/pypi/setuptools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [numpy](catalog/pypi/numpy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [jwt](catalog/rubygems/jwt.md) | ❌ | ➖ | ❌ | Check JWS signing and verification where this dependency is… |
| [golang.org/x/tools](catalog/go/golang.org/x/tools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [attrs](catalog/pypi/attrs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [iniconfig](catalog/pypi/iniconfig.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/sync](catalog/go/golang.org/x/sync.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/golang/protobuf](catalog/go/github.com/golang/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [json](catalog/rubygems/json.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [cffi](catalog/pypi/cffi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google.golang.org/protobuf](catalog/go/google.golang.org/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rand&#95;core](catalog/crates/rand_core.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [getrandom](catalog/crates/getrandom.md) | ➖ | ➖ | ➖ | The crate obtains random bytes from a system source for use… |
| [cfg-if](catalog/crates/cfg-if.md) | ➖ | ➖ | ➖ | The crate expands conditional compilation macros. |
| [rustls](catalog/crates/rustls.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [execnet](catalog/pypi/execnet.md) | ❓ | ❓ | ❓ | Creates gateways to remote Python interpreters over sockets… |
| [github.com/google/uuid](catalog/go/github.com/google/uuid.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google-auth](catalog/pypi/google-auth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [concurrent-ruby](catalog/rubygems/concurrent-ruby.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/davecgh/go-spew](catalog/go/github.com/davecgh/go-spew.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [i18n](catalog/rubygems/i18n.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [activesupport](catalog/rubygems/activesupport.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [click](catalog/pypi/click.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [windows-sys](catalog/crates/windows-sys.md) | ➖ | ➖ | ➖ | The crate exposes generated Windows API declarations that a… |
| [golang.org/x/term](catalog/go/golang.org/x/term.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [unicode-ident](catalog/crates/unicode-ident.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [dnspython](catalog/pypi/dnspython.md) | ❓ | ❓ | 🔶 | The package makes DNS queries over UDP, TCP, TLS, HTTPS and… |
| [distlib](catalog/pypi/distlib.md) | 🟠 | 🟠 | ❓ | The package queries package indexes and can upload distribu… |
| [rack](catalog/rubygems/rack.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/cespare/xxhash/v2](catalog/go/github.com/cespare/xxhash/v2.md) | ➖ | ➖ | ➖ | The package computes noncryptographic xxHash digests locall… |
| [tzinfo](catalog/rubygems/tzinfo.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pycparser](catalog/pypi/pycparser.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [minitest](catalog/rubygems/minitest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [log](catalog/crates/log.md) | ➖ | ➖ | ➖ | The crate defines a logging facade and sends records to the… |
| [pip](catalog/pypi/pip.md) | ❓ | ❓ | ❓ | Check vendored requests and Python ssl for the effective al… |
| [filelock](catalog/pypi/filelock.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [python-dateutil](catalog/pypi/python-dateutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [hashbrown](catalog/crates/hashbrown.md) | ➖ | ➖ | ➖ | The crate implements an in-memory hash table. |
| [github.com/go-sql-driver/mysql](catalog/go/github.com/go-sql-driver/mysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [rustls-webpki](catalog/crates/rustls-webpki.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [google.golang.org/grpc](catalog/go/google.golang.org/grpc.md) | 🔶 | 🔶 | ❓ | Check Go crypto/tls or configured transport credentials for… |
| [github.com/go-logr/logr](catalog/go/github.com/go-logr/logr.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [memchr](catalog/crates/memchr.md) | ➖ | ➖ | ➖ | The crate searches caller-supplied byte slices. |
| [nokogiri](catalog/rubygems/nokogiri.md) | ❓ | ❓ | ❓ | A Nokogiri source build can fetch libxml2 and libxslt throu… |
| [tzdata](catalog/pypi/tzdata.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [anyio](catalog/pypi/anyio.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [ring](catalog/crates/ring.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ruff](catalog/pypi/ruff.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [markupsafe](catalog/pypi/markupsafe.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pathspec](catalog/pypi/pathspec.md) | ➖ | ➖ | ➖ | The package matches paths against caller-supplied patterns. |
| [faraday](catalog/rubygems/faraday.md) | ❓ | ❓ | ❓ | Check configured Faraday adapter, usually net-http for the … |
| [github.com/spf13/pflag](catalog/go/github.com/spf13/pflag.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [jinja2](catalog/pypi/jinja2.md) | ➖ | ➖ | ➖ | The package renders templates against caller-supplied data. |
| [hyper](catalog/crates/hyper.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [platformdirs](catalog/pypi/platformdirs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rake](catalog/rubygems/rake.md) | ➖ | ➖ | ➖ | This tool helps compile or package software during a build. |
| [bitflags](catalog/crates/bitflags.md) | ➖ | ➖ | ➖ | The crate expands macros that define bit flag types. |
| [drb](catalog/rubygems/drb.md) | 🔶 | 🔶 | ❓ | Distributed Ruby objects over TCP/UNIX sockets, with drb/ss… |
| [indexmap](catalog/crates/indexmap.md) | ➖ | ➖ | ➖ | The crate implements insertion-ordered maps and sets in mem… |
| [h11](catalog/pypi/h11.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rand](catalog/crates/rand.md) | ➖ | ➖ | ➖ | The crate provides local random number generation and sampl… |
| [golang.org/x/time](catalog/go/golang.org/x/time.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [once&#95;cell](catalog/crates/once_cell.md) | ➖ | ➖ | ➖ | The crate provides cells that initialize their stored value… |
| [github.com/stretchr/objx](catalog/go/github.com/stretchr/objx.md) | ➖ | ➖ | ➖ | The package accesses and transforms nested maps and JSON da… |
| [smallvec](catalog/crates/smallvec.md) | ➖ | ➖ | ➖ | The crate stores vector elements inline until the collectio… |
| [google-api-core](catalog/pypi/google-api-core.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [werkzeug](catalog/pypi/werkzeug.md) | ❓ | ❓ | ❓ | The development server listens for HTTP requests and suppor… |
| [psutil](catalog/pypi/psutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [coverage](catalog/pypi/coverage.md) | ➖ | ➖ | ➖ | Code coverage measurement and reporting; local test tooling. |
| [connection&#95;pool](catalog/rubygems/connection_pool.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/mattn/go-isatty](catalog/go/github.com/mattn/go-isatty.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [parking&#95;lot&#95;core](catalog/crates/parking_lot_core.md) | ➖ | ➖ | ➖ | The crate implements the primitives used to build synchroni… |
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [github.com/klauspost/compress](catalog/go/github.com/klauspost/compress.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/json-iterator/go](catalog/go/github.com/json-iterator/go.md) | ➖ | ➖ | ➖ | The package encodes and decodes caller-supplied JSON. |
| [github.com/pmezard/go-difflib](catalog/go/github.com/pmezard/go-difflib.md) | ➖ | ➖ | ➖ | The package computes and formats local sequence diffs. |
| [pillow](catalog/pypi/pillow.md) | ➖ | ➖ | ➖ | The package decodes and transforms images from files and ca… |
| [block-buffer](catalog/crates/block-buffer.md) | ➖ | ➖ | ➖ | The crate buffers caller-supplied blocks for use by other a… |
| [base64 &#40;Ruby gem&#41;](catalog/rubygems/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [digest](catalog/crates/digest.md) | ➖ | ➖ | ➖ | The crate defines traits and wrappers for hash and message … |
| [itoa](catalog/crates/itoa.md) | ➖ | ➖ | ➖ | The crate formats integers as text. |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | The crate implements HTTP/2 over a transport supplied by it… |
| [python-dotenv](catalog/pypi/python-dotenv.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [lxml](catalog/pypi/lxml.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [pydantic](catalog/pypi/pydantic.md) | ➖ | ➖ | ➖ | The package validates and parses Python data using type ann… |
| [racc](catalog/rubygems/racc.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pydantic-core](catalog/pypi/pydantic-core.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/mod](catalog/go/golang.org/x/mod.md) | ➖ | ➖ | ➖ | The module provides local Go module tooling and can verify … |
| [github.com/modern-go/reflect2](catalog/go/github.com/modern-go/reflect2.md) | ➖ | ➖ | ➖ | The package provides in-process reflection helpers. |
| [typing-inspection](catalog/pypi/typing-inspection.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [opentelemetry-api](catalog/pypi/opentelemetry-api.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/fsnotify/fsnotify](catalog/go/github.com/fsnotify/fsnotify.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [serde&#95;core](catalog/crates/serde_core.md) | ➖ | ➖ | ➖ | Serde serialization traits only; pure computation. |
| [protobuf](catalog/pypi/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [builder](catalog/rubygems/builder.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [ms](catalog/npm/ms.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/mattn/go-colorable](catalog/go/github.com/mattn/go-colorable.md) | ➖ | ➖ | ➖ | Coloured console writer for Windows. |
| [github.com/spf13/cobra](catalog/go/github.com/spf13/cobra.md) | ➖ | ➖ | ➖ | The package parses arguments and defines command trees for … |
| [aiohttp](catalog/pypi/aiohttp.md) | ❓ | ❓ | ❓ | Check asyncio and Python ssl for the effective algorithms. |
| [base64 &#40;Rust crate&#41;](catalog/crates/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pin-project-lite](catalog/crates/pin-project-lite.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [annotated-types](catalog/pypi/annotated-types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [aws-eventstream](catalog/rubygems/aws-eventstream.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [httpx &#40;Python package&#41;](catalog/pypi/httpx.md) | ❓ | ❓ | ❓ | Check httpcore and Python ssl for the effective algorithms. |
| [importlib-metadata](catalog/pypi/importlib-metadata.md) | ➖ | ➖ | ➖ | The package reads metadata from installed Python distributi… |
| [yarl](catalog/pypi/yarl.md) | ➖ | ➖ | ➖ | The package parses and manipulates URL values. |
| [public&#95;suffix](catalog/rubygems/public_suffix.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rack-test](catalog/rubygems/rack-test.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [mcp](catalog/pypi/mcp.md) | ❓ | ❓ | ❓ | The MCP SDK supports network connections over streamable HT… |
| [aws-sdk-core](catalog/rubygems/aws-sdk-core.md) | ❓ | ❓ | ❓ | Check Net::HTTP and Ruby OpenSSL for the effective algorith… |
| [github.com/sirupsen/logrus](catalog/go/github.com/sirupsen/logrus.md) | ➖ | ➖ | ➖ | Logrus formats logs and passes them to a caller-selected wr… |
| [botocore](catalog/pypi/botocore.md) | ❓ | ❓ | ❓ | Check urllib3 and Python ssl or a CRT-backed path for the e… |
| [actionpack](catalog/rubygems/actionpack.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [signet](catalog/rubygems/signet.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [debug](catalog/npm/debug.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rich](catalog/pypi/rich.md) | ➖ | ➖ | ➖ | The package formats text and structured values for terminal… |
| [cpufeatures](catalog/crates/cpufeatures.md) | ➖ | ➖ | ➖ | The crate queries CPU instruction-set features on the host. |
| [faraday-net&#95;http](catalog/rubygems/faraday-net_http.md) | ❓ | ❓ | ❓ | Check net-http and Ruby OpenSSL for the effective algorithm… |
| [addressable](catalog/rubygems/addressable.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [aws-partitions](catalog/rubygems/aws-partitions.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [wheel](catalog/pypi/wheel.md) | ➖ | ➖ | ➖ | Build-time command line tool for manipulating wheel archive… |
| [logger](catalog/rubygems/logger.md) | ➖ | ➖ | ➖ | The documented scope is local or type-only and supplies no … |
| [multidict](catalog/pypi/multidict.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [bigdecimal](catalog/rubygems/bigdecimal.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google.golang.org/genproto](catalog/go/google.golang.org/genproto.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [actionview](catalog/rubygems/actionview.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [jmespath &#40;Ruby gem&#41;](catalog/rubygems/jmespath.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [net-protocol](catalog/rubygems/net-protocol.md) | ❓ | ❓ | ❓ | The package supplies shared socket I/O and TLS helpers to n… |
| [thor](catalog/rubygems/thor.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [crypto-common](catalog/crates/crypto-common.md) | ➖ | ➖ | ➖ | The crate defines shared traits and types for cryptographic… |
| [github.com/gorilla/websocket](catalog/go/github.com/gorilla/websocket.md) | ❓ | ❓ | ❓ | Check Go net/http and crypto/tls for WSS for the effective … |
| [bytes](catalog/crates/bytes.md) | ➖ | ➖ | ➖ | The crate provides byte buffers and interfaces for manipula… |
| [brace-expansion](catalog/npm/brace-expansion.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rexml](catalog/rubygems/rexml.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [sha2](catalog/crates/sha2.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/prometheus/common](catalog/go/github.com/prometheus/common.md) | ❓ | ❓ | ❓ | Check Go net/http and crypto/tls for the effective algorith… |
| [github.com/pkg/errors](catalog/go/github.com/pkg/errors.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [lock&#95;api](catalog/crates/lock_api.md) | ➖ | ➖ | ➖ | The crate defines lock interfaces and wrappers around calle… |
| [ffi](catalog/rubygems/ffi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [parking&#95;lot](catalog/crates/parking_lot.md) | ➖ | ➖ | ➖ | The crate provides in-process synchronization primitives. |
| [github.com/gogo/protobuf](catalog/go/github.com/gogo/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [num-traits](catalog/crates/num-traits.md) | ➖ | ➖ | ➖ | The crate defines numeric conversion and arithmetic traits. |
| [minimatch](catalog/npm/minimatch.md) | ➖ | ➖ | ➖ | The package matches strings against glob patterns. |
| [rails-html-sanitizer](catalog/rubygems/rails-html-sanitizer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/beorn7/perks](catalog/go/github.com/beorn7/perks.md) | ➖ | ➖ | ➖ | The package provides in-process quantile estimation. |
| [ansi-regex](catalog/npm/ansi-regex.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [serde&#95;json](catalog/crates/serde_json.md) | ➖ | ➖ | ➖ | The crate converts caller-supplied data between Rust values… |
| [googleauth](catalog/rubygems/googleauth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [mini&#95;mime](catalog/rubygems/mini_mime.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [balanced-match](catalog/npm/balanced-match.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [ansi-styles](catalog/npm/ansi-styles.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [go.uber.org/zap](catalog/go/go.uber.org/zap.md) | ➖ | ➖ | ➖ | The package formats and writes log records to caller-select… |
| [github.com/google/gofuzz](catalog/go/github.com/google/gofuzz.md) | ➖ | ➖ | ➖ | Random value population for fuzz tests. |
| [net-smtp](catalog/rubygems/net-smtp.md) | ❓ | ❓ | ❓ | SMTP client that opens connections; STARTTLS/SMTPS via Ruby… |
| [thiserror-impl](catalog/crates/thiserror-impl.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [picomatch](catalog/npm/picomatch.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [strip-ansi](catalog/npm/strip-ansi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [tslib](catalog/npm/tslib.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [string-width](catalog/npm/string-width.md) | ➖ | ➖ | ➖ | The package calculates the terminal display width of a stri… |
| [semver &#40;npm&#41;](catalog/npm/semver.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [@babel/types](catalog/npm/%40babel/types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [undici-types](catalog/npm/undici-types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [safe-buffer](catalog/npm/safe-buffer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [@types/node](catalog/npm/%40types/node.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [@babel/helper-validator-identifier](catalog/npm/%40babel/helper-validator-identifier.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [@babel/parser](catalog/npm/%40babel/parser.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [wrap-ansi](catalog/npm/wrap-ansi.md) | ➖ | ➖ | ➖ | The package wraps terminal text while preserving ANSI seque… |
| [p-limit](catalog/npm/p-limit.md) | ➖ | ➖ | ➖ | The package limits the concurrency of functions supplied by… |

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
- [Docker Official Images](docs/catalog/docker-images.md) · 189
- [Go](docs/catalog/go.md) · 293
- [iPhone and iPad apps](docs/catalog/ios-apps.md) · 105
- [Messaging](docs/catalog/messaging.md) · 7
- [npm](docs/catalog/npm.md) · 250
- [Operating systems](docs/catalog/os.md) · 16
- [Protocols](docs/catalog/protocol.md) · 1
- [Python &#40;PyPI&#41;](docs/catalog/pypi.md) · 238
- [RubyGems](docs/catalog/rubygems.md) · 243
- [Runtimes](docs/catalog/runtime.md) · 11
- [Rust &#40;crates.io&#41;](docs/catalog/crates.md) · 242
- [Servers](docs/catalog/server.md) · 16
- [Tools and libraries](docs/catalog/tool.md) · 63
- [VPNs](docs/catalog/vpn.md) · 12
- [Websites](docs/catalog/web.md) · 1

<!-- END GENERATED: sitemap -->

### Licences

Catalog entries, the changelog, and generated catalog lists are [CC BY 4.0](LICENSE-DATA). Use the attribution “Does It Quantum, https://doesitquantum.com” when reusing the data. Where an entry has `list_credits`, retain the publisher credit, notice, dated source and licence links, and transformation note. The code is [Apache-2.0](LICENSE).
