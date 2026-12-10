# Does It Quantum daily digest

UTC window 2026-12-09T04:04:29.000Z to 2026-12-10T04:04:29.000Z

## Status changes

- [k8s.io/code-generator](https://doesitquantum.com/go/k8s.io/code-generator/) · Key exchange · not-applicable → unknown. During code generation, kube\_codegen invokes go install, which can fetch generator modules and dependencies. [Source](https://raw.githubusercontent.com/kubernetes/code-generator/v0.37.4/kube_codegen.sh)
- [k8s.io/code-generator](https://doesitquantum.com/go/k8s.io/code-generator/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/go/k8s.io/code-generator.md)
- [browserslist](https://doesitquantum.com/npm/browserslist/) · Key exchange · not-applicable → unknown. For development, the deprecated update-db option delegates registry lookups to update-browserslist-db. [Source](https://raw.githubusercontent.com/browserslist/browserslist/4.29.6/cli.js)
- [browserslist](https://doesitquantum.com/npm/browserslist/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/npm/browserslist.md)
- [matplotlib](https://doesitquantum.com/pypi/matplotlib/) · Key exchange · not-applicable → unknown. A Matplotlib source build can download FreeType and Qhull when local copies are unavailable. [Source](https://matplotlib.org/stable/install/dependencies.html)
- [matplotlib](https://doesitquantum.com/pypi/matplotlib/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/pypi/matplotlib.md)
- [mypy](https://doesitquantum.com/pypi/mypy/) · Key exchange · not-applicable → unknown. During development, the install-types option invokes pip to retrieve missing type stubs when an index is needed. [Source](https://raw.githubusercontent.com/python/mypy/v2.4.1/mypy/main.py)
- [mypy](https://doesitquantum.com/pypi/mypy/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/pypi/mypy.md)
- [pyarrow](https://doesitquantum.com/pypi/pyarrow/) · Key exchange · not-applicable → unknown. A PyArrow source build can fetch Arrow C++ dependencies, and its runtime filesystem APIs can contact cloud storage. [Source](https://arrow.apache.org/docs/developers/python/building.html)
- [pyarrow](https://doesitquantum.com/pypi/pyarrow/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/pypi/pyarrow.md)
- [pymupdf](https://doesitquantum.com/pypi/pymupdf/) · Key exchange · not-applicable → unknown. A PyMuPDF source build downloads the MuPDF source archive when a local or system copy is unavailable. [Source](https://raw.githubusercontent.com/pymupdf/PyMuPDF/2.2/setup.py)
- [pymupdf](https://doesitquantum.com/pypi/pymupdf/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/pypi/pymupdf.md)
- [mini\_portile2](https://doesitquantum.com/rubygems/mini_portile2/) · Key exchange · not-applicable → unknown. During a build, MiniPortile downloads configured source archives when they are missing locally. [Source](https://raw.githubusercontent.com/flavorjones/mini_portile/v2.8.9/lib/mini_portile2/mini_portile.rb)
- [mini\_portile2](https://doesitquantum.com/rubygems/mini_portile2/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/rubygems/mini_portile2.md)
- [nokogiri](https://doesitquantum.com/rubygems/nokogiri/) · Key exchange · not-applicable → unknown. A Nokogiri source build can fetch libxml2 and libxslt through MiniPortile when source archives are missing. [Source](https://raw.githubusercontent.com/sparklemotion/nokogiri/v1.19.7/ext/nokogiri/extconf.rb)
- [nokogiri](https://doesitquantum.com/rubygems/nokogiri/) · Signatures · not-applicable → unknown. Open authentication review for the documented network path. [Source](https://github.com/ThatGuySam/doesitquantum/blob/main/catalog/rubygems/nokogiri.md)
- [Aurora MySQL client TLS](https://doesitquantum.com/cloud/aws-aurora-mysql/) · Key exchange · pq-default → pq-opt-in. AWS lists Aurora MySQL as opt-in. Upgrade the engine to at least 8.4.8 and use a compatible TLS client. [Source](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/)
- [RDS for MySQL client TLS](https://doesitquantum.com/cloud/aws-rds-mysql/) · Key exchange · pq-default → pq-opt-in. AWS lists RDS for MySQL as opt-in. Upgrade the engine to at least 8.4.11 and use a compatible TLS client. [Source](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/)
- [Cloud VPN IKE groups](https://doesitquantum.com/cloud/gcp-vpn/) · Key exchange · not-pq → pq-opt-in. gcloud 595.0.0 adds preview flags for extra ML-KEM key exchanges when creating Cloud VPN tunnels. The preview needs setup on both IKE peers. [Source](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers)
- [Sui](https://doesitquantum.com/crypto/sui/) · Signatures · not-pq → pq-opt-in. Sui mainnet protocol version 145 accepts optional ML-DSA-65 account signatures. [Source](https://docs.sui.io/develop/transactions/transaction-auth/post-quantum-signatures)
- [Envoy](https://doesitquantum.com/server/envoy/) · Key exchange · pq-opt-in → pq-default. Key exchange pq-opt-in to pq-default: Envoy 1.40.0 added X25519MLKEM768 to the default ECDH curves for both TLS legs. [Source](https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.0/changelogs/1.40.0.yaml)
- [Apache Tomcat](https://doesitquantum.com/server/tomcat/) · Signatures · unknown → pq-opt-in. Signatures unknown to pq-opt-in: Tomcat 11.0.12 selects certificates of type MLDSA for TLS 1.3 clients that offer ML-DSA. [Source](https://tomcat.apache.org/tomcat-11.0-doc/changelog.html)
- [1Password](https://doesitquantum.com/tool/1password/) · Signatures · unknown → not-pq. Signatures unknown -\> not-pq for the web-app TLS headline scope \(no public PQ CAs\); record ML-DSA passkeys since 8.12.44 and the Q1 2027 hybrid ML-DSA SSH target. [Source](https://1password.com/blog/what-nsas-post-quantum-guidance-means-for-1password-customers)
- [Google Chrome](https://doesitquantum.com/tool/chrome/) · Signatures · unknown → pq-opt-in. Chrome 150 added ML-DSA certificate and TLS signature support for private PKI trust anchors \(signatures unknown -\> pq-opt-in\). Cited key-exchange quotes re-checked and still present. [Source](https://googlechrome.github.io/chromerootprogram/cqrp/testing/)
- [GnuPG](https://doesitquantum.com/tool/gnupg/) · Signatures · unknown → pq-opt-in. GnuPG 2.5.25 adds ML-DSA signing/verification and ML-KEM+ECC encryption to gpgsm; signatures unknown -\> pq-opt-in \(gpgsm scope\). Record 2.5.25. [Source](https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000518.html)
- [strongSwan](https://doesitquantum.com/vpn/strongswan/) · Signatures · unknown → pq-opt-in. Signatures unknown to pq-opt-in: strongSwan 6.2.0 added ML-DSA for X.509 certificates and IKEv2 authentication. [Source](https://www.strongswan.org/blog/2026/12/07/strongswan-6.2.0-released.html)

## Counts

- 26 status changes · 7 new flags · 1024 new entries · 120 version bumps · 771 corrections · 0 removals · 63 TLS observations

## New flags

- [Linear GraphQL API TLS](https://doesitquantum.com/cloud/linear-api/) · review · upgrade-candidate. api.linear.app selected X25519MLKEM768 in the mixed early TLS probe. The probe ended before authentication. [Source](https://api.linear.app/)
- [npm public registry TLS and registry package signatures](https://doesitquantum.com/cloud/npm/) · review · upgrade-candidate. registry.npmjs.org selected X25519MLKEM768 in the mixed early TLS probe. The probe ended before authentication. [Source](https://registry.npmjs.org/)
- [@babel/generator](https://doesitquantum.com/npm/%40babel/generator/) · review · classification-changed. This developer tool requires a review of its network use under the current classification rules. [Source](https://registry.npmjs.org/%40babel%2Fgenerator/latest)
- [@typescript-eslint/typescript-estree](https://doesitquantum.com/npm/%40typescript-eslint/typescript-estree/) · review · classification-changed. This developer tool requires a review of its network use under the current classification rules. [Source](https://registry.npmjs.org/%40typescript-eslint%2Ftypescript-estree/latest)
- [rubocop-performance](https://doesitquantum.com/rubygems/rubocop-performance/) · review · classification-changed. This developer tool requires a review of its network use under the current classification rules. [Source](https://rubygems.org/api/v1/gems/rubocop-performance.json)
- [rubocop-rails](https://doesitquantum.com/rubygems/rubocop-rails/) · review · classification-changed. This developer tool requires a review of its network use under the current classification rules. [Source](https://rubygems.org/api/v1/gems/rubocop-rails.json)
- [rubocop-rspec](https://doesitquantum.com/rubygems/rubocop-rspec/) · review · classification-changed. This developer tool requires a review of its network use under the current classification rules. [Source](https://rubygems.org/api/v1/gems/rubocop-rspec.json)

## New entries by ecosystem

- android-apps: 100 · [Muse from Meta](https://doesitquantum.com/android-apps/com.facebook.aura/), [Settings Home](https://doesitquantum.com/android-apps/com.eet.settings.launcher/), [ChatGPT](https://doesitquantum.com/android-apps/com.openai.chatgpt/), [TikTok Pro - Events](https://doesitquantum.com/android-apps/com.ss.android.ugc.tiktok.pro/), [T-Life](https://doesitquantum.com/android-apps/com.tmobile.tuesdays/) and 95 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- crates: 100 · [serde\_core](https://doesitquantum.com/crates/serde_core/), [h2](https://doesitquantum.com/crates/h2/), [zeroize](https://doesitquantum.com/crates/zeroize/), [nix](https://doesitquantum.com/crates/nix/), [untrusted](https://doesitquantum.com/crates/untrusted/) and 95 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- desktop-apps: 169 · [ChatGPT](https://doesitquantum.com/desktop-apps/chatgpt/), [Claude](https://doesitquantum.com/desktop-apps/claude/), [WhatsApp \(Windows\)](https://doesitquantum.com/desktop-apps/whatsapp-inc-whatsapp/), [Spotify](https://doesitquantum.com/desktop-apps/spotify/), [TikTok](https://doesitquantum.com/desktop-apps/tiktok/) and 164 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- docker-images: 70 · [debian \(Docker image\)](https://doesitquantum.com/docker-images/debian/), [ubuntu \(Docker image\)](https://doesitquantum.com/docker-images/ubuntu/), [buildpack-deps \(Docker image\)](https://doesitquantum.com/docker-images/buildpack-deps/), [eclipse-temurin \(Docker image\)](https://doesitquantum.com/docker-images/eclipse-temurin/), [alpine \(Docker image\)](https://doesitquantum.com/docker-images/alpine/) and 65 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- go: 162 · [github.com/cespare/xxhash/v2](https://doesitquantum.com/go/github.com/cespare/xxhash/v2/), [cloud.google.com/go/compute/metadata](https://doesitquantum.com/go/cloud.google.com/go/compute/metadata/), [github.com/stretchr/objx](https://doesitquantum.com/go/github.com/stretchr/objx/), [golang.org/x/mod](https://doesitquantum.com/go/golang.org/x/mod/), [github.com/modern-go/reflect2](https://doesitquantum.com/go/github.com/modern-go/reflect2/) and 157 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- ios-apps: 123 · [frenzy - friends only](https://doesitquantum.com/ios-apps/com.fireapps.marquis.yapexperience/), [Muse from Meta](https://doesitquantum.com/ios-apps/com.facebook.hatch/), [TikTok Pro - Events](https://doesitquantum.com/ios-apps/com.ss.iphone.ugc.tiktok.pro/), [ChatGPT](https://doesitquantum.com/ios-apps/com.openai.chat/), [Vinted: Pre-loved marketplace](https://doesitquantum.com/ios-apps/lt.manodrabuziai.fr/) and 118 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- npm: 100 · [function-bind](https://doesitquantum.com/npm/function-bind/), [vite](https://doesitquantum.com/npm/vite/), [es-errors](https://doesitquantum.com/npm/es-errors/), [@babel/generator](https://doesitquantum.com/npm/%40babel/generator/), [get-intrinsic](https://doesitquantum.com/npm/get-intrinsic/) and 95 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- pypi: 100 · [virtualenv](https://doesitquantum.com/pypi/virtualenv/), [execnet](https://doesitquantum.com/pypi/execnet/), [dnspython](https://doesitquantum.com/pypi/dnspython/), [distlib](https://doesitquantum.com/pypi/distlib/), [h2 \(Python\)](https://doesitquantum.com/pypi/h2/) and 95 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)
- rubygems: 100 · [drb](https://doesitquantum.com/rubygems/drb/), [net-imap](https://doesitquantum.com/rubygems/net-imap/), [logger](https://doesitquantum.com/rubygems/logger/), [net-protocol](https://doesitquantum.com/rubygems/net-protocol/), [net-smtp](https://doesitquantum.com/rubygems/net-smtp/) and 95 more in the [changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)

## Version bumps (120)

- [golang.org/x/crypto](https://doesitquantum.com/go/golang.org/x/crypto/) · Record v0.61.0.
- [golang.org/x/sys](https://doesitquantum.com/go/golang.org/x/sys/) · Record v0.51.0.
- [golang.org/x/text](https://doesitquantum.com/go/golang.org/x/text/) · Record v0.45.0.
- [golang.org/x/net](https://doesitquantum.com/go/golang.org/x/net/) · Record v0.65.0.
- [serde](https://doesitquantum.com/crates/serde/) · Record v1.0.230.

## Corrections

- 771 catalog corrections · [Changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)

## TLS observations (21 hostnames)

- api.cloudflare.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Cloudflare API TLS](https://doesitquantum.com/cloud/cloudflare-api/)
- api.github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- api.linear.app · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Linear GraphQL API TLS](https://doesitquantum.com/cloud/linear-api/)
- api.stripe.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [Stripe public API TLS](https://doesitquantum.com/cloud/stripe/)
- art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [DigitalOcean Spaces CDN HTTPS](https://doesitquantum.com/cloud/digitalocean-spaces-cdn/)
- checkout.stripe.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- files.pythonhosted.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- firstdeploy-demo.onrender.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Render Web Services HTTPS](https://doesitquantum.com/cloud/render/)
- github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- index.crates.io · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- js.stripe.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- kms.us-east-1.amazonaws.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Service API TLS \(KMS, ACM and Secrets Manager\)](https://doesitquantum.com/cloud/aws-api/)
- management.azure.com · pq-only closed, classical-only hrr:P-256, preference hrr:P-256 · [Resource Manager public API TLS](https://doesitquantum.com/cloud/azure-api/)
- mars-ticket-to-pr-console-6ms2v.ondigitalocean.app · pq-only refused, classical-only refused, preference refused · [DigitalOcean App Platform HTTPS](https://doesitquantum.com/cloud/digitalocean-app-platform/)
- proxy.golang.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- pypi.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- registry-1.docker.io · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- registry.npmjs.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [npm public registry TLS and registry package signatures](https://doesitquantum.com/cloud/npm/)
- rubygems.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- s3tables.us-east-2.amazonaws.com · pq-only hrr:X25519MLKEM768, classical-only hrr:P-256, preference hrr:X25519MLKEM768 · [S3 regional, S3 Tables and S3 Express One Zone](https://doesitquantum.com/cloud/aws-s3/)
- storage.googleapis.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Cloud Storage public API TLS](https://doesitquantum.com/cloud/gcp-storage/)
