---
schema_version: 3
description: This internal package supplies shared key encapsulation code for the hpke-js modules.
description_source: https://raw.githubusercontent.com/dajiaji/hpke-js/9663a3d7f56d44f375357cb2f24a6175c23cad93/packages/common/mod.ts
latest_known_version: 1.13.0
latest_known_version_source: https://registry.npmjs.org/%40hpke%2Fcommon/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package exports key encapsulation and decapsulation methods.
  phase: runtime
aliases: []
registry: npm/@hpke/common
id: "@hpke/common"
name: "@hpke/common"
kind: package
ecosystem: npm
vendor: dajiaji
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  note: The shared API alone does not identify the mechanism a caller selects.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/9663a3d7f56d44f375357cb2f24a6175c23cad93/packages/common/mod.ts
      title: HPKE common 1.13.0 public exports
      published: null
      accessed: 2026-12-29
      quote: export { Dhkem } from "./src/kems/dhkem.ts";
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/9663a3d7f56d44f375357cb2f24a6175c23cad93/packages/common/src/kems/dhkem.ts
      title: HPKE common 1.13.0 key encapsulation interface
      published: null
      accessed: 2026-12-29
      quote: |-
        public async encap(
            params: SenderContextParams,
          ): Promise<{ sharedSecret: ArrayBuffer; enc: ArrayBuffer }> {
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/9663a3d7f56d44f375357cb2f24a6175c23cad93/packages/common/src/kems/dhkem.ts
      title: HPKE common 1.13.0 decapsulation API
      published: null
      accessed: 2026-12-29
      quote: "public async decap(params: RecipientContextParams): Promise<ArrayBuffer> {"
signatures:
  status: unknown
  note: The upstream documentation identifies an internal HPKE module and leaves signing behavior unresolved.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/dajiaji/hpke-js/9663a3d7f56d44f375357cb2f24a6175c23cad93/packages/common/README.md
      title: HPKE common 1.13.0 package role
      published: null
      accessed: 2026-12-29
      quote: |-
        Do not install this package directly, it is an internal package used by
        [@hpke/core](https://jsr.io/@hpke/core),
summary: The hpke-js modules share this internal implementation. The calling module selects the key encapsulation mechanism.
last_verified: 2026-12-29
confidence: primary
dependencies: []
---

The hpke-js modules share this internal implementation. The calling module selects the key encapsulation mechanism.
