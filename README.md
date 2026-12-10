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
| 2026-12-10 | [Mozilla Firefox](catalog/tool/firefox.md) | Signatures | ❓ → 🔶 | Mozilla documents post-quantum TLS authentication for deployments with private trust infrastructure. |
| 2026-12-10 | [Telegram Messenger](catalog/ios-apps/ph.telegra.telegraph.md) | Key exchange | ❓ → ❌ | Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization. |
| 2026-12-10 | [WhatsApp &#40;iOS&#41;](catalog/ios-apps/net.whatsapp.whatsapp.md) | Key exchange | ❓ → ❌ | WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running c… |
| 2026-12-10 | [WhatsApp &#40;iOS&#41;](catalog/ios-apps/net.whatsapp.whatsapp.md) | Signatures | ❓ → ❌ | WhatsApp documents classical Curve25519 signatures for linking companion devices. |
| 2026-12-10 | [X-VPN: Fast VPN &#38; Secure Proxy](catalog/desktop-apps/x-vpn-fast-vpn-secure-proxy.md) | Key exchange | ❓ → ❌ | X-VPN says its Windows post-quantum tunnel is exclusive to the website download. |
| 2026-12-10 | [WhatsApp &#40;Windows&#41;](catalog/desktop-apps/whatsapp-inc-whatsapp.md) | Key exchange | ❓ → ❌ | WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running c… |
| 2026-12-10 | [WhatsApp &#40;Windows&#41;](catalog/desktop-apps/whatsapp-inc-whatsapp.md) | Signatures | ❓ → ❌ | WhatsApp documents classical Curve25519 signatures for linking companion devices. |
| 2026-12-10 | [WhatsApp &#40;Mac&#41;](catalog/desktop-apps/whatsapp.md) | Key exchange | ❓ → ❌ | WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running c… |
| 2026-12-10 | [WhatsApp &#40;Mac&#41;](catalog/desktop-apps/whatsapp.md) | Signatures | ❓ → ❌ | WhatsApp documents classical Curve25519 signatures for linking companion devices. |
| 2026-12-10 | [Telegram Desktop](catalog/desktop-apps/telegram-desktop.md) | Key exchange | ❓ → ❌ | Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization. |
| 2026-12-10 | [Telegram](catalog/desktop-apps/telegram.md) | Key exchange | ❓ → ❌ | Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization. |
| 2026-12-10 | [Okta Verify](catalog/desktop-apps/okta-verify.md) | Signatures | ❓ → ❌ | Okta’s FastPass whitepaper lists ES256 for macOS challenge signatures. |
| 2026-12-10 | [NordVPN: VPN Fast &#38; Secure](catalog/desktop-apps/nordvpn-vpn-fast-secure.md) | Key exchange | ❓ → 🔶 | Enable the post-quantum setting and use NordLynx. |
| 2026-12-10 | [Hotspot Shield VPN - Wifi Proxy &#40;Windows&#41;](catalog/desktop-apps/hotspot-shield-vpn-wifi-proxy.md) | Key exchange | ❓ → ❌ | Hotspot Shield documents classical TLS 1.2 ECDHE for the Windows Hydra VPN tunnel. |
| 2026-12-10 | [Telegram](catalog/android-apps/org.telegram.messenger.md) | Key exchange | ❓ → ❌ | Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization. |

<!-- END GENERATED: recent -->

## Algorithms and math

<!-- BEGIN GENERATED: algorithms -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [ML-KEM](catalog/standard/ml-kem.md) | ✅ | ✅ | ➖ | Post-quantum algorithm |
| [ECDH](catalog/standard/ecdh.md) | ❌ | ❌ | ➖ | This algorithm does not support post-quantum encryption. |
| [X25519](catalog/standard/x25519.md) | ❌ | ❌ | ➖ | This algorithm does not support post-quantum encryption. |
| [ML-DSA](catalog/standard/ml-dsa.md) | ✅ | ➖ | ✅ | Post-quantum algorithm |
| [ECDSA](catalog/standard/ecdsa.md) | ❌ | ➖ | ❌ | This algorithm does not support post-quantum signatures. |
| [Ed25519](catalog/standard/ed25519.md) | ❌ | ➖ | ❌ | This algorithm does not support post-quantum signatures. |
| [sntrup761](catalog/standard/sntrup761.md) | ✅ | ✅ | ➖ | Post-quantum algorithm |
| [Finite-field Diffie–Hellman](catalog/standard/ffdhe.md) | ❌ | ❌ | ➖ | This algorithm does not support post-quantum encryption. |
| [FN-DSA &#40;Falcon&#41;](catalog/standard/fn-dsa.md) | ✅ | ➖ | ✅ | Post-quantum algorithm |
| [HQC](catalog/standard/hqc.md) | ✅ | ✅ | ➖ | Post-quantum algorithm |
| [mlkem1024nistp384-sha384](catalog/standard/mlkem1024nistp384-sha384.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [mlkem768nistp256-sha256](catalog/standard/mlkem768nistp256-sha256.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [mlkem768x25519-sha256](catalog/standard/mlkem768x25519-sha256.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [RSA](catalog/standard/rsa.md) | ❌ | ❌ | ❌ | This algorithm does not support post-quantum encryption or … |
| [SecP256r1MLKEM768](catalog/standard/secp256r1mlkem768.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [SecP384r1MLKEM1024](catalog/standard/secp384r1mlkem1024.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [SLH-DSA](catalog/standard/slh-dsa.md) | ✅ | ➖ | ✅ | Post-quantum algorithm |
| [sntrup761x25519-sha512](catalog/standard/sntrup761x25519-sha512.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |
| [ssh-mldsa44-ed25519](catalog/standard/ssh-mldsa44-ed25519.md) | ✅ | ➖ | ✅ | Hybrid: post-quantum combined with a classical algorithm |
| [ssh-mldsa87-p384](catalog/standard/ssh-mldsa87-p384.md) | ✅ | ➖ | ✅ | Hybrid: post-quantum combined with a classical algorithm |
| [X25519MLKEM768](catalog/standard/x25519mlkem768.md) | ✅ | ✅ | ➖ | Hybrid: post-quantum combined with a classical algorithm |

<!-- END GENERATED: algorithms -->

## Most popular apps

<!-- BEGIN GENERATED: apps -->

| Name | Status | Key exchange | Signatures | Reason |
| --- | --- | --- | --- | --- |
| [Muse from Meta](catalog/android-apps/com.facebook.aura.md) | 🟠 | 🟠 | ❓ | Meta reports internal post-quantum deployment. |
| [ChatGPT](catalog/desktop-apps/chatgpt.md) | 🟠 | 🟠 | ❓ | OpenAI and Anthropic announced an accelerated systems migra… |
| [Claude](catalog/desktop-apps/claude.md) | 🟠 | 🟠 | ❓ | Claude’s desktop app is available on Windows and macOS, wit… |
| [Muse from Meta](catalog/ios-apps/com.facebook.hatch.md) | 🟠 | 🟠 | ❓ | Meta reports internal post-quantum deployment. |
| [ChatGPT](catalog/android-apps/com.openai.chatgpt.md) | 🟠 | 🟠 | ❓ | OpenAI and Anthropic announced an accelerated systems migra… |
| [WhatsApp &#40;Windows&#41;](catalog/desktop-apps/whatsapp-inc-whatsapp.md) | ❌ | ❌ | ❌ | WhatsApp’s October 2026 specification uses Curve25519 for c… |
| [ChatGPT](catalog/ios-apps/com.openai.chat.md) | 🟠 | 🟠 | ❓ | OpenAI and Anthropic announced an accelerated systems migra… |
| [T-Life](catalog/android-apps/com.tmobile.tuesdays.md) | 🟠 | 🟠 | ❓ | T-Mobile’s cybersecurity report describes preparation for p… |
| [Trump Accounts: Official App](catalog/android-apps/gov.trumpaccounts.goldeneagle.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [Telegram Messenger](catalog/ios-apps/ph.telegra.telegraph.md) | ❌ | ❌ | ❓ | Telegram documents classical Diffie–Hellman for MTProto cli… |
| [WhatsApp &#40;Android&#41;](catalog/android-apps/com.whatsapp.md) | ❌ | ❌ | ❌ | WhatsApp’s October 2026 specification uses Curve25519 for c… |
| [Trump Accounts: Official App](catalog/ios-apps/gov.trumpaccounts.release.goldeneagle.md) | ❓ | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [مبادرة وطن](catalog/android-apps/iq.gov.ur.mubadarat.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [Windows Scan](catalog/desktop-apps/windows-scan.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Claude by Anthropic](catalog/ios-apps/com.anthropic.claude.md) | 🟠 | 🟠 | ❓ | Anthropic and OpenAI announced an accelerated systems migra… |
| [Apple Devices](catalog/desktop-apps/apple-devices.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Shop: Track, Pay, Discover](catalog/ios-apps/com.jadedlabs.arrive.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [HP](catalog/desktop-apps/hp.md) | ❓ | ❓ | ❓ | First-party sources checked 2026-12-10. |
| [Google Gemini](catalog/ios-apps/com.google.gemini.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |
| [Health100](catalog/ios-apps/com.health100.h100.app.md) | 🟠 | 🟠 | ❓ | First-party sources checked 2026-12-10. |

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
| [execnet](catalog/pypi/execnet.md) | ❓ | ❓ | ❓ | Creates gateways to remote Python interpreters over sockets… |
| [google-auth](catalog/pypi/google-auth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [dnspython](catalog/pypi/dnspython.md) | ❓ | ❓ | ❓ | The package makes DNS queries over UDP, TCP, TLS, HTTPS and… |
| [distlib](catalog/pypi/distlib.md) | ❓ | ❓ | ❓ | The package queries package indexes and can upload distribu… |
| [rustls](catalog/crates/rustls.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [h2 &#40;Python&#41;](catalog/pypi/h2.md) | ❓ | ❓ | ❓ | The package implements HTTP/2 using a transport provided by… |
| [github.com/go-sql-driver/mysql](catalog/go/github.com/go-sql-driver/mysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [rustls-webpki](catalog/crates/rustls-webpki.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [drb](catalog/rubygems/drb.md) | ❓ | ❓ | ❓ | Distributed Ruby objects over TCP/UNIX sockets, with drb/ss… |
| [hyper](catalog/crates/hyper.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [cloud.google.com/go/compute/metadata](catalog/go/cloud.google.com/go/compute/metadata.md) | ❓ | ❓ | ❓ | The metadata client sends HTTP requests to the Compute Engi… |
| [ring](catalog/crates/ring.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [werkzeug](catalog/pypi/werkzeug.md) | ❓ | ❓ | ❓ | The development server listens for HTTP requests and suppor… |
| [google-api-core](catalog/pypi/google-api-core.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | The crate implements HTTP/2 over a transport supplied by it… |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [Mozilla Firefox](catalog/tool/firefox.md) | ✅ | ✅ | 🔶 | Check the Firefox version, platform and transport. |
| [mcp](catalog/pypi/mcp.md) | ❓ | ❓ | ❓ | The MCP SDK supports network connections over streamable HT… |
| [signet](catalog/rubygems/signet.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [net-protocol](catalog/rubygems/net-protocol.md) | ❓ | ❓ | ❓ | The package supplies shared socket I/O and TLS helpers to n… |
| [net-smtp](catalog/rubygems/net-smtp.md) | ❓ | ❓ | ❓ | SMTP client that opens connections; STARTTLS/SMTPS via Ruby… |
| [googleauth](catalog/rubygems/googleauth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [pyopenssl](catalog/pypi/pyopenssl.md) | ✅ | ✅ | ❓ | Check the recorded algorithm, minimum version and provider … |
| [pynacl](catalog/pypi/pynacl.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [psycopg-binary](catalog/pypi/psycopg-binary.md) | ❓ | ❓ | ❓ | C optimisation package for psycopg 3 bundling libpq, which … |
| [byebug](catalog/rubygems/byebug.md) | ❓ | ❓ | ❓ | Debugger that also offers a remote debugging server/client … |
| [rubygems-update](catalog/rubygems/rubygems-update.md) | ❓ | ❓ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [net-ssh](catalog/rubygems/net-ssh.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [hf-xet](catalog/pypi/hf-xet.md) | ❓ | ❓ | ❓ | The package uploads and downloads data from Hugging Face Xe… |
| [github.com/dgrijalva/jwt-go](catalog/go/github.com/dgrijalva/jwt-go.md) | ❌ | ➖ | ❌ | Check JWT signature algorithm selection where this dependen… |
| [Network.framework / URLSession](catalog/tool/network-framework.md) | ✅ | ✅ | ❓ | Use Apple’s system networking APIs on the 26 releases. |
| [oauthlib](catalog/pypi/oauthlib.md) | ❓ | ❓ | ❓ | The library implements OAuth protocol logic and request sig… |
| [scikit-learn](catalog/pypi/scikit-learn.md) | ❓ | ❓ | ❓ | The dataset utilities can download data over HTTPS. |
| [nix](catalog/crates/nix.md) | ❓ | ❓ | ❓ | The crate exposes POSIX socket operations, including connec… |
| [webrick](catalog/rubygems/webrick.md) | ❓ | ❓ | ❓ | The web server listens for HTTP and HTTPS requests and can … |
| [github.com/docker/go-connections](catalog/go/github.com/docker/go-connections.md) | ❓ | ❓ | ❓ | Socket, proxy and TLS-configuration helpers for Docker clie… |
| [github.com/decred/dcrd/dcrec/secp256k1/v4](catalog/go/github.com/decred/dcrd/dcrec/secp256k1/v4.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [aws-sdk-resources](catalog/rubygems/aws-sdk-resources.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [github.com/miekg/dns](catalog/go/github.com/miekg/dns.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [vite](catalog/npm/vite.md) | ❓ | ❓ | ❓ | Vite runs HTTP and WebSocket servers for development and ca… |
| [github.com/go-openapi/swag](catalog/go/github.com/go-openapi/swag.md) | ❓ | ❓ | ❓ | The module includes a loader that retrieves OpenAPI documen… |
| [rsa](catalog/pypi/rsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [github.com/armon/go-metrics](catalog/go/github.com/armon/go-metrics.md) | ❓ | ❓ | ❓ | The package can send metrics to network sinks such as Stats… |
| [google-cloud-core](catalog/pypi/google-cloud-core.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [jose](catalog/npm/jose.md) | ❌ | ❌ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [aws-sdk](catalog/rubygems/aws-sdk.md) | ❓ | ❓ | ❓ | Meta gem for the AWS SDK; aws-sdk-core sends HTTPS requests… |
| [selenium-webdriver](catalog/rubygems/selenium-webdriver.md) | ❓ | ❓ | ❓ | The package communicates over WebDriver HTTP and WebSocket … |
| [Debian](catalog/os/debian.md) | ✅ | ✅ | 🔶 | The release package index pairs OpenSSL 3.5.10-1&#126;deb13u1 wi… |
| [OpenSSL](catalog/tool/openssl.md) | ✅ | ✅ | 🔶 | Check the active providers and group list when an applicati… |
| [github.com/docker/distribution](catalog/go/github.com/docker/distribution.md) | ❓ | ❓ | ❓ | The module includes an HTTP registry server and a client fo… |
| [github.com/Azure/go-autorest](catalog/go/github.com/Azure/go-autorest.md) | ❓ | ❓ | ❓ | The client sends requests for Azure SDKs using Go HTTP tran… |
| [prompt-toolkit](catalog/pypi/prompt-toolkit.md) | ❓ | ❓ | ❓ | The package can serve terminal applications over Telnet or … |
| [debian &#40;Docker image&#41;](catalog/docker-images/debian.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [pymysql](catalog/pypi/pymysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [authlib](catalog/pypi/authlib.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [paramiko](catalog/pypi/paramiko.md) | ✅ | ✅ | ❌ | Check the recorded algorithm, minimum version and provider … |
| [joserfc](catalog/pypi/joserfc.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [eventmachine](catalog/rubygems/eventmachine.md) | ❓ | ❓ | ❓ | Event-driven network engine; its start&#95;tls integrates OpenS… |
| [uv](catalog/pypi/uv.md) | ❓ | ❓ | ❓ | The package manager downloads packages and Python builds fr… |
| [net-http](catalog/rubygems/net-http.md) | ❓ | ❓ | ❓ | Check Ruby OpenSSL for the effective algorithms. |
| [Ubuntu](catalog/os/ubuntu.md) | ✅ | ✅ | 🔶 | The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSS… |
| [ubuntu &#40;Docker image&#41;](catalog/docker-images/ubuntu.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [nodeenv](catalog/pypi/nodeenv.md) | ❓ | ❓ | ❓ | Downloads Node.js distributions from nodejs.org over HTTPS … |
| [aws-lc-rs](catalog/crates/aws-lc-rs.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [buildpack-deps &#40;Docker image&#41;](catalog/docker-images/buildpack-deps.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [pymupdf](catalog/pypi/pymupdf.md) | ❓ | ❓ | ❓ | A PyMuPDF source build downloads the MuPDF source archive w… |
| [reqwest](catalog/crates/reqwest.md) | 🟠 | 🟠 | ❓ | Check rustls or native-tls depending on version and feature… |
| [websocket-client](catalog/pypi/websocket-client.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [github.com/gomodule/redigo](catalog/go/github.com/gomodule/redigo.md) | ❓ | ❓ | ❓ | Redis client; optional TLS via crypto/tls. |
| [prometheus-client](catalog/pypi/prometheus-client.md) | ❓ | ❓ | ❓ | The package runs a metrics HTTP server and can send metrics… |
| [Alpine Linux](catalog/os/alpine.md) | ✅ | ✅ | 🔶 | The x86&#95;64 main repository pairs OpenSSL 3.5.10-r0 with Ope… |
| [github.com/hashicorp/go-retryablehttp](catalog/go/github.com/hashicorp/go-retryablehttp.md) | ❓ | ❓ | ❓ | HTTP client with retries; TLS via net/http and crypto/tls. |
| [golang-jwt](catalog/go/github.com/golang-jwt/jwt.md) | ❌ | ➖ | ❌ | Check JWT signature algorithm selection where this dependen… |
| [google-cloud-storage](catalog/pypi/google-cloud-storage.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [p256](catalog/crates/p256.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [p384](catalog/crates/p384.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [eclipse-temurin &#40;Docker image&#41;](catalog/docker-images/eclipse-temurin.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [pycryptodome](catalog/pypi/pycryptodome.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [Java &#40;OpenJDK / SunJSSE&#41;](catalog/runtime/java.md) | ✅ | ✅ | 🔶 | Check the JSSE provider, named groups and JDK update line. |
| [github.com/valyala/fasthttp](catalog/go/github.com/valyala/fasthttp.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [ml-kem](catalog/crates/ml-kem.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [p521](catalog/crates/p521.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [rsa](catalog/crates/rsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [alpine &#40;Docker image&#41;](catalog/docker-images/alpine.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [php &#40;Docker image&#41;](catalog/docker-images/php.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [openssl](catalog/rubygems/openssl.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ed25519-dalek](catalog/crates/ed25519-dalek.md) | ❌ | ➖ | ❌ | Check Ed25519 where this dependency is used. |
| [x25519-dalek](catalog/crates/x25519-dalek.md) | ❌ | ❌ | ➖ | Check X25519 where this dependency is used. |
| [Go](catalog/runtime/go.md) | ✅ | ✅ | 🔶 | Read the toolchain version in the running Go binary. |
| [github.com/coreos/etcd](catalog/go/github.com/coreos/etcd.md) | ❓ | ❓ | ❓ | The legacy etcd module includes the server and its TLS tran… |
| [github.com/btcsuite/btcd/btcec/v2](catalog/go/github.com/btcsuite/btcd/btcec/v2.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ml-dsa](catalog/crates/ml-dsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ecdsa](catalog/pypi/ecdsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [github.com/ethereum/go-ethereum](catalog/go/github.com/ethereum/go-ethereum.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [openssl](catalog/crates/openssl.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [x-wing](catalog/crates/x-wing.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [node &#40;Docker image&#41;](catalog/docker-images/node.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [github.com/cloudflare/circl](catalog/go/github.com/cloudflare/circl.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/nats-io/nats.go](catalog/go/github.com/nats-io/nats.go.md) | ❓ | ❓ | ❓ | NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth s… |
| [json-jwt](catalog/rubygems/json-jwt.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [Node.js](catalog/runtime/nodejs.md) | ✅ | ✅ | 🔶 | Check process.versions.openssl for the node:tls and node:ht… |
| [github.com/go-git/go-git/v5](catalog/go/github.com/go-git/go-git/v5.md) | ❓ | ❓ | ❓ | The package clones and pushes repositories over HTTPS, SSH … |
| [gunicorn](catalog/pypi/gunicorn.md) | ❓ | ❓ | ❓ | Gunicorn listens for HTTP requests and supports TLS through… |
| [hpke](catalog/crates/hpke.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [slh-dsa](catalog/crates/slh-dsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ssh-key](catalog/crates/ssh-key.md) | 🔶 | ➖ | 🔶 | Version 0.7.0 supports opt-in composite ML-DSA signatures f… |
| [amazonlinux &#40;Docker image&#41;](catalog/docker-images/amazonlinux.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [centos &#40;Docker image&#41;](catalog/docker-images/centos.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [JWX](catalog/go/github.com/lestrrat-go/jwx.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/ProtonMail/go-crypto](catalog/go/github.com/ProtonMail/go-crypto.md) | 🔶 | 🔶 | 🔶 | Version 1.5.0 adds opt-in OpenPGP ML-KEM, ML-DSA and SLH-DS… |
| [@hpke/core](catalog/npm/%40hpke/core.md) | 🔶 | 🔶 | ➖ | Use a compatible HPKE extension to select a post-quantum KE… |
| [@noble/curves](catalog/npm/%40noble/curves.md) | ❌ | ❌ | ❌ | Uses classical elliptic curves for key agreement and signat… |
| [@peculiar/x509](catalog/npm/%40peculiar/x509.md) | 🔶 | ➖ | 🔶 | Version 2.1.0 adds ML-DSA and SLH-DSA certificate handlers … |
| [jws](catalog/npm/jws.md) | ❌ | ➖ | ❌ | Check JOSE JWS algorithm selection via jwa where this depen… |
| [tweetnacl](catalog/npm/tweetnacl.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [fido2](catalog/pypi/fido2.md) | ❌ | ❌ | ✅ | Check the recorded algorithm, minimum version and provider … |
| [python-jose](catalog/pypi/python-jose.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ed25519](catalog/rubygems/ed25519.md) | ❌ | ➖ | ❌ | Check Ed25519 where this dependency is used. |
| [gpgme](catalog/rubygems/gpgme.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [rbsecp256k1](catalog/rubygems/rbsecp256k1.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ruby-saml](catalog/rubygems/ruby-saml.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [GnuTLS](catalog/tool/gnutls.md) | 🔶 | 🔶 | 🔶 | Check the distribution build and effective priority string. |
| [github.com/streadway/amqp](catalog/go/github.com/streadway/amqp.md) | ❓ | ❓ | ❓ | AMQP 0.9.1 client; AMQPS TLS via crypto/tls. |
| [Fedora Linux](catalog/os/fedora.md) | ✅ | ✅ | 🔶 | The stable package index pairs OpenSSL 4.0.3-1.fc45 with Op… |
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
| [Let’s Encrypt production public certificate issuance](catalog/cloud/letsencrypt.md) | ❌ | ➖ | ❌ | Let’s Encrypt is aiming for general availability of Merkle … |
| [Linear GraphQL API TLS](catalog/cloud/linear-api.md) ⚑ | 🟠 | 🟠 | ❓ | Linear&#39;s GraphQL API accepted hybrid key exchange in a date… |
| [Netlify-managed HTTPS](catalog/cloud/netlify.md) | ❓ | ❓ | ❌ | Use the managed certificate and check the negotiated key ex… |
| [npm public registry TLS and registry package signatures](catalog/cloud/npm.md) ⚑ | ❓ | ❓ | 🟠 | npm documents classical ECDSA package signatures. The regis… |
| [Railway Public Networking HTTPS](catalog/cloud/railway.md) | 🟠 | 🟠 | ❌ | Railway documents ECDSA certificates. Its public TLS docume… |
| [Render Web Services HTTPS](catalog/cloud/render.md) | ✅ | ✅ | ❌ | A tested Render Web Service hostname used hybrid key exchan… |
| [Scaleway Edge Services HTTPS](catalog/cloud/scaleway-edge-services.md) | 🟠 | 🟠 | 🟠 | Scaleway documents managed and imported certificates. Hybri… |
| [Stripe public API TLS](catalog/cloud/stripe.md) | ❓ | ❓ | ❓ | A December 5 sample used classical X25519. Stripe expects t… |
| [Vercel CDN](catalog/cloud/vercel.md) | ✅ | ✅ | ❌ | Use a current browser for the Vercel edge and verify any up… |
| [age](catalog/crates/age.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [fips203](catalog/crates/fips203.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [fips204](catalog/crates/fips204.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [jsonwebtoken](catalog/crates/jsonwebtoken.md) | ❌ | ➖ | ❌ | Check JWT signing and verification where this dependency is… |
| [k256](catalog/crates/k256.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [oqs](catalog/crates/oqs.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [pqcrypto-mldsa](catalog/crates/pqcrypto-mldsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [pqcrypto-mlkem](catalog/crates/pqcrypto-mlkem.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [russh](catalog/crates/russh.md) | ✅ | ✅ | ❌ | Check the recorded algorithm, minimum version and provider … |
| [rust-crypto](catalog/crates/rust-crypto.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [rustls-post-quantum](catalog/crates/rustls-post-quantum.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [s2n-tls](catalog/crates/s2n-tls.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [sequoia-openpgp](catalog/crates/sequoia-openpgp.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [bitcoinj](catalog/crypto/bitcoinj.md) | ❓ | ❓ | ❌ | The ECKey signing path uses the Bitcoin curve and ECDSA. Th… |
| [bitcoinjs-lib](catalog/crypto/bitcoinjs-lib.md) | ❌ | ➖ | ❌ | The reviewed PSBT paths accept classical Bitcoin signatures… |
| [ethers.js](catalog/crypto/ethers-js.md) | ❌ | ❌ | ❌ | The SigningKey and BaseWallet software signing paths. The l… |
| [libsecp256k1](catalog/crypto/libsecp256k1.md) | ❌ | ❌ | ❌ | libsecp256k1 implements secp256k1 ECDSA and offers modules … |
| [OpenZeppelin Contracts](catalog/crypto/openzep-contracts.md) | ❌ | ➖ | ❌ | The named verification helpers use classical schemes. Signa… |
| [viem](catalog/crypto/viem.md) | ❓ | ❓ | ❌ | The reviewed native private-key account signer uses secp256… |
| [web3.py](catalog/crypto/web3-py.md) | ❓ | ❓ | ❌ | The local-account signing middleware delegates standard Eth… |
| [adminer &#40;Docker image&#41;](catalog/docker-images/adminer.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [almalinux &#40;Docker image&#41;](catalog/docker-images/almalinux.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [amazoncorretto &#40;Docker image&#41;](catalog/docker-images/amazoncorretto.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [archlinux &#40;Docker image&#41;](catalog/docker-images/archlinux.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [azul-zulu &#40;Docker image&#41;](catalog/docker-images/azul-zulu.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [bash &#40;Docker image&#41;](catalog/docker-images/bash.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [busybox &#40;Docker image&#41;](catalog/docker-images/busybox.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [caddy &#40;Docker image&#41;](catalog/docker-images/caddy.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [cassandra &#40;Docker image&#41;](catalog/docker-images/cassandra.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [composer &#40;Docker image&#41;](catalog/docker-images/composer.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [consul &#40;Docker image&#41;](catalog/docker-images/consul.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [couchdb &#40;Docker image&#41;](catalog/docker-images/couchdb.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [docker &#40;Docker image&#41;](catalog/docker-images/docker.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [drupal &#40;Docker image&#41;](catalog/docker-images/drupal.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [eclipse-mosquitto &#40;Docker image&#41;](catalog/docker-images/eclipse-mosquitto.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [elasticsearch &#40;Docker image&#41;](catalog/docker-images/elasticsearch.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [erlang &#40;Docker image&#41;](catalog/docker-images/erlang.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [fedora &#40;Docker image&#41;](catalog/docker-images/fedora.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [ghost &#40;Docker image&#41;](catalog/docker-images/ghost.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [golang &#40;Docker image&#41;](catalog/docker-images/golang.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [gradle &#40;Docker image&#41;](catalog/docker-images/gradle.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [haproxy &#40;Docker image&#41;](catalog/docker-images/haproxy.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [hello-world &#40;Docker image&#41;](catalog/docker-images/hello-world.md) | ➖ | ➖ | ➖ | The scratch image runs a local hello-world program. |
| [httpd &#40;Docker image&#41;](catalog/docker-images/httpd.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [ibm-semeru-runtimes &#40;Docker image&#41;](catalog/docker-images/ibm-semeru-runtimes.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [ibmjava &#40;Docker image&#41;](catalog/docker-images/ibmjava.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [influxdb &#40;Docker image&#41;](catalog/docker-images/influxdb.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [kibana &#40;Docker image&#41;](catalog/docker-images/kibana.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [kong &#40;Docker image&#41;](catalog/docker-images/kong.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [logstash &#40;Docker image&#41;](catalog/docker-images/logstash.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [mariadb &#40;Docker image&#41;](catalog/docker-images/mariadb.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [maven &#40;Docker image&#41;](catalog/docker-images/maven.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [memcached &#40;Docker image&#41;](catalog/docker-images/memcached.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [mongo &#40;Docker image&#41;](catalog/docker-images/mongo.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [mongo-express &#40;Docker image&#41;](catalog/docker-images/mongo-express.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [mysql &#40;Docker image&#41;](catalog/docker-images/mysql.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [nats &#40;Docker image&#41;](catalog/docker-images/nats.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [neo4j &#40;Docker image&#41;](catalog/docker-images/neo4j.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [nextcloud &#40;Docker image&#41;](catalog/docker-images/nextcloud.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [nginx &#40;Docker image&#41;](catalog/docker-images/nginx.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [openjdk &#40;Docker image&#41;](catalog/docker-images/openjdk.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [percona &#40;Docker image&#41;](catalog/docker-images/percona.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [perl &#40;Docker image&#41;](catalog/docker-images/perl.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [postgres &#40;Docker image&#41;](catalog/docker-images/postgres.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [pypy &#40;Docker image&#41;](catalog/docker-images/pypy.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [python &#40;Docker image&#41;](catalog/docker-images/python.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [rabbitmq &#40;Docker image&#41;](catalog/docker-images/rabbitmq.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [redis &#40;Docker image&#41;](catalog/docker-images/redis.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [registry &#40;Docker image&#41;](catalog/docker-images/registry.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [rockylinux &#40;Docker image&#41;](catalog/docker-images/rockylinux.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [ruby &#40;Docker image&#41;](catalog/docker-images/ruby.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [rust &#40;Docker image&#41;](catalog/docker-images/rust.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [sapmachine &#40;Docker image&#41;](catalog/docker-images/sapmachine.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [solr &#40;Docker image&#41;](catalog/docker-images/solr.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [sonarqube &#40;Docker image&#41;](catalog/docker-images/sonarqube.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [telegraf &#40;Docker image&#41;](catalog/docker-images/telegraf.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [tomcat &#40;Docker image&#41;](catalog/docker-images/tomcat.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [traefik &#40;Docker image&#41;](catalog/docker-images/traefik.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [vault &#40;Docker image&#41;](catalog/docker-images/vault.md) | ❓ | ❓ | ❓ | The registry did not publish a Linux/amd64 latest manifest … |
| [wordpress &#40;Docker image&#41;](catalog/docker-images/wordpress.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [zookeeper &#40;Docker image&#41;](catalog/docker-images/zookeeper.md) | ❓ | ❓ | ❓ | Post-quantum TLS for the default Linux/amd64 image has not … |
| [crypto/mldsa](catalog/go/crypto/mldsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [crypto/mlkem](catalog/go/crypto/mlkem.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [crypto/tls](catalog/go/crypto/tls.md) | ✅ | ✅ | 🔶 | Check CurvePreferences, GODEBUG and the Go version embedded… |
| [crypto/x509](catalog/go/crypto/x509.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [filippo.io/age](catalog/go/filippo.io/age.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [github.com/cloudflare/odoh-go](catalog/go/github.com/cloudflare/odoh-go.md) | ❌ | ❌ | ➖ | Check ODoH HPKE encryption where this dependency is used. |
| [github.com/coreos/go-oidc/v3](catalog/go/github.com/coreos/go-oidc/v3.md) | ❓ | ❓ | 🔶 | Review the package’s key exchange and signature paths where… |
| [github.com/crewjam/saml](catalog/go/github.com/crewjam/saml.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [go-jose](catalog/go/github.com/go-jose/go-jose.md) | ❌ | ❌ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/go-resty/resty/v2](catalog/go/github.com/go-resty/resty/v2.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [github.com/go-webauthn/webauthn](catalog/go/github.com/go-webauthn/webauthn.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/open-quantum-safe/liboqs-go](catalog/go/github.com/open-quantum-safe/liboqs-go.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/refraction-networking/utls](catalog/go/github.com/refraction-networking/utls.md) | 🔶 | 🔶 | ❓ | Check the recorded algorithm, minimum version and provider … |
| [github.com/sigstore/cosign/v3](catalog/go/github.com/sigstore/cosign/v3.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [github.com/tink-crypto/tink-go/v2](catalog/go/github.com/tink-crypto/tink-go/v2.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/zitadel/oidc/v3](catalog/go/github.com/zitadel/oidc/v3.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [golang.org/x/crypto/ssh](catalog/go/golang.org/x/crypto/ssh.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [@aws-crypto/client-node](catalog/npm/%40aws-crypto/client-node.md) | ❌ | ❌ | ❌ | The built-in signed message suites use ECDSA. Check the con… |
| [@aws-sdk/signature-v4a](catalog/npm/%40aws-sdk/signature-v4a.md) | ❌ | ➖ | ❌ | SigV4a signs requests with classical ECDSA P-256. |
| [@hpke/hybridkem-x-wing](catalog/npm/%40hpke/hybridkem-x-wing.md) | 🔶 | 🔶 | ➖ | Install and select the X-Wing KEM explicitly. |
| [@noble/ed25519](catalog/npm/%40noble/ed25519.md) | ❌ | ➖ | ❌ | Provides classical Ed25519 signatures. |
| [@noble/post-quantum](catalog/npm/%40noble/post-quantum.md) | 🔶 | 🔶 | 🔶 | Select the ML-KEM, ML-DSA or SLH-DSA API for the cryptograp… |
| [@noble/secp256k1](catalog/npm/%40noble/secp256k1.md) | ❌ | ❌ | ❌ | Provides classical secp256k1 signatures and key agreement. |
| [@node-saml/node-saml](catalog/npm/%40node-saml/node-saml.md) | ❌ | ❌ | ❌ | The reviewed SAML implementation uses classical XML encrypt… |
| [@peculiar/webcrypto](catalog/npm/%40peculiar/webcrypto.md) | ❌ | ❌ | ❌ | The reviewed polyfill registers classical asymmetric provid… |
| [@sigstore/sign](catalog/npm/%40sigstore/sign.md) | ❓ | ❓ | ❓ | The caller chooses the signing implementation and its algor… |
| [@simplewebauthn/server](catalog/npm/%40simplewebauthn/server.md) | ✅ | ➖ | ✅ | From 14.0.0, compatible registration paths prefer ML-DSA-44… |
| [elliptic](catalog/npm/elliptic.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [hpke-js](catalog/npm/hpke-js.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [jsonwebtoken](catalog/npm/jsonwebtoken.md) | ❌ | ➖ | ❌ | Check RSA, ECDSA and HMAC JWT where this dependency is used. |
| [libsodium-wrappers](catalog/npm/libsodium-wrappers.md) | 🔶 | 🔶 | ❌ | Check the recorded algorithm, minimum version and provider … |
| [node-forge](catalog/npm/node-forge.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [node-rsa](catalog/npm/node-rsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [oauth4webapi](catalog/npm/oauth4webapi.md) | ❓ | ❓ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [openpgp](catalog/npm/openpgp.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ssh2](catalog/npm/ssh2.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [sshpk](catalog/npm/sshpk.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [AlmaLinux](catalog/os/alma.md) | ✅ | ✅ | 🔶 | The BaseOS x86&#95;64 index pairs OpenSSL 3.5.9 with OpenSSH 9.… |
| [Amazon Linux](catalog/os/amazon-linux.md) | 🔶 | 🔶 | 🔶 | The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 w… |
| [Android](catalog/os/android.md) | 🟠 | 🟠 | ❓ | Check the installed Conscrypt module and the TLS provider t… |
| [Arch Linux](catalog/os/arch-linux.md) | ✅ | ✅ | 🔶 | The rolling x86&#95;64 core repository pairs OpenSSL 4.1.1-1 wi… |
| [iOS](catalog/os/ios.md) | ✅ | ✅ | ❓ | Check system TLS separately from iMessage PQ3 and third-par… |
| [macOS](catalog/os/macos.md) | ✅ | ✅ | ❓ | Check system TLS separately from iMessage PQ3 and third-par… |
| [Omarchy](catalog/os/omarchy.md) | ✅ | ✅ | 🔶 | On Omarchy 4.5.0, OpenSSL and OpenSSH prefer hybrid key exc… |
| [Red Hat Enterprise Linux](catalog/os/rhel.md) | ✅ | ✅ | 🔶 | Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with … |
| [Rocky Linux](catalog/os/rocky.md) | ✅ | ✅ | 🔶 | The BaseOS x86&#95;64 index pairs OpenSSL 3.5.9 with OpenSSH 9.… |
| [Apple Watch and iPhone pairing](catalog/os/watchos-iphone-pairing.md) | ✅ | ✅ | ❌ | Pairing an Apple Watch running watchOS 26 or later with an … |
| [Windows](catalog/os/windows.md) | 🔶 | 🔶 | 🔶 | Check the OS build, Schannel group policy and separately se… |
| [Windows Server](catalog/os/windows-server.md) | 🔶 | 🔶 | 🔶 | Check the OS build, Schannel group policy and separately se… |
| [asyncssh](catalog/pypi/asyncssh.md) | 🔶 | 🔶 | ❌ | Check the recorded algorithm, minimum version and provider … |
| [jwcrypto](catalog/pypi/jwcrypto.md) | ❌ | ❌ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [liboqs-python](catalog/pypi/liboqs-python.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [m2crypto](catalog/pypi/m2crypto.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [pgpy](catalog/pypi/pgpy.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [pqcrypto](catalog/pypi/pqcrypto.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [pycryptodomex](catalog/pypi/pycryptodomex.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [pyhpke](catalog/pypi/pyhpke.md) | ❌ | ❌ | ➖ | Check HPKE KEMs where this dependency is used. |
| [pysaml2](catalog/pypi/pysaml2.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [python3-saml](catalog/pypi/python3-saml.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [sigstore](catalog/pypi/sigstore.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [tlslite-ng](catalog/pypi/tlslite-ng.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [webauthn](catalog/pypi/webauthn.md) | 🔶 | ➖ | 🔶 | Check WebAuthn credential and attestation signatures where … |
| [xmlsec](catalog/pypi/xmlsec.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [acme-client](catalog/rubygems/acme-client.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [doorkeeper-openid&#95;connect](catalog/rubygems/doorkeeper-openid_connect.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [ecdsa](catalog/rubygems/ecdsa.md) | ❌ | ➖ | ❌ | Check ECDSA where this dependency is used. |
| [eth](catalog/rubygems/eth.md) | ❌ | ➖ | ❌ | Check Ethereum secp256k1 signatures where this dependency i… |
| [jwt-eddsa](catalog/rubygems/jwt-eddsa.md) | ❌ | ➖ | ❌ | Check EdDSA for ruby-jwt where this dependency is used. |
| [openid&#95;connect](catalog/rubygems/openid_connect.md) | ❓ | ❓ | ❓ | Review the package’s key exchange and signature paths where… |
| [rbnacl](catalog/rubygems/rbnacl.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [saml&#95;idp](catalog/rubygems/saml_idp.md) | ❓ | ➖ | ❓ | Check SAML assertions and XML signatures where this depende… |
| [sshkey](catalog/rubygems/sshkey.md) | ❌ | ➖ | ❌ | Check Classical SSH key generation and fingerprints where t… |
| [webauthn](catalog/rubygems/webauthn.md) | ❓ | ➖ | ❓ | Check WebAuthn and COSE signatures where this dependency is… |
| [xmldsig](catalog/rubygems/xmldsig.md) | ❓ | ➖ | ❓ | Check XML digital signatures where this dependency is used. |
| [Bun](catalog/runtime/bun.md) | ✅ | ✅ | ❓ | Check the TLS handshake independently of Bun’s WebCrypto me… |
| [Deno](catalog/runtime/deno.md) | 🟠 | 🟠 | ❓ | Check Deno’s enabled rustls features and effective provider. |
| [.NET](catalog/runtime/dotnet.md) | 🟠 | 🟠 | 🔶 | Check both the OS TLS provider and the PQ API’s IsSupported… |
| [Erlang/OTP &#40;TLS and SSH&#41;](catalog/runtime/erlang-otp.md) | ✅ | ✅ | 🔶 | OTP 29 prefers hybrid key exchange for TLS and SSH connecti… |
| [PHP OpenSSL streams](catalog/runtime/php.md) | ✅ | ✅ | 🔶 | Check the OpenSSL library reported by the PHP installation … |
| [Python ssl &#40;CPython&#41;](catalog/runtime/python.md) | ✅ | ✅ | 🔶 | Read ssl.OPENSSL&#95;VERSION in the exact Python interpreter se… |
| [Ruby / OpenSSL](catalog/runtime/ruby.md) | ✅ | ✅ | 🔶 | Check the Ruby/OpenSSL gem and the loaded SSL library. |
| [Rust](catalog/runtime/rust.md) | ❌ | ❌ | ➖ | Inspect Cargo.lock and enabled features to identify which T… |
| [Apache HTTP Server](catalog/server/apache-httpd.md) | ✅ | ✅ | 🔶 | Check the OpenSSL linked to mod&#95;ssl and any SSLOpenSSLConfC… |
| [Caddy](catalog/server/caddy.md) | ✅ | ✅ | ❓ | Use the stock curve list and check the Go version in custom… |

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
| [syn](catalog/crates/syn.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/text](catalog/go/golang.org/x/text.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/stretchr/testify](catalog/go/github.com/stretchr/testify.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [mini&#95;portile2](catalog/rubygems/mini_portile2.md) | ❓ | ❓ | ❓ | During a build, MiniPortile downloads configured source arc… |
| [idna](catalog/pypi/idna.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [golang.org/x/net](catalog/go/golang.org/x/net.md) | ❓ | ❓ | ❓ | Check Go crypto/tls in HTTP/2 and other network packages fo… |
| [quote](catalog/crates/quote.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [proc-macro2](catalog/crates/proc-macro2.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pyyaml](catalog/pypi/pyyaml.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/google/go-cmp](catalog/go/github.com/google/go-cmp.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [certifi](catalog/pypi/certifi.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [urllib3](catalog/pypi/urllib3.md) | ❓ | ❓ | ❓ | Check Python ssl and linked OpenSSL for the effective algor… |
| [pluggy](catalog/pypi/pluggy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pytest](catalog/pypi/pytest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [serde](catalog/crates/serde.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [serde&#95;derive](catalog/crates/serde_derive.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pygments](catalog/pypi/pygments.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [charset-normalizer](catalog/pypi/charset-normalizer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [virtualenv](catalog/pypi/virtualenv.md) | ❓ | ❓ | ❓ | The tool can download updated seed wheels from PyPI. |
| [libc](catalog/crates/libc.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [setuptools](catalog/pypi/setuptools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [numpy](catalog/pypi/numpy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [attrs](catalog/pypi/attrs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/tools](catalog/go/golang.org/x/tools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [iniconfig](catalog/pypi/iniconfig.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [jwt](catalog/rubygems/jwt.md) | ❌ | ➖ | ❌ | Check JWS signing and verification where this dependency is… |
| [golang.org/x/sync](catalog/go/golang.org/x/sync.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/golang/protobuf](catalog/go/github.com/golang/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [json](catalog/rubygems/json.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [cffi](catalog/pypi/cffi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google.golang.org/protobuf](catalog/go/google.golang.org/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rand&#95;core](catalog/crates/rand_core.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [getrandom](catalog/crates/getrandom.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [cfg-if](catalog/crates/cfg-if.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [execnet](catalog/pypi/execnet.md) | ❓ | ❓ | ❓ | Creates gateways to remote Python interpreters over sockets… |
| [github.com/google/uuid](catalog/go/github.com/google/uuid.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [concurrent-ruby](catalog/rubygems/concurrent-ruby.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google-auth](catalog/pypi/google-auth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [github.com/davecgh/go-spew](catalog/go/github.com/davecgh/go-spew.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [i18n](catalog/rubygems/i18n.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [click](catalog/pypi/click.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [activesupport](catalog/rubygems/activesupport.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [unicode-ident](catalog/crates/unicode-ident.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/term](catalog/go/golang.org/x/term.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [windows-sys](catalog/crates/windows-sys.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [dnspython](catalog/pypi/dnspython.md) | ❓ | ❓ | ❓ | The package makes DNS queries over UDP, TCP, TLS, HTTPS and… |
| [distlib](catalog/pypi/distlib.md) | ❓ | ❓ | ❓ | The package queries package indexes and can upload distribu… |
| [rack](catalog/rubygems/rack.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pip](catalog/pypi/pip.md) | ❓ | ❓ | ❓ | Check vendored requests and Python ssl for the effective al… |
| [github.com/cespare/xxhash/v2](catalog/go/github.com/cespare/xxhash/v2.md) | ➖ | ➖ | ➖ | The package computes noncryptographic xxHash digests locall… |
| [tzinfo](catalog/rubygems/tzinfo.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rustls](catalog/crates/rustls.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [filelock](catalog/pypi/filelock.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [log](catalog/crates/log.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [pycparser](catalog/pypi/pycparser.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [minitest](catalog/rubygems/minitest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [h2 &#40;Python&#41;](catalog/pypi/h2.md) | ❓ | ❓ | ❓ | The package implements HTTP/2 using a transport provided by… |
| [python-dateutil](catalog/pypi/python-dateutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [hashbrown](catalog/crates/hashbrown.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [google.golang.org/grpc](catalog/go/google.golang.org/grpc.md) | 🔶 | 🔶 | ❓ | Check Go crypto/tls or configured transport credentials for… |
| [github.com/go-logr/logr](catalog/go/github.com/go-logr/logr.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [memchr](catalog/crates/memchr.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [nokogiri](catalog/rubygems/nokogiri.md) | ❓ | ❓ | ❓ | A Nokogiri source build can fetch libxml2 and libxslt throu… |
| [tzdata](catalog/pypi/tzdata.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/go-sql-driver/mysql](catalog/go/github.com/go-sql-driver/mysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [anyio](catalog/pypi/anyio.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [ruff](catalog/pypi/ruff.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rustls-webpki](catalog/crates/rustls-webpki.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [markupsafe](catalog/pypi/markupsafe.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pathspec](catalog/pypi/pathspec.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [platformdirs](catalog/pypi/platformdirs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [jinja2](catalog/pypi/jinja2.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [faraday](catalog/rubygems/faraday.md) | ❓ | ❓ | ❓ | Check configured Faraday adapter, usually net-http for the … |
| [drb](catalog/rubygems/drb.md) | ❓ | ❓ | ❓ | Distributed Ruby objects over TCP/UNIX sockets, with drb/ss… |
| [rake](catalog/rubygems/rake.md) | ➖ | ➖ | ➖ | This tool helps compile or package software during a build. |
| [hyper](catalog/crates/hyper.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [bitflags](catalog/crates/bitflags.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/spf13/pflag](catalog/go/github.com/spf13/pflag.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [cloud.google.com/go/compute/metadata](catalog/go/cloud.google.com/go/compute/metadata.md) | ❓ | ❓ | ❓ | The metadata client sends HTTP requests to the Compute Engi… |
| [h11](catalog/pypi/h11.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [indexmap](catalog/crates/indexmap.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/stretchr/objx](catalog/go/github.com/stretchr/objx.md) | ➖ | ➖ | ➖ | The package accesses and transforms nested maps and JSON da… |
| [psutil](catalog/pypi/psutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [ring](catalog/crates/ring.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [rand](catalog/crates/rand.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [coverage](catalog/pypi/coverage.md) | ➖ | ➖ | ➖ | Code coverage measurement and reporting; local test tooling. |
| [once&#95;cell](catalog/crates/once_cell.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [smallvec](catalog/crates/smallvec.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [golang.org/x/time](catalog/go/golang.org/x/time.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [connection&#95;pool](catalog/rubygems/connection_pool.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [werkzeug](catalog/pypi/werkzeug.md) | ❓ | ❓ | ❓ | The development server listens for HTTP requests and suppor… |
| [parking&#95;lot&#95;core](catalog/crates/parking_lot_core.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [google-api-core](catalog/pypi/google-api-core.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [base64](catalog/rubygems/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [lxml](catalog/pypi/lxml.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/json-iterator/go](catalog/go/github.com/json-iterator/go.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [pillow](catalog/pypi/pillow.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [serde&#95;core](catalog/crates/serde_core.md) | ➖ | ➖ | ➖ | Serde serialization traits only; pure computation. |
| [github.com/mattn/go-isatty](catalog/go/github.com/mattn/go-isatty.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [block-buffer](catalog/crates/block-buffer.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [digest](catalog/crates/digest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [racc](catalog/rubygems/racc.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [python-dotenv](catalog/pypi/python-dotenv.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [itoa](catalog/crates/itoa.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [pydantic](catalog/pypi/pydantic.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [golang.org/x/mod](catalog/go/golang.org/x/mod.md) | ➖ | ➖ | ➖ | The module provides local Go module tooling and can verify … |
| [github.com/klauspost/compress](catalog/go/github.com/klauspost/compress.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pydantic-core](catalog/pypi/pydantic-core.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/modern-go/reflect2](catalog/go/github.com/modern-go/reflect2.md) | ➖ | ➖ | ➖ | The package provides in-process reflection helpers. |
| [github.com/pmezard/go-difflib](catalog/go/github.com/pmezard/go-difflib.md) | ➖ | ➖ | ➖ | The package computes and formats local sequence diffs. |
| [opentelemetry-api](catalog/pypi/opentelemetry-api.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | The crate implements HTTP/2 over a transport supplied by it… |
| [typing-inspection](catalog/pypi/typing-inspection.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [importlib-metadata](catalog/pypi/importlib-metadata.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [protobuf](catalog/pypi/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [aiohttp](catalog/pypi/aiohttp.md) | ❓ | ❓ | ❓ | Check asyncio and Python ssl for the effective algorithms. |
| [builder](catalog/rubygems/builder.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [pin-project-lite](catalog/crates/pin-project-lite.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [yarl](catalog/pypi/yarl.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [ms](catalog/npm/ms.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [annotated-types](catalog/pypi/annotated-types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [logger](catalog/rubygems/logger.md) | ➖ | ➖ | ➖ | The documented scope is local or type-only and supplies no … |
| [wheel](catalog/pypi/wheel.md) | ➖ | ➖ | ➖ | Build-time command line tool for manipulating wheel archive… |
| [httpx](catalog/pypi/httpx.md) | ❓ | ❓ | ❓ | Check httpcore and Python ssl for the effective algorithms. |
| [colorama](catalog/pypi/colorama.md) | ➖ | ➖ | ➖ | Cross-platform ANSI terminal colour output. |
| [aws-eventstream](catalog/rubygems/aws-eventstream.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rack-test](catalog/rubygems/rack-test.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/mattn/go-colorable](catalog/go/github.com/mattn/go-colorable.md) | ➖ | ➖ | ➖ | Coloured console writer for Windows. |
| [rich](catalog/pypi/rich.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [bigdecimal](catalog/rubygems/bigdecimal.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [actionpack](catalog/rubygems/actionpack.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [faraday-net&#95;http](catalog/rubygems/faraday-net_http.md) | ❓ | ❓ | ❓ | Check net-http and Ruby OpenSSL for the effective algorithm… |
| [base64](catalog/crates/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [public&#95;suffix](catalog/rubygems/public_suffix.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [botocore](catalog/pypi/botocore.md) | ❓ | ❓ | ❓ | Check urllib3 and Python ssl or a CRT-backed path for the e… |
| [cpufeatures](catalog/crates/cpufeatures.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [aws-sdk-core](catalog/rubygems/aws-sdk-core.md) | ❓ | ❓ | ❓ | Check Net::HTTP and Ruby OpenSSL for the effective algorith… |
| [github.com/fsnotify/fsnotify](catalog/go/github.com/fsnotify/fsnotify.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [addressable](catalog/rubygems/addressable.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [debug](catalog/npm/debug.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [aws-partitions](catalog/rubygems/aws-partitions.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [github.com/spf13/cobra](catalog/go/github.com/spf13/cobra.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [actionview](catalog/rubygems/actionview.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [google.golang.org/genproto](catalog/go/google.golang.org/genproto.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [crypto-common](catalog/crates/crypto-common.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [signet](catalog/rubygems/signet.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [github.com/sirupsen/logrus](catalog/go/github.com/sirupsen/logrus.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [thor](catalog/rubygems/thor.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [jmespath](catalog/rubygems/jmespath.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [net-protocol](catalog/rubygems/net-protocol.md) | ❓ | ❓ | ❓ | The package supplies shared socket I/O and TLS helpers to n… |
| [bytes](catalog/crates/bytes.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [sha2](catalog/crates/sha2.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [rexml](catalog/rubygems/rexml.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [lock&#95;api](catalog/crates/lock_api.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [brace-expansion](catalog/npm/brace-expansion.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/gorilla/websocket](catalog/go/github.com/gorilla/websocket.md) | ❓ | ❓ | ❓ | Check Go net/http and crypto/tls for WSS for the effective … |
| [github.com/prometheus/common](catalog/go/github.com/prometheus/common.md) | ❓ | ❓ | ❓ | Check Go net/http and crypto/tls for the effective algorith… |
| [parking&#95;lot](catalog/crates/parking_lot.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [num-traits](catalog/crates/num-traits.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [rails-html-sanitizer](catalog/rubygems/rails-html-sanitizer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [ffi](catalog/rubygems/ffi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/gogo/protobuf](catalog/go/github.com/gogo/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/beorn7/perks](catalog/go/github.com/beorn7/perks.md) | ➖ | ➖ | ➖ | The package provides in-process quantile estimation. |
| [github.com/google/gofuzz](catalog/go/github.com/google/gofuzz.md) | ➖ | ➖ | ➖ | Random value population for fuzz tests. |
| [serde&#95;json](catalog/crates/serde_json.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [mini&#95;mime](catalog/rubygems/mini_mime.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [minimatch](catalog/npm/minimatch.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [ansi-regex](catalog/npm/ansi-regex.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [balanced-match](catalog/npm/balanced-match.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [loofah](catalog/rubygems/loofah.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rails-dom-testing](catalog/rubygems/rails-dom-testing.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [net-smtp](catalog/rubygems/net-smtp.md) | ❓ | ❓ | ❓ | SMTP client that opens connections; STARTTLS/SMTPS via Ruby… |
| [ansi-styles](catalog/npm/ansi-styles.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [thiserror-impl](catalog/crates/thiserror-impl.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [picomatch](catalog/npm/picomatch.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [strip-ansi](catalog/npm/strip-ansi.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [tslib](catalog/npm/tslib.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [string-width](catalog/npm/string-width.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [@babel/types](catalog/npm/%40babel/types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [semver](catalog/npm/semver.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [undici-types](catalog/npm/undici-types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [safe-buffer](catalog/npm/safe-buffer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [@babel/helper-validator-identifier](catalog/npm/%40babel/helper-validator-identifier.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [@babel/parser](catalog/npm/%40babel/parser.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [@types/node](catalog/npm/%40types/node.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [wrap-ansi](catalog/npm/wrap-ansi.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [p-limit](catalog/npm/p-limit.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |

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

- [Algorithms and standards](docs/catalog/standard.md) · 21
- [Android apps](docs/catalog/android-apps.md) · 70
- [Cloud](docs/catalog/cloud.md) · 98
- [Cryptocurrency](docs/catalog/crypto.md) · 84
- [Desktop apps](docs/catalog/desktop-apps.md) · 98
- [Docker Official Images](docs/catalog/docker-images.md) · 70
- [Go](docs/catalog/go.md) · 289
- [iPhone and iPad apps](docs/catalog/ios-apps.md) · 105
- [Messaging](docs/catalog/messaging.md) · 7
- [npm](docs/catalog/npm.md) · 241
- [Operating systems](docs/catalog/os.md) · 16
- [Python &#40;PyPI&#41;](docs/catalog/pypi.md) · 235
- [RubyGems](docs/catalog/rubygems.md) · 241
- [Runtimes](docs/catalog/runtime.md) · 11
- [Rust &#40;crates.io&#41;](docs/catalog/crates.md) · 241
- [Servers](docs/catalog/server.md) · 16
- [Tools and libraries](docs/catalog/tool.md) · 47
- [VPNs](docs/catalog/vpn.md) · 12
- [Websites](docs/catalog/web.md) · 1

<!-- END GENERATED: sitemap -->

### Licences

Catalog entries, the changelog, and generated catalog lists are [CC BY 4.0](LICENSE-DATA). Use the attribution “Does It Quantum, https://doesitquantum.com” when reusing the data. Where an entry has `list_credits`, retain the publisher credit, notice, dated source and licence links, and transformation note. The code is [Apache-2.0](LICENSE).
