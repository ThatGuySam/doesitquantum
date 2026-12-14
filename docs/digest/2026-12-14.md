# Does It Quantum daily digest

UTC window 2026-12-13T11:31:42.000Z to 2026-12-14T11:31:42.000Z

Run health: observe.apply (skipped), discover.go (partial), discover.images (partial), versions.coverage (partial), dependencies.coverage (partial), observe (skipped)

## Status changes

- [Chromium browser networking](https://doesitquantum.com/tool/chromium/) · Key exchange · unknown → pq-default. Chromium's pinned source lists X25519MLKEM768 first in its default TLS groups; the ML-KEM group is on by default for desktop since 131. [Source](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/net/ssl/ssl_config_service.cc?format=TEXT)
- [Chromium browser networking](https://doesitquantum.com/tool/chromium/) · Signatures · unknown → pq-opt-in. Chromium 159 accepts ML-DSA signature schemes from servers; use needs a privately installed trust anchor. [Source](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/net/socket/ssl_client_socket_impl.cc?format=TEXT)

## Counts

- 2 status changes · 0 new flags · 1 new entries · 20 version bumps · 33 corrections · 0 removals · 78 TLS observations

## New entries by ecosystem

- tool: 1 · [libsignal](https://doesitquantum.com/tool/libsignal/)

## Version bumps (20)

- [itertools](https://doesitquantum.com/crates/itertools/) · Record v0.16.0.
- [autocfg](https://doesitquantum.com/crates/autocfg/) · Record v1.5.2.
- [github.com/klauspost/compress](https://doesitquantum.com/go/github.com/klauspost/compress/) · Record v1.21.0.
- [bigdecimal](https://doesitquantum.com/rubygems/bigdecimal/) · Record v4.1.4.
- [vite](https://doesitquantum.com/npm/vite/) · Record v8.4.3.

## Corrections

- 33 catalog corrections · [Changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)

## TLS observations (21 hostnames)

- api.cloudflare.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Cloudflare API TLS](https://doesitquantum.com/cloud/cloudflare-api/)
- api.github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519, pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- api.linear.app · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Linear GraphQL API TLS](https://doesitquantum.com/cloud/linear-api/)
- api.stripe.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519, pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [Stripe public API TLS](https://doesitquantum.com/cloud/stripe/)
- art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [DigitalOcean Spaces CDN HTTPS](https://doesitquantum.com/cloud/digitalocean-spaces-cdn/)
- checkout.stripe.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- files.pythonhosted.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768, pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- firstdeploy-demo.onrender.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Render Web Services HTTPS](https://doesitquantum.com/cloud/render/)
- github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- index.crates.io · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- js.stripe.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768, pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- kms.us-east-1.amazonaws.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Service API TLS \(KMS, ACM and Secrets Manager\)](https://doesitquantum.com/cloud/aws-api/)
- management.azure.com · pq-only closed, classical-only hrr:P-256, preference hrr:P-256 · [Resource Manager public API TLS](https://doesitquantum.com/cloud/azure-api/)
- mars-ticket-to-pr-console-6ms2v.ondigitalocean.app · pq-only refused, classical-only refused, preference refused · [DigitalOcean App Platform HTTPS](https://doesitquantum.com/cloud/digitalocean-app-platform/)
- proxy.golang.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768, pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- pypi.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- registry-1.docker.io · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- registry.npmjs.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [npm public registry TLS and registry package signatures](https://doesitquantum.com/cloud/npm/)
- rubygems.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768
- s3tables.us-east-2.amazonaws.com · pq-only hrr:X25519MLKEM768, classical-only hrr:P-256, preference hrr:X25519MLKEM768 · [Amazon S3](https://doesitquantum.com/cloud/aws-s3/)
- storage.googleapis.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Cloud Storage public API TLS](https://doesitquantum.com/cloud/gcp-storage/)
