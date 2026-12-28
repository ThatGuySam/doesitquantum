---
schema_version: 3
description: "BusyBox bundles common Unix commands into one small executable."
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/busybox/content.md
latest_known_version: latest@sha256:f97baa533a26513c453a362be331a43eb60214302f449c16571b23cea141dce4
latest_known_version_source: https://registry-1.docker.io/v2/library/busybox/manifests/sha256:f97baa533a26513c453a362be331a43eb60214302f449c16571b23cea141dce4
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The default image's workload and TLS settings need review.
aliases: []
registry: docker-hub/library/busybox
id: busybox
name: busybox (Docker image)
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
summary: Post-quantum TLS for the default Linux/amd64 image has not been verified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://hub.docker.com/_/busybox
---

Post-quantum TLS for the default Linux/amd64 image has not been verified.

The image metadata does not identify the workload TLS backend. [Workload evidence](https://raw.githubusercontent.com/docker-library/busybox/dec58942832433fa853dead124714cb80c730571/latest/glibc/amd64/index.json).
