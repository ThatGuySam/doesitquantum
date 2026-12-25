# Does It Quantum daily digest

UTC window 2026-12-24T11:33:35.000Z to 2026-12-25T11:33:35.000Z

Run health: versions.coverage (partial), dependencies.coverage (partial), observe (skipped), mail (skipped), observe.apply (skipped), discover.npm (partial), discover.winget (partial), discover.images (partial)

## Counts

- 0 status changes · 3 new flags · 0 new entries · 12 version bumps · 23 corrections · 0 removals · 48 TLS observations

## New flags

- [AWS](https://doesitquantum.com/cloud/aws/) · info · release-mentions-pq. Amazon SES now supports hybrid post-quantum TLS key exchange [Source](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ses-supports-post-quantum-tls/)
- [ssh-mldsa44-ed25519](https://doesitquantum.com/standard/ssh-mldsa44-ed25519/) · info · upgrade-candidate. ietf-drafts reports 04. [Source](https://datatracker.ietf.org/api/v1/doc/document/draft-ietf-sshm-composite-sigs/?format=json)
- [ssh-mldsa87-p384](https://doesitquantum.com/standard/ssh-mldsa87-p384/) · info · upgrade-candidate. ietf-drafts reports 04. [Source](https://datatracker.ietf.org/api/v1/doc/document/draft-ietf-sshm-composite-sigs/?format=json)

## Version bumps (12)

- [smallvec](https://doesitquantum.com/crates/smallvec/) · Record v2.0.0.
- [rexml](https://doesitquantum.com/rubygems/rexml/) · Record v3.5.3.
- [minimatch](https://doesitquantum.com/npm/minimatch/) · Record v11.0.23.
- [net-ssh](https://doesitquantum.com/rubygems/net-ssh/) · Record v8.3.1.
- [rpds-py](https://doesitquantum.com/pypi/rpds-py/) · Record v2026.12.2.

## Corrections

- 23 catalog corrections · [Changelog](https://github.com/ThatGuySam/doesitquantum/blob/main/changelog.jsonl)

## TLS observations (13 hostnames)

- api.cloudflare.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Cloudflare API TLS](https://doesitquantum.com/cloud/cloudflare-api/)
- api.github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519, pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- api.linear.app · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Linear GraphQL API TLS](https://doesitquantum.com/cloud/linear-api/)
- api.stripe.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768, pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Stripe public API TLS](https://doesitquantum.com/cloud/stripe/)
- art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [DigitalOcean Spaces CDN HTTPS](https://doesitquantum.com/cloud/digitalocean-spaces-cdn/)
- firstdeploy-demo.onrender.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Render Web Services HTTPS](https://doesitquantum.com/cloud/render/)
- github.com · pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519, pq-only alert:handshake\_failure, classical-only hrr:X25519, preference hrr:X25519 · [GitHub Git over HTTPS and REST API](https://doesitquantum.com/cloud/github-https/)
- kms.us-east-1.amazonaws.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Service API TLS \(KMS, ACM and Secrets Manager\)](https://doesitquantum.com/cloud/aws-api/)
- management.azure.com · pq-only closed, classical-only hrr:P-256, preference hrr:P-256 · [Resource Manager public API TLS](https://doesitquantum.com/cloud/azure-api/)
- mars-ticket-to-pr-console-6ms2v.ondigitalocean.app · pq-only refused, classical-only refused, preference refused · [DigitalOcean App Platform HTTPS](https://doesitquantum.com/cloud/digitalocean-app-platform/)
- registry.npmjs.org · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [npm public registry TLS and registry package signatures](https://doesitquantum.com/cloud/npm/)
- s3tables.us-east-2.amazonaws.com · pq-only hrr:X25519MLKEM768, classical-only hrr:P-256, preference hrr:X25519MLKEM768 · [Amazon S3](https://doesitquantum.com/cloud/aws-s3/)
- storage.googleapis.com · pq-only hrr:X25519MLKEM768, classical-only hrr:X25519, preference hrr:X25519MLKEM768 · [Cloud Storage public API TLS](https://doesitquantum.com/cloud/gcp-storage/)
