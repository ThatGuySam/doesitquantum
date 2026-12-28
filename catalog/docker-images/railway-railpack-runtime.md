---
schema_version: 3
description: "Railpack uses a slim Debian Trixie base for the final application image."
description_source: https://raw.githubusercontent.com/railwayapp/railpack/4aeabc639d0db4dd48ad8fcb51549d42f55e609a/images/debian/runtime/Dockerfile
latest_known_version: ghcr.io/railwayapp/railpack-runtime:mise-2026.12.3
latest_known_version_source: https://docs.railway.com/builds/railpack
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: railway-railpack-runtime
name: Railway Railpack runtime (Docker image)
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
summary: Railway Railpack runtime. Railpack auto-detects source projects. This tag is the pin in the inspected Railpack source revision. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.railway.com/builds/railpack
dependencies:
  - target: os/debian
    constraint: trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/railwayapp/railpack/4aeabc639d0db4dd48ad8fcb51549d42f55e609a/images/debian/runtime/Dockerfile
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/railwayapp/railpack/4aeabc639d0db4dd48ad8fcb51549d42f55e609a/images/debian/runtime/Dockerfile
    phase: runtime
---

Railway Railpack runtime. Railpack auto-detects source projects. This tag is the pin in the inspected Railpack source revision. Default post-quantum TLS is undetermined for the workload.

Image or stack `ghcr.io/railwayapp/railpack-runtime:mise-2026.12.3`. Runtime TLS depends on the mise installation and app. Upstream Node normally bundles OpenSSL and Go includes crypto/tls. Changing Railway's selected Railpack release changes the baked-in mise pin and its corresponding build and run tags. New deploys consume the resulting images.

Base OS. Debian 13 (trixie).

System crypto evidence. OpenSSL openssl (recipe declares installation). The package index lists `3.5.10-1~deb13u1`.

Platform entry [`cloud/railway`](https://doesitquantum.com/cloud/railway/).

Sources [railway](https://docs.railway.com/builds/railpack), [rail-arch](https://railpack.com/architecture/overview/), [rail-images--debian--runtime--Dockerfile](https://raw.githubusercontent.com/railwayapp/railpack/4aeabc639d0db4dd48ad8fcb51549d42f55e609a/images/debian/runtime/Dockerfile), [rail-core--mise--version.txt](https://raw.githubusercontent.com/railwayapp/railpack/4aeabc639d0db4dd48ad8fcb51549d42f55e609a/core/mise/version.txt), [debian-security-trixie](https://deb.debian.org/debian-security/dists/trixie-security/main/binary-amd64/Packages.xz), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls).
