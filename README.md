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
| 2026-12-09 | [strongSwan](catalog/vpn/strongswan.md) | Signatures | ❓ → 🔶 | Signatures unknown to pq-opt-in: strongSwan 6.2.0 added ML-DSA for X.509 certificates and IKEv2 aut… |
| 2026-12-09 | [GnuPG](catalog/tool/gnupg.md) | Signatures | ❓ → 🔶 | GnuPG 2.5.25 adds ML-DSA signing/verification and ML-KEM&#43;ECC encryption to gpgsm; signatures unknow… |
| 2026-12-09 | [Google Chrome](catalog/tool/chrome.md) | Signatures | ❓ → 🔶 | Chrome 150 added ML-DSA certificate and TLS signature support for private PKI trust anchors &#40;signat… |
| 2026-12-09 | [1Password](catalog/tool/1password.md) | Signatures | ❓ → ❌ | Signatures unknown -&#62; not-pq for the web-app TLS headline scope &#40;no public PQ CAs&#41;; record ML-DSA p… |
| 2026-12-09 | [Apache Tomcat](catalog/server/tomcat.md) | Signatures | ❓ → 🔶 | Signatures unknown to pq-opt-in: Tomcat 11.0.12 selects certificates of type MLDSA for TLS 1.3 clie… |
| 2026-12-09 | [Envoy](catalog/server/envoy.md) | Key exchange | 🔶 → ✅ | Key exchange pq-opt-in to pq-default: Envoy 1.40.0 added X25519MLKEM768 to the default ECDH curves … |
| 2026-12-09 | [Sui](catalog/crypto/sui.md) | Signatures | ❌ → 🔶 | Sui mainnet protocol version 145 accepts optional ML-DSA-65 account signatures. |
| 2026-12-09 | [Cloud VPN IKE groups](catalog/cloud/gcp/gcp-vpn.md) | Key exchange | ❌ → 🔶 | gcloud 595.0.0 adds preview flags for extra ML-KEM key exchanges when creating Cloud VPN tunnels. T… |
| 2026-12-09 | [RDS for MySQL client TLS](catalog/cloud/aws/aws-rds-mysql.md) | Key exchange | ✅ → 🔶 | AWS lists RDS for MySQL as opt-in. Upgrade the engine to at least 8.4.11 and use a compatible TLS c… |
| 2026-12-09 | [Aurora MySQL client TLS](catalog/cloud/aws/aws-aurora-mysql.md) | Key exchange | ✅ → 🔶 | AWS lists Aurora MySQL as opt-in. Upgrade the engine to at least 8.4.8 and use a compatible TLS cli… |
| 2026-12-08 | [ssh-key](catalog/crates/ssh-key.md) | Signatures | ❌ → 🔶 | ssh-key 0.7.0 adds two feature-gated ML-DSA composite signature algorithms. |
| 2026-12-04 | [go-jose](catalog/go/github.com/go-jose/go-jose.md) | Signatures | ❌ → 🔶 | The product headline now uses the latest cataloged module release. |
| 2026-12-04 | [Rust](catalog/runtime/rust.md) | Key exchange | ➖ → ❌ | Recorded the product&#39;s own network operation under the updated applicability rule. |
| 2026-12-04 | [Node.js node:http](catalog/server/node-http.md) | Key exchange | ➖ → ❌ | Recorded the product&#39;s own network operation under the updated applicability rule. |
| 2026-12-04 | [ExpressRoute Direct physical link](catalog/cloud/azure/azure-expressroute.md) | Key exchange | ➖ → ❌ | Recorded the product&#39;s own network operation under the updated applicability rule. |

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
| [1Password](catalog/tool/1password.md) | ✅ | ✅ | ❌ | Web-app TLS uses hybrid ML-KEM with classical certificates;… |
| [age](catalog/tool/age.md) | ✅ | ✅ | ➖ | Use age-inspect to check existing ciphertext and re-encrypt… |
| [Bitwarden](catalog/tool/bitwarden.md) | ❌ | ❌ | ✅ | Check the account encryption version when evaluating vault … |
| [Brave Browser](catalog/tool/brave.md) | ✅ | ✅ | ❓ | Check the embedded Chromium revision and the negotiated gro… |
| [Google Chrome](catalog/tool/chrome.md) | ✅ | ✅ | 🔶 | Check the TLS group separately from the browser’s certifica… |
| [curl / libcurl](catalog/tool/curl.md) | 🟠 | 🟠 | ❓ | Read curl -V to identify the TLS backend before assigning a… |
| [Microsoft Edge](catalog/tool/edge.md) | ✅ | ✅ | ❓ | Check Edge policy and version independently of the Windows … |
| [Ente Photos &#40;album casting&#41;](catalog/tool/ente-cast.md) | ✅ | ✅ | ❓ | When you cast an album, updated Ente software automatically… |
| [Mozilla Firefox](catalog/tool/firefox.md) | ✅ | ✅ | ❓ | Check the Firefox version, platform and transport. |
| [Git &#40;HTTPS transport&#41;](catalog/tool/git.md) | ❓ | ❓ | ❓ | Distinguish HTTPS from SSH remotes and commit signatures. |
| [GnuPG](catalog/tool/gnupg.md) | 🔶 | 🔶 | 🔶 | Check the actual recipient subkey and OpenPGP profile. |
| [OpenSSH client](catalog/tool/openssh-client.md) | ✅ | ✅ | 🔶 | Check both the selected host key algorithm and the SSH key … |
| [PuTTY](catalog/tool/putty.md) | ✅ | ✅ | ❌ | Check the saved session’s SSH key-exchange order. |
| [Safari](catalog/tool/safari.md) | ✅ | ✅ | ❓ | Check the underlying OS when Safari and macOS carry differe… |
| [Tectia SSH Client &#40;Quantum Safe Edition&#41;](catalog/tool/tectia-quantum-safe-client.md) | ✅ | ✅ | ❓ | The Quantum Safe Edition client ranks hybrid exchanges ahea… |
| [Termius](catalog/tool/termius.md) | ✅ | ✅ | 🔶 | Termius automatically negotiates hybrid SSH key exchange wi… |
| [GNU Wget](catalog/tool/wget.md) | ❓ | ❓ | ❓ | Read wget --version and check the linked TLS library. |
| [WinSCP &#40;SFTP and SCP&#41;](catalog/tool/winscp.md) | ✅ | ✅ | ❌ | In a new SSH session, WinSCP prefers a hybrid key exchange … |
| [YubiKey](catalog/tool/yubikey.md) | ❌ | ❌ | ❌ | Check the device generation and PIV or FIDO application bef… |
| [ExpressVPN &#40;Lightway and WireGuard&#41;](catalog/vpn/expressvpn.md) | ✅ | ✅ | ❓ | ExpressVPN uses hybrid key exchange for device-to-server tu… |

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
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | The crate implements HTTP/2 over a transport supplied by it… |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [mcp](catalog/pypi/mcp.md) | ❓ | ❓ | ❓ | The MCP SDK supports network connections over streamable HT… |
| [signet](catalog/rubygems/signet.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [net-protocol](catalog/rubygems/net-protocol.md) | ❓ | ❓ | ❓ | The package supplies shared socket I/O and TLS helpers to n… |
| [net-smtp](catalog/rubygems/net-smtp.md) | ❓ | ❓ | ❓ | SMTP client that opens connections; STARTTLS/SMTPS via Ruby… |
| [googleauth](catalog/rubygems/googleauth.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [pynacl](catalog/pypi/pynacl.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [pyopenssl](catalog/pypi/pyopenssl.md) | ✅ | ✅ | ❓ | Check the recorded algorithm, minimum version and provider … |
| [psycopg-binary](catalog/pypi/psycopg-binary.md) | ❓ | ❓ | ❓ | C optimisation package for psycopg 3 bundling libpq, which … |
| [byebug](catalog/rubygems/byebug.md) | ❓ | ❓ | ❓ | Debugger that also offers a remote debugging server/client … |
| [rubygems-update](catalog/rubygems/rubygems-update.md) | ❓ | ❓ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [net-ssh](catalog/rubygems/net-ssh.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [hf-xet](catalog/pypi/hf-xet.md) | ❓ | ❓ | ❓ | The package uploads and downloads data from Hugging Face Xe… |
| [github.com/dgrijalva/jwt-go](catalog/go/github.com/dgrijalva/jwt-go.md) | ❌ | ➖ | ❌ | Check JWT signature algorithm selection where this dependen… |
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
| [github.com/docker/distribution](catalog/go/github.com/docker/distribution.md) | ❓ | ❓ | ❓ | The module includes an HTTP registry server and a client fo… |
| [github.com/Azure/go-autorest](catalog/go/github.com/Azure/go-autorest.md) | ❓ | ❓ | ❓ | The client sends requests for Azure SDKs using Go HTTP tran… |
| [prompt-toolkit](catalog/pypi/prompt-toolkit.md) | ❓ | ❓ | ❓ | The package can serve terminal applications over Telnet or … |
| [pymysql](catalog/pypi/pymysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [authlib](catalog/pypi/authlib.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [paramiko](catalog/pypi/paramiko.md) | ✅ | ✅ | ❌ | Check the recorded algorithm, minimum version and provider … |
| [joserfc](catalog/pypi/joserfc.md) | ❓ | ❓ | ❌ | Review the package’s key exchange and signature paths where… |
| [eventmachine](catalog/rubygems/eventmachine.md) | ❓ | ❓ | ❓ | Event-driven network engine; its start&#95;tls integrates OpenS… |
| [uv](catalog/pypi/uv.md) | ❓ | ❓ | ❓ | The package manager downloads packages and Python builds fr… |
| [net-http](catalog/rubygems/net-http.md) | ❓ | ❓ | ❓ | Check Ruby OpenSSL for the effective algorithms. |
| [nodeenv](catalog/pypi/nodeenv.md) | ❓ | ❓ | ❓ | Downloads Node.js distributions from nodejs.org over HTTPS … |
| [aws-lc-rs](catalog/crates/aws-lc-rs.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [reqwest](catalog/crates/reqwest.md) | 🟠 | 🟠 | ❓ | Check rustls or native-tls depending on version and feature… |
| [websocket-client](catalog/pypi/websocket-client.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [github.com/gomodule/redigo](catalog/go/github.com/gomodule/redigo.md) | ❓ | ❓ | ❓ | Redis client; optional TLS via crypto/tls. |
| [prometheus-client](catalog/pypi/prometheus-client.md) | ❓ | ❓ | ❓ | The package runs a metrics HTTP server and can send metrics… |
| [github.com/hashicorp/go-retryablehttp](catalog/go/github.com/hashicorp/go-retryablehttp.md) | ❓ | ❓ | ❓ | HTTP client with retries; TLS via net/http and crypto/tls. |
| [golang-jwt](catalog/go/github.com/golang-jwt/jwt.md) | ❌ | ➖ | ❌ | Check JWT signature algorithm selection where this dependen… |
| [google-cloud-storage](catalog/pypi/google-cloud-storage.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [p256](catalog/crates/p256.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [p384](catalog/crates/p384.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [pycryptodome](catalog/pypi/pycryptodome.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [OpenSSL](catalog/tool/openssl.md) | ✅ | ✅ | 🔶 | Check the active providers and group list when an applicati… |
| [github.com/valyala/fasthttp](catalog/go/github.com/valyala/fasthttp.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [ml-kem](catalog/crates/ml-kem.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [p521](catalog/crates/p521.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [rsa](catalog/crates/rsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [openssl](catalog/rubygems/openssl.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ed25519-dalek](catalog/crates/ed25519-dalek.md) | ❌ | ➖ | ❌ | Check Ed25519 where this dependency is used. |
| [x25519-dalek](catalog/crates/x25519-dalek.md) | ❌ | ❌ | ➖ | Check X25519 where this dependency is used. |
| [github.com/coreos/etcd](catalog/go/github.com/coreos/etcd.md) | ❓ | ❓ | ❓ | The legacy etcd module includes the server and its TLS tran… |
| [github.com/btcsuite/btcd/btcec/v2](catalog/go/github.com/btcsuite/btcd/btcec/v2.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [ml-dsa](catalog/crates/ml-dsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ecdsa](catalog/pypi/ecdsa.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [github.com/ethereum/go-ethereum](catalog/go/github.com/ethereum/go-ethereum.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [openssl](catalog/crates/openssl.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [x-wing](catalog/crates/x-wing.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [github.com/cloudflare/circl](catalog/go/github.com/cloudflare/circl.md) | 🔶 | 🔶 | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [github.com/nats-io/nats.go](catalog/go/github.com/nats-io/nats.go.md) | ❓ | ❓ | ❓ | NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth s… |
| [json-jwt](catalog/rubygems/json-jwt.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [github.com/go-git/go-git/v5](catalog/go/github.com/go-git/go-git/v5.md) | ❓ | ❓ | ❓ | The package clones and pushes repositories over HTTPS, SSH … |
| [hpke](catalog/crates/hpke.md) | 🔶 | 🔶 | ➖ | Check the recorded algorithm, minimum version and provider … |
| [slh-dsa](catalog/crates/slh-dsa.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [ssh-key](catalog/crates/ssh-key.md) | 🔶 | ➖ | 🔶 | Version 0.7.0 supports opt-in composite ML-DSA signatures f… |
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
| [Linear GraphQL API TLS](catalog/cloud/linear-api.md) | 🟠 | 🟠 | ❓ | Linear&#39;s GraphQL API accepted hybrid key exchange in a date… |
| [Netlify-managed HTTPS](catalog/cloud/netlify.md) | ❓ | ❓ | ❌ | Use the managed certificate and check the negotiated key ex… |
| [npm public registry TLS and registry package signatures](catalog/cloud/npm.md) | ❓ | ❓ | 🟠 | npm documents classical ECDSA package signatures. The regis… |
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
| [libsecp256k1](catalog/crypto/libsecp256k1.md) | ❌ | ❌ | ❌ | libsecp256k1 implements secp256k1 ECDSA and offers modules … |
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
| [Alpine Linux](catalog/os/alpine.md) | ✅ | ✅ | 🔶 | The x86&#95;64 main repository pairs OpenSSL 3.5.10-r0 with Ope… |
| [Amazon Linux](catalog/os/amazon-linux.md) | 🔶 | 🔶 | 🔶 | The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 w… |
| [Android](catalog/os/android.md) | 🟠 | 🟠 | ❓ | Check the installed Conscrypt module and the TLS provider t… |
| [Arch Linux](catalog/os/arch-linux.md) | ✅ | ✅ | 🔶 | The rolling x86&#95;64 core repository pairs OpenSSL 4.1.1-1 wi… |
| [Debian](catalog/os/debian.md) | ✅ | ✅ | 🔶 | The release package index pairs OpenSSL 3.5.10-1&#126;deb13u1 wi… |
| [Fedora Linux](catalog/os/fedora.md) | ✅ | ✅ | 🔶 | The stable package index pairs OpenSSL 4.0.3-1.fc45 with Op… |
| [iOS](catalog/os/ios.md) | ✅ | ✅ | ❓ | Check system TLS separately from iMessage PQ3 and third-par… |
| [macOS](catalog/os/macos.md) | ✅ | ✅ | ❓ | Check system TLS separately from iMessage PQ3 and third-par… |
| [Omarchy](catalog/os/omarchy.md) | ✅ | ✅ | 🔶 | On Omarchy 4.5.0, OpenSSL and OpenSSH prefer hybrid key exc… |
| [Red Hat Enterprise Linux](catalog/os/rhel.md) | ✅ | ✅ | 🔶 | Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with … |
| [Rocky Linux](catalog/os/rocky.md) | ✅ | ✅ | 🔶 | The BaseOS x86&#95;64 index pairs OpenSSL 3.5.9 with OpenSSH 9.… |
| [Ubuntu](catalog/os/ubuntu.md) | ✅ | ✅ | 🔶 | The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSS… |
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
| [Go](catalog/runtime/go.md) | ✅ | ✅ | 🔶 | Read the toolchain version in the running Go binary. |
| [Java &#40;OpenJDK / SunJSSE&#41;](catalog/runtime/java.md) | ✅ | ✅ | 🔶 | Check the JSSE provider, named groups and JDK update line. |
| [Node.js](catalog/runtime/nodejs.md) | ✅ | ✅ | 🔶 | Check process.versions.openssl for the node:tls and node:ht… |
| [PHP OpenSSL streams](catalog/runtime/php.md) | ✅ | ✅ | 🔶 | Check the OpenSSL library reported by the PHP installation … |
| [Python ssl &#40;CPython&#41;](catalog/runtime/python.md) | ✅ | ✅ | 🔶 | Read ssl.OPENSSL&#95;VERSION in the exact Python interpreter se… |
| [Ruby / OpenSSL](catalog/runtime/ruby.md) | ✅ | ✅ | 🔶 | Check the Ruby/OpenSSL gem and the loaded SSL library. |
| [Rust](catalog/runtime/rust.md) | ❌ | ❌ | ➖ | Inspect Cargo.lock and enabled features to identify which T… |
| [Apache HTTP Server](catalog/server/apache-httpd.md) | ✅ | ✅ | 🔶 | Check the OpenSSL linked to mod&#95;ssl and any SSLOpenSSLConfC… |
| [Caddy](catalog/server/caddy.md) | ✅ | ✅ | ❓ | Use the stock curve list and check the Go version in custom… |
| [Dovecot](catalog/server/dovecot.md) | ✅ | ✅ | 🔶 | Check the library and the effective ssl&#95;curve&#95;list for IMAP… |
| [Dropbear SSH](catalog/server/dropbear.md) | ✅ | ✅ | ❌ | Verify that the embedded vendor kept the upstream build opt… |
| [Envoy](catalog/server/envoy.md) | ✅ | ✅ | ❓ | Envoy 1.40.0 and later offer X25519MLKEM768 hybrid key exch… |
| [FrankenPHP](catalog/server/frankenphp.md) | ✅ | ✅ | ❓ | When FrankenPHP terminates HTTPS itself, its bundled Caddy … |
| [HAProxy](catalog/server/haproxy.md) | 🔶 | 🔶 | ❓ | Verify the package flavor and both frontend and backend TLS… |
| [IIS](catalog/server/iis.md) | 🔶 | 🔶 | 🔶 | Check the Windows build, Schannel policy and HTTP.sys certi… |
| [lighttpd](catalog/server/lighttpd.md) | ✅ | ✅ | 🔶 | Determine which lighttpd TLS module handles the connection. |
| [nginx](catalog/server/nginx.md) | ✅ | ✅ | 🔶 | Check the nginx build and the ssl&#95;ecdh&#95;curve setting. |
| [Node.js node:http](catalog/server/node-http.md) | ❌ | ❌ | ➖ | Use node:https or inspect the proxy that terminates TLS. |
| [OpenSSH sshd](catalog/server/openssh-sshd.md) | ✅ | ✅ | 🔶 | Check the host key actually negotiated as well as KexAlgori… |
| [Postfix](catalog/server/postfix.md) | ✅ | ✅ | 🔶 | For SMTP, inspect inbound and outbound STARTTLS separately. |
| [Tectia SSH Server &#40;Quantum Safe Edition&#41;](catalog/server/tectia-quantum-safe.md) | ✅ | ✅ | ❌ | New Tectia Quantum Safe Edition server installations enable… |
| [Apache Tomcat](catalog/server/tomcat.md) | ✅ | ✅ | 🔶 | Check the connector implementation and the JDK or OpenSSL i… |
| [Traefik](catalog/server/traefik.md) | ✅ | ✅ | ❓ | Check both the bundled Go version and the TLS options on th… |
| [1Password](catalog/tool/1password.md) | ✅ | ✅ | ❌ | Web-app TLS uses hybrid ML-KEM with classical certificates;… |
| [age](catalog/tool/age.md) | ✅ | ✅ | ➖ | Use age-inspect to check existing ciphertext and re-encrypt… |
| [AWS-LC](catalog/tool/aws-lc.md) | ✅ | ✅ | 🔶 | Check the consuming TLS stack for an explicit group list. |
| [Bitwarden](catalog/tool/bitwarden.md) | ❌ | ❌ | ✅ | Check the account encryption version when evaluating vault … |
| [BoringSSL](catalog/tool/boringssl.md) | ✅ | ✅ | 🔶 | Identify the application’s pinned BoringSSL revision and gr… |
| [Botan](catalog/tool/botan.md) | ✅ | ✅ | 🔶 | Botan enables hybrid key exchange in its default TLS client… |
| [Bouncy Castle &#40;Java&#41;](catalog/tool/bouncy-castle.md) | ✅ | ✅ | 🔶 | Identify the installed Bouncy Castle provider and distingui… |
| [Brave Browser](catalog/tool/brave.md) | ✅ | ✅ | ❓ | Check the embedded Chromium revision and the negotiated gro… |
| [Google Chrome](catalog/tool/chrome.md) | ✅ | ✅ | 🔶 | Check the TLS group separately from the browser’s certifica… |
| [curl / libcurl](catalog/tool/curl.md) | 🟠 | 🟠 | ❓ | Read curl -V to identify the TLS backend before assigning a… |
| [DNSSEC](catalog/tool/dnssec.md) | 🔶 | ➖ | 🔶 | Verify the zone algorithm and the validating resolver’s sup… |
| [Does It Quantum CLI](catalog/tool/does-it-quantum-cli.md) | ❌ | ❌ | ➖ | The CLI scans local files and can observe the algorithms a … |
| [Microsoft Edge](catalog/tool/edge.md) | ✅ | ✅ | ❓ | Check Edge policy and version independently of the Windows … |
| [Ente Photos &#40;album casting&#41;](catalog/tool/ente-cast.md) | ✅ | ✅ | ❓ | When you cast an album, updated Ente software automatically… |
| [Mozilla Firefox](catalog/tool/firefox.md) | ✅ | ✅ | ❓ | Check the Firefox version, platform and transport. |
| [Git &#40;HTTPS transport&#41;](catalog/tool/git.md) | ❓ | ❓ | ❓ | Distinguish HTTPS from SSH remotes and commit signatures. |
| [GnuPG](catalog/tool/gnupg.md) | 🔶 | 🔶 | 🔶 | Check the actual recipient subkey and OpenPGP profile. |
| [I2P &#40;Java router&#41;](catalog/tool/i2p.md) | ✅ | ✅ | ❓ | I2P enables post-quantum key agreement for compatible desti… |
| [i2pd &#40;C&#43;&#43; I2P router&#41;](catalog/tool/i2pd.md) | ✅ | ✅ | ❌ | i2pd enables hybrid end-to-end encryption between compatibl… |
| [JWT / JOSE](catalog/tool/jwt-jose.md) | ❓ | ❓ | 🔶 | Check the JWS algorithm allowlist and the JWE key-managemen… |
| [liboqs](catalog/tool/liboqs.md) | 🔶 | 🔶 | 🔶 | Choose the algorithm and check the integration that puts it… |
| [LibreSSL](catalog/tool/libressl.md) | ✅ | ✅ | ❓ | Check whether the application uses libtls or configures lib… |
| [libsodium](catalog/tool/libsodium.md) | 🔶 | 🔶 | ❌ | Changing the libsodium version alone does not change the cr… |
| [libssh](catalog/tool/libssh.md) | ✅ | ✅ | ❌ | libssh 0.12.0 prefers hybrid post-quantum key exchange when… |
| [Mbed TLS](catalog/tool/mbedtls.md) | ❓ | ❓ | 🔶 | Distinguish firmware verification from TLS certificate auth… |
| [Network.framework / URLSession](catalog/tool/network-framework.md) | ✅ | ✅ | ❓ | Use Apple’s system networking APIs on the 26 releases. |
| [NSS](catalog/tool/nss.md) | ✅ | ✅ | 🔶 | Check NSS defaults separately from Firefox preferences. |
| [OpenPGP](catalog/tool/openpgp.md) | 🔶 | 🔶 | 🔶 | Choose a supported PQ recipient key and signing key separat… |
| [OpenSSH client](catalog/tool/openssh-client.md) | ✅ | ✅ | 🔶 | Check both the selected host key algorithm and the SSH key … |
| [Google Play App Signing &#40;new apps&#41;](catalog/tool/play-app-signing.md) | ✅ | ➖ | ✅ | Google Play automatically signs new apps with a hybrid key.… |
| [PuTTY](catalog/tool/putty.md) | ✅ | ✅ | ❌ | Check the saved session’s SSH key-exchange order. |
| [QUIC / HTTP/3](catalog/tool/quic-http3.md) | 🔶 | 🔶 | 🔶 | Check the QUIC TLS handshake separately from an HTTPS conne… |
| [Rosenpass](catalog/tool/rosenpass.md) | ✅ | ✅ | ➖ | The Rosenpass daemon runs a post-quantum authenticated key … |
| [Safari](catalog/tool/safari.md) | ✅ | ✅ | ❓ | Check the underlying OS when Safari and macOS carry differe… |
| [Schannel](catalog/tool/schannel.md) | 🔶 | 🔶 | 🔶 | Check Windows servicing level and the supported-groups poli… |
| [Secure Transport](catalog/tool/secure-transport.md) | ❌ | ❌ | ❓ | Migrate legacy Secure Transport clients to Network.framewor… |
| [S/MIME](catalog/tool/smime.md) | 🔶 | 🔶 | 🔶 | Check the algorithms in the recipient certificate and signe… |
| [SSH](catalog/tool/ssh.md) | ✅ | ✅ | 🔶 | OpenSSH offers hybrid SSH key exchange by default from 9.0.… |
| [Tectia SSH Client &#40;Quantum Safe Edition&#41;](catalog/tool/tectia-quantum-safe-client.md) | ✅ | ✅ | ❓ | The Quantum Safe Edition client ranks hybrid exchanges ahea… |
| [Termius](catalog/tool/termius.md) | ✅ | ✅ | 🔶 | Termius automatically negotiates hybrid SSH key exchange wi… |
| [TLS](catalog/tool/tls.md) | 🔶 | 🔶 | 🔶 | Check the negotiated group and certificate authentication s… |
| [WebAuthn / passkeys](catalog/tool/webauthn.md) | 🔶 | ➖ | 🔶 | Inspect the algorithm on the registered credential. |
| [GNU Wget](catalog/tool/wget.md) | ❓ | ❓ | ❓ | Read wget --version and check the linked TLS library. |
| [WinSCP &#40;SFTP and SCP&#41;](catalog/tool/winscp.md) | ✅ | ✅ | ❌ | In a new SSH session, WinSCP prefers a hybrid key exchange … |
| [wolfSSL](catalog/tool/wolfssl.md) | ✅ | ✅ | 🔶 | Check the configure options used for the embedded build. |
| [YubiKey](catalog/tool/yubikey.md) | ❌ | ❌ | ❌ | Check the device generation and PIV or FIDO application bef… |
| [ExpressVPN &#40;Lightway and WireGuard&#41;](catalog/vpn/expressvpn.md) | ✅ | ✅ | ❓ | ExpressVPN uses hybrid key exchange for device-to-server tu… |
| [IPsec / IKEv2](catalog/vpn/ikev2.md) | 🔶 | 🔶 | ❓ | Select compatible additional key exchanges at both VPN gate… |
| [IVPN &#40;WireGuard&#41;](catalog/vpn/ivpn.md) | ✅ | ✅ | ❓ | The official IVPN apps automatically exchange a post-quantu… |
| [Mullvad VPN](catalog/vpn/mullvad.md) | ✅ | ✅ | ➖ | Official Mullvad apps use a post-quantum key exchange by de… |
| [OpenVPN](catalog/vpn/openvpn.md) | ✅ | ✅ | 🔶 | Inspect the control-channel TLS group and the library used … |
| [Secria VPN](catalog/vpn/secria-vpn.md) | ✅ | ✅ | ❓ | Secria reports that each connection from its VPN app adds a… |
| [strongSwan](catalog/vpn/strongswan.md) | 🔶 | 🔶 | 🔶 | strongSwan supports ML-KEM in IKEv2 since 6.0.0 and ML-DSA … |
| [Surfshark VPN &#40;Dausos&#41;](catalog/vpn/surfshark-dausos.md) | ✅ | ✅ | ✅ | Dausos uses hybrid key exchange and post-quantum server aut… |
| [Surfshark VPN &#40;WireGuard on iOS and macOS&#41;](catalog/vpn/surfshark-wireguard.md) | ✅ | ✅ | ✅ | Surfshark reports that its WireGuard connections on iOS and… |
| [Tailscale](catalog/vpn/tailscale.md) | ✅ | ✅ | ❌ | Tailscale reports that v1.106.3 uses ML-KEM-768 by default … |
| [WireGuard](catalog/vpn/wireguard.md) | ❌ | ❌ | ➖ | A securely provisioned 256-bit PSK supplements the stock Cu… |
| [WireGuard protocol](catalog/vpn/wireguard-protocol.md) | ❌ | ❌ | ➖ | An optional strong preshared key protects recorded traffic … |
| [axios](catalog/npm/axios.md) | ❓ | ❓ | ❓ | Check Node.js HTTPS agents or browser TLS for the effective… |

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
| [syn](catalog/crates/syn.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [packaging](catalog/pypi/packaging.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/text](catalog/go/golang.org/x/text.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/stretchr/testify](catalog/go/github.com/stretchr/testify.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [golang.org/x/net](catalog/go/golang.org/x/net.md) | ❓ | ❓ | ❓ | Check Go crypto/tls in HTTP/2 and other network packages fo… |
| [idna](catalog/pypi/idna.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [quote](catalog/crates/quote.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [proc-macro2](catalog/crates/proc-macro2.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/google/go-cmp](catalog/go/github.com/google/go-cmp.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pyyaml](catalog/pypi/pyyaml.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [certifi](catalog/pypi/certifi.md) | ➖ | ➖ | ➖ | This product supplies types, interfaces or data for other s… |
| [urllib3](catalog/pypi/urllib3.md) | ❓ | ❓ | ❓ | Check Python ssl and linked OpenSSL for the effective algor… |
| [serde](catalog/crates/serde.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [serde&#95;derive](catalog/crates/serde_derive.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pluggy](catalog/pypi/pluggy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pytest](catalog/pypi/pytest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [charset-normalizer](catalog/pypi/charset-normalizer.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pygments](catalog/pypi/pygments.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [libc](catalog/crates/libc.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [virtualenv](catalog/pypi/virtualenv.md) | ❓ | ❓ | ❓ | The tool can download updated seed wheels from PyPI. |
| [setuptools](catalog/pypi/setuptools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [numpy](catalog/pypi/numpy.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/tools](catalog/go/golang.org/x/tools.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [attrs](catalog/pypi/attrs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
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
| [activesupport](catalog/rubygems/activesupport.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [click](catalog/pypi/click.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [golang.org/x/term](catalog/go/golang.org/x/term.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [unicode-ident](catalog/crates/unicode-ident.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [windows-sys](catalog/crates/windows-sys.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [dnspython](catalog/pypi/dnspython.md) | ❓ | ❓ | ❓ | The package makes DNS queries over UDP, TCP, TLS, HTTPS and… |
| [rack](catalog/rubygems/rack.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [distlib](catalog/pypi/distlib.md) | ❓ | ❓ | ❓ | The package queries package indexes and can upload distribu… |
| [github.com/cespare/xxhash/v2](catalog/go/github.com/cespare/xxhash/v2.md) | ➖ | ➖ | ➖ | The package computes noncryptographic xxHash digests locall… |
| [tzinfo](catalog/rubygems/tzinfo.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [log](catalog/crates/log.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [pip](catalog/pypi/pip.md) | ❓ | ❓ | ❓ | Check vendored requests and Python ssl for the effective al… |
| [rustls](catalog/crates/rustls.md) | ✅ | ✅ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [pycparser](catalog/pypi/pycparser.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [minitest](catalog/rubygems/minitest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [filelock](catalog/pypi/filelock.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [h2 &#40;Python&#41;](catalog/pypi/h2.md) | ❓ | ❓ | ❓ | The package implements HTTP/2 using a transport provided by… |
| [python-dateutil](catalog/pypi/python-dateutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [hashbrown](catalog/crates/hashbrown.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/go-logr/logr](catalog/go/github.com/go-logr/logr.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google.golang.org/grpc](catalog/go/google.golang.org/grpc.md) | 🔶 | 🔶 | ❓ | Check Go crypto/tls or configured transport credentials for… |
| [memchr](catalog/crates/memchr.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [nokogiri](catalog/rubygems/nokogiri.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/go-sql-driver/mysql](catalog/go/github.com/go-sql-driver/mysql.md) | ❌ | ❌ | ❓ | Review the package’s key exchange and signature paths where… |
| [tzdata](catalog/pypi/tzdata.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [ruff](catalog/pypi/ruff.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [anyio](catalog/pypi/anyio.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [rustls-webpki](catalog/crates/rustls-webpki.md) | 🔶 | ➖ | 🔶 | Check the recorded algorithm, minimum version and provider … |
| [markupsafe](catalog/pypi/markupsafe.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [pathspec](catalog/pypi/pathspec.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [jinja2](catalog/pypi/jinja2.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [faraday](catalog/rubygems/faraday.md) | ❓ | ❓ | ❓ | Check configured Faraday adapter, usually net-http for the … |
| [platformdirs](catalog/pypi/platformdirs.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [drb](catalog/rubygems/drb.md) | ❓ | ❓ | ❓ | Distributed Ruby objects over TCP/UNIX sockets, with drb/ss… |
| [rake](catalog/rubygems/rake.md) | ➖ | ➖ | ➖ | This tool helps compile or package software during a build. |
| [hyper](catalog/crates/hyper.md) | 🟠 | 🟠 | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/spf13/pflag](catalog/go/github.com/spf13/pflag.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [cloud.google.com/go/compute/metadata](catalog/go/cloud.google.com/go/compute/metadata.md) | ❓ | ❓ | ❓ | The metadata client sends HTTP requests to the Compute Engi… |
| [bitflags](catalog/crates/bitflags.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/stretchr/objx](catalog/go/github.com/stretchr/objx.md) | ➖ | ➖ | ➖ | The package accesses and transforms nested maps and JSON da… |
| [indexmap](catalog/crates/indexmap.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [ring](catalog/crates/ring.md) | ❌ | ❌ | ❌ | Review the package’s key exchange and signature paths where… |
| [rand](catalog/crates/rand.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [h11](catalog/pypi/h11.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [psutil](catalog/pypi/psutil.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [coverage](catalog/pypi/coverage.md) | ➖ | ➖ | ➖ | Code coverage measurement and reporting; local test tooling. |
| [once&#95;cell](catalog/crates/once_cell.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [smallvec](catalog/crates/smallvec.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [golang.org/x/time](catalog/go/golang.org/x/time.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [connection&#95;pool](catalog/rubygems/connection_pool.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [werkzeug](catalog/pypi/werkzeug.md) | ❓ | ❓ | ❓ | The development server listens for HTTP requests and suppor… |
| [parking&#95;lot&#95;core](catalog/crates/parking_lot_core.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [base64](catalog/rubygems/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [google-api-core](catalog/pypi/google-api-core.md) | ❓ | ❓ | ❓ | The documented interface implements a network client, netwo… |
| [psycopg2-binary](catalog/pypi/psycopg2-binary.md) | ❓ | ❓ | ❓ | PostgreSQL adapter whose bundled libpq connects to servers;… |
| [github.com/json-iterator/go](catalog/go/github.com/json-iterator/go.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [serde&#95;core](catalog/crates/serde_core.md) | ➖ | ➖ | ➖ | Serde serialization traits only; pure computation. |
| [pillow](catalog/pypi/pillow.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/mattn/go-isatty](catalog/go/github.com/mattn/go-isatty.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [block-buffer](catalog/crates/block-buffer.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [lxml](catalog/pypi/lxml.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [digest](catalog/crates/digest.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [racc](catalog/rubygems/racc.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [python-dotenv](catalog/pypi/python-dotenv.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [itoa](catalog/crates/itoa.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [golang.org/x/mod](catalog/go/golang.org/x/mod.md) | ➖ | ➖ | ➖ | The module provides local Go module tooling and can verify … |
| [pydantic](catalog/pypi/pydantic.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [github.com/klauspost/compress](catalog/go/github.com/klauspost/compress.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [uvloop](catalog/pypi/uvloop.md) | ❓ | ❓ | ❓ | The event loop implements TCP and UDP transports using libu… |
| [pydantic-core](catalog/pypi/pydantic-core.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/modern-go/reflect2](catalog/go/github.com/modern-go/reflect2.md) | ➖ | ➖ | ➖ | The package provides in-process reflection helpers. |
| [github.com/pmezard/go-difflib](catalog/go/github.com/pmezard/go-difflib.md) | ➖ | ➖ | ➖ | The package computes and formats local sequence diffs. |
| [opentelemetry-api](catalog/pypi/opentelemetry-api.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [typing-inspection](catalog/pypi/typing-inspection.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [h2](catalog/crates/h2.md) | ❓ | ❓ | ❓ | The crate implements HTTP/2 over a transport supplied by it… |
| [protobuf](catalog/pypi/protobuf.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [importlib-metadata](catalog/pypi/importlib-metadata.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [builder](catalog/rubygems/builder.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [net-imap](catalog/rubygems/net-imap.md) | ❓ | ❓ | ❓ | IMAP client that opens connections; TLS via Ruby&#39;s openssl … |
| [aiohttp](catalog/pypi/aiohttp.md) | ❓ | ❓ | ❓ | Check asyncio and Python ssl for the effective algorithms. |
| [pin-project-lite](catalog/crates/pin-project-lite.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [ms](catalog/npm/ms.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [logger](catalog/rubygems/logger.md) | ➖ | ➖ | ➖ | The documented scope is local or type-only and supplies no … |
| [annotated-types](catalog/pypi/annotated-types.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [yarl](catalog/pypi/yarl.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [wheel](catalog/pypi/wheel.md) | ➖ | ➖ | ➖ | Build-time command line tool for manipulating wheel archive… |
| [colorama](catalog/pypi/colorama.md) | ➖ | ➖ | ➖ | Cross-platform ANSI terminal colour output. |
| [aws-eventstream](catalog/rubygems/aws-eventstream.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [rack-test](catalog/rubygems/rack-test.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [github.com/mattn/go-colorable](catalog/go/github.com/mattn/go-colorable.md) | ➖ | ➖ | ➖ | Coloured console writer for Windows. |
| [bigdecimal](catalog/rubygems/bigdecimal.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [actionpack](catalog/rubygems/actionpack.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [faraday-net&#95;http](catalog/rubygems/faraday-net_http.md) | ❓ | ❓ | ❓ | Check net-http and Ruby OpenSSL for the effective algorithm… |
| [base64](catalog/crates/base64.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [public&#95;suffix](catalog/rubygems/public_suffix.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [botocore](catalog/pypi/botocore.md) | ❓ | ❓ | ❓ | Check urllib3 and Python ssl or a CRT-backed path for the e… |
| [httpx](catalog/pypi/httpx.md) | ❓ | ❓ | ❓ | Check httpcore and Python ssl for the effective algorithms. |
| [cpufeatures](catalog/crates/cpufeatures.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
| [rich](catalog/pypi/rich.md) | 🟠 | ➖ | ➖ | No public-key cryptography in the package’s documented role. |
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
| [mini&#95;portile2](catalog/rubygems/mini_portile2.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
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
| [loofah](catalog/rubygems/loofah.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
| [balanced-match](catalog/npm/balanced-match.md) | ➖ | ➖ | ➖ | The documented operation does not open network connections … |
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
- [Cloud](docs/catalog/cloud.md) · 98
- [Cryptocurrency](docs/catalog/crypto.md) · 34
- [Go](docs/catalog/go.md) · 289
- [Messaging](docs/catalog/messaging.md) · 7
- [npm](docs/catalog/npm.md) · 241
- [Operating systems](docs/catalog/os.md) · 16
- [Python &#40;PyPI&#41;](docs/catalog/pypi.md) · 233
- [RubyGems](docs/catalog/rubygems.md) · 241
- [Runtimes](docs/catalog/runtime.md) · 11
- [Rust &#40;crates.io&#41;](docs/catalog/crates.md) · 241
- [Servers](docs/catalog/server.md) · 16
- [Tools and libraries](docs/catalog/tool.md) · 48
- [VPNs](docs/catalog/vpn.md) · 12
- [Websites](docs/catalog/web.md) · 1

<!-- END GENERATED: sitemap -->

### Licences

Catalog entries, the changelog, and generated catalog lists are [CC BY 4.0](LICENSE-DATA). Use the attribution “Does It Quantum, https://doesitquantum.com” when reusing the data. Where an entry has `list_credits`, retain the publisher credit, notice, dated source and licence links, and transformation note. The code is [Apache-2.0](LICENSE).
