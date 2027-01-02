# Does It Quantum daily digest

UTC window 2027-01-01T12:22:17.000Z to 2027-01-02T12:22:17.000Z

Run health: observe.apply (skipped), discover.winget (partial), discover.images (partial), versions.coverage (partial), observe (skipped)

## Status changes

- [net-ssh](https://doesitquantum.com/rubygems/net-ssh/) · Key exchange · not-pq → pq-opt-in. Since 8.3.0, Net::SSH can prefer hybrid ML-KEM-768 and X25519 with a compatible provider and SSH server. Host and user signatures remain classical. [Source](https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/CHANGES.txt)

## Counts

- 1 status changes · 0 new flags · 0 new entries · 27 version bumps · 27 corrections · 0 removals · 39 TLS observations

## Version bumps (27)

- [thiserror](https://doesitquantum.com/crates/thiserror/) · Record v2.0.32.
- [pycparser](https://doesitquantum.com/pypi/pycparser/) · Record v3.13.
- [cc](https://doesitquantum.com/crates/cc/) · Record v1.17.0.
- [thiserror-impl](https://doesitquantum.com/crates/thiserror-impl/) · Record v2.0.32.
- [pillow](https://doesitquantum.com/pypi/pillow/) · Record v13.1.0.

## Corrections

- 27 catalog corrections · [Changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)

## TLS observations (11 hostnames)

- api.github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519, pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- api.linear.app · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Linear GraphQL API TLS](https://doesitquantum.com/cloud/linear-api/)
- api.stripe.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768, pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Stripe public API TLS](https://doesitquantum.com/cloud/stripe/)
- art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [DigitalOcean Spaces CDN HTTPS](https://doesitquantum.com/cloud/digitalocean-spaces-cdn/)
- firstdeploy-demo.onrender.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Render Web Services HTTPS](https://doesitquantum.com/cloud/render/)
- github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- management.azure.com · pq-only closed, classical-only hrr:P-256, preference hrr:P-256 · [Resource Manager public API TLS](https://doesitquantum.com/cloud/azure-api/)
- mars-ticket-to-pr-console-6ms2v.ondigitalocean.app · pq-only refused, classical-only refused, preference refused · [DigitalOcean App Platform HTTPS](https://doesitquantum.com/cloud/digitalocean-app-platform/)
- registry.npmjs.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [npm public registry TLS and registry package signatures](https://doesitquantum.com/cloud/npm/)
- s3tables.us-east-2.amazonaws.com · pq-only hrr:X25519MLKEM768, classical-only hrr:P-256, preference hrr:X25519MLKEM768 · [Amazon S3](https://doesitquantum.com/cloud/aws-s3/)
- storage.googleapis.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Cloud Storage public API TLS](https://doesitquantum.com/cloud/gcp-storage/)
