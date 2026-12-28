---
schema_version: 3
description: "Nixpacks uses a slim Debian Bullseye base for building applications."
description_source: https://raw.githubusercontent.com/railwayapp/nixpacks/144b4f9ab1c3943af4dfe76d3c79d91263f5b465/base/debian/Dockerfile
latest_known_version: ghcr.io/railwayapp/nixpacks:debian-1745885067
latest_known_version_source: https://nixpacks.com/docs/guides/configuring-builds
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: both
aliases: []
id: railway-nixpacks-debian
name: Railway legacy Nixpacks Debian (Docker image)
kind: software
ecosystem: docker-images
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Railway legacy Nixpacks Debian. Used on the legacy Nixpacks path. Ubuntu is the Nixpacks source default and Debian a selectable alternative. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://nixpacks.com/docs/guides/configuring-builds
dependencies:
  - target: os/debian
    constraint: 11 (bullseye)
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/railwayapp/nixpacks/144b4f9ab1c3943af4dfe76d3c79d91263f5b465/base/debian/Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/railwayapp/nixpacks/144b4f9ab1c3943af4dfe76d3c79d91263f5b465/base/debian/Dockerfile
---

Railway legacy Nixpacks Debian. Used on the legacy Nixpacks path. Ubuntu is the Nixpacks source default and Debian a selectable alternative. Default post-quantum TLS is undetermined for the workload.

Image or stack `ghcr.io/railwayapp/nixpacks:debian-1745885067`. Nix packages and the application may use their own separate crypto libraries. The Nixpacks release pins the base tag. The generated Dockerfile and Railway build path determine when it is refreshed.

Base OS. Debian 11 (bullseye).

System crypto evidence. OpenSSL openssl (recipe declares installation).

Platform entry [`cloud/railway`](https://doesitquantum.com/cloud/railway/).

Sources [nixpacks](https://nixpacks.com/docs/guides/configuring-builds), [nix-src--nixpacks--images.rs](https://raw.githubusercontent.com/railwayapp/nixpacks/144b4f9ab1c3943af4dfe76d3c79d91263f5b465/src/nixpacks/images.rs), [nix-debian](https://raw.githubusercontent.com/railwayapp/nixpacks/144b4f9ab1c3943af4dfe76d3c79d91263f5b465/base/debian/Dockerfile), [debian11](https://packages.debian.org/bullseye/openssl).
