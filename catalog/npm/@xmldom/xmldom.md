---
schema_version: 3
description: xmldom parses XML strings into DOM trees and serializes those trees back into XML.
description_source: https://raw.githubusercontent.com/xmldom/xmldom/0af8cf829d8a92bbac612903422c6947f5458f06/readme.md
latest_known_version: 0.9.12
latest_known_version_source: https://registry.npmjs.org/%40xmldom%2Fxmldom/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The TypeScript test script invokes npm to install dependencies and selected compiler versions.
  phase: build
aliases: []
registry: npm/@xmldom/xmldom
id: "@xmldom/xmldom"
name: "@xmldom/xmldom"
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  note: The parser takes XML text as input. The development script delegates package retrieval to npm.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/xmldom/xmldom/0af8cf829d8a92bbac612903422c6947f5458f06/readme.md
      title: xmldom 0.9.12 XML parsing
      published: null
      accessed: 2026-12-29
      quote: |-
        - convert an XML string into a DOM tree
          ```
          new DOMParser().parseFromString(xml, mimeType) => Document
    - url: https://raw.githubusercontent.com/xmldom/xmldom/0af8cf829d8a92bbac612903422c6947f5458f06/package.json
      title: xmldom 0.9.12 TypeScript test setup
      published: null
      accessed: 2026-12-29
      quote: '"test:types": "cd examples/typescript-node-es6 && ./pretest.sh 3 && ./pretest.sh 4 && ./pretest.sh 5 && node dist/index.js",'
    - url: https://raw.githubusercontent.com/xmldom/xmldom/0af8cf829d8a92bbac612903422c6947f5458f06/examples/typescript-node-es6/pretest.sh
      title: xmldom TypeScript example package installation
      published: null
      accessed: 2026-12-29
      quote: |-
        npm i
        [[ -n ${1:-''} ]] && npm i --no-save typescript@${1}
signatures:
  status: not-applicable
  note: The serializer returns XML text. Applications handle any document signatures separately.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/xmldom/xmldom/0af8cf829d8a92bbac612903422c6947f5458f06/readme.md
      title: xmldom 0.9.12 serialization
      published: null
      accessed: 2026-12-29
      quote: |-
        - serialize a DOM tree back into an XML string
          ```
          new XMLSerializer().serializeToString(node) => string
summary: The library parses and serializes XML locally. Its development tests can contact a registry through npm to install TypeScript.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: tool/npm
    constraint: npm install in the TypeScript test example for compiler versions 3, 4 and 5
    usage: possible
    basis: declared
    phase: build
    source: https://raw.githubusercontent.com/xmldom/xmldom/0af8cf829d8a92bbac612903422c6947f5458f06/examples/typescript-node-es6/pretest.sh
---

The library parses and serializes XML locally. Its development tests can contact a registry through npm to install TypeScript.
