# Does It Quantum

Find out which software, packages, operating systems, and cloud services use
post-quantum cryptography. The catalog records key exchange and signatures
separately and links to the evidence for both. [Browse the site](https://doesitquantum.com).

[Catalog](#catalog) · [CLI](#cli) · [Contribute](#contribute) · [Licences](#licences)

## Catalog

Post-quantum by default can require a compatible peer. Available with setup
requires an explicit setting, policy, or API call. Needs more info means
available evidence is inconclusive. Unknown means there is insufficient
evidence to rate the capability. Open an entry for its scope, sources, and
verification date.

<!-- BEGIN GENERATED CATALOG -->

**701 counted entries across 15 ecosystems.** 246 listed but not counted.

The first icon marks the headline answer. The answer follows key exchange, signatures for signing-only products, or runtime dependencies for products that inherit their status. Cloud provider headlines count applicable products that are post-quantum by default. 📋 See products for signature status.

The counts cover applicable results. Rows within each group list counted entries first, then use the status-change date.

Scoped roles are listed in Client / Server / Dependencies order. The third result links to the dependency evidence.

| Status | Headline | Key exchange | Signatures |
| --- | ---: | ---: | ---: |
| ✅ Post-quantum by default | 138 | 124 | 18 |
| 🔶 Available with setup | 84 | 60 | 100 |
| ❌ Not post-quantum | 101 | 69 | 143 |
| 🟠 Needs more info | 198 | 17 | 3 |
| ❓ Unknown | 174 | 173 | 211 |
| 🟡 Partly | 6 | — | — |

- [Algorithms and standards](docs/catalog/standard.md) · 21
- [Cloud](docs/catalog/cloud.md) · 98
- [Cryptocurrency](docs/catalog/crypto.md) · 34
- [Go](docs/catalog/go.md) · 127
- [Messaging](docs/catalog/messaging.md) · 7
- [npm](docs/catalog/npm.md) · 141
- [Operating systems](docs/catalog/os.md) · 16
- [Python &#40;PyPI&#41;](docs/catalog/pypi.md) · 133
- [RubyGems](docs/catalog/rubygems.md) · 141
- [Runtimes](docs/catalog/runtime.md) · 11
- [Rust &#40;crates.io&#41;](docs/catalog/crates.md) · 141
- [Servers](docs/catalog/server.md) · 16
- [Tools and libraries](docs/catalog/tool.md) · 48
- [VPNs](docs/catalog/vpn.md) · 12
- [Websites](docs/catalog/web.md) · 1

<!-- END GENERATED CATALOG -->

## CLI

The [CLI source and command reference](packages/cli/README.md) show how to scan
local dependency manifests, look up catalog entries, and opt in to a TLS or
SSH probe of a host you name. Run the CLI from this checkout with Bun.

## Contribute

The Markdown files in this repository are the source of truth for catalog entries.
The README catalog is generated from those files.

Edit a Markdown entry under [`catalog/`](catalog/) and open a pull request with
public evidence. The [contribution guide](CONTRIBUTING.md) explains the entry
format, validation, and how to report corrections. Report vulnerabilities
through the [private reporting process](SECURITY.md).

## Licences

The entries in `catalog/`, `changelog.jsonl`, and the generated catalog lists
are licensed under [CC BY 4.0](LICENSE-DATA). Use the following attribution
when reusing the data.

> Does It Quantum, https://doesitquantum.com

For material marked with `list_credits`, also retain the original publisher
credit, supplied notice, dated source and license links, and transformation
note recorded in the entry. Carry that attribution into downstream generated
lists that reuse the material.

The code licence is [Apache-2.0](LICENSE).

## Roadmap

A Mac app to inspect binaries and app bundles for cryptography is planned.
See the [publication checklist](docs/publish-checklist.md) for the release checks.
