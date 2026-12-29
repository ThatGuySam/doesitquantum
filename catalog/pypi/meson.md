---
schema_version: 3
description: Meson can fetch source archives over HTTPS through Python during build configuration.
description_source: https://mesonbuild.com/Wrap-dependency-system-manual.html
latest_known_version: 1.13.1
latest_known_version_source: https://pypi.org/pypi/meson/json
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: Meson can fetch source archives over HTTPS through Python during build configuration.
  phase: build
aliases: []
registry: pypi/meson
id: meson
name: meson
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected build download transport and peer determine negotiation.
  sources:
    - url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
      title: Meson 1.13.1 wrap download implementation
      published: null
      accessed: 2026-12-27
      quote: urllib.request.urlopen(req, timeout=REQ_TIMEOUT, context=ssl_truststore())
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected build download transport and peer determine negotiation.
  sources:
    - url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
      title: Meson 1.13.1 wrap download implementation
      published: null
      accessed: 2026-12-27
      quote: urllib.request.urlopen(req, timeout=REQ_TIMEOUT, context=ssl_truststore())
summary: Meson can fetch source archives over HTTPS through Python during build configuration.
last_verified: 2026-12-27
confidence: primary
upstream_url: https://mesonbuild.com/Wrap-dependency-system-manual.html
dependencies:
  - target: pypi/mypy
    constraint: ; extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/meson/1.13.1/json
    basis: declared
  - target: pypi/ninja
    constraint: '>=1.8.2; extra == "ninja"'
    usage: possible
    source: https://pypi.org/pypi/meson/1.13.1/json
    basis: declared
  - target: pypi/tqdm
    constraint: ; extra == "progress"
    usage: possible
    source: https://pypi.org/pypi/meson/1.13.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ; python_version < "3.8" and extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/meson/1.13.1/json
    basis: declared
  - target: runtime/python
    constraint: HTTPS wrap downloads using urllib with CPython TLS
    usage: possible
    phase: build
    source: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    basis: inferred
    scope: Meson delegates permitted HTTPS wrap downloads to urllib during build configuration.
scope_sources:
  - id: mesonlib3
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    title: Meson 1.13.1 wrap handler
    published: null
    accessed: 2026-12-29
    quote: |-
      def _download(self, what: str, ofname: str, packagename: str, fallback: bool = False) -> None:
              self.check_can_download()
              srcurl = self.wrap.get(what + ('_fallback_url' if fallback else '_url'))
  - id: mesonlib1
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    title: Meson 1.13.1 wrap handler
    published: null
    accessed: 2026-12-29
    quote: |-
      if self.wrap_mode is WrapMode.nodownload:
                  m = 'Automatic wrap-based subproject downloading is disabled'
                  raise WrapException(m)
  - id: mesonlib2
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    title: Meson 1.13.1 wrap handler
    published: null
    accessed: 2026-12-29
    quote: resp = urllib.request.urlopen(req, timeout=REQ_TIMEOUT, context=ssl_truststore())
  - id: mesonlib4
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    title: Meson 1.13.1 wrap handler
    published: null
    accessed: 2026-12-29
    quote: |-
      def ssl_truststore() -> T.Optional[ssl.SSLContext]:
          """ Provide a default context=None for urlopen, but use truststore if installed. """
  - id: messetmeta1
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/setup.cfg
    title: Meson 1.13.1 Python requirement
    published: null
    accessed: 2026-12-29
    quote: python_requires = >= 3.10
headline_scope: build-wrap
scopes:
  - id: build-wrap
    label: HTTPS wrap downloads
    operation: tls
    plane: other
    applies_when: Meson 1.13.1 runs under CPython and fetches a wrap over HTTPS during a build with subproject downloads enabled.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - mesonlib3
      - mesonlib1
      - mesonlib2
      - mesonlib4
      - messetmeta1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - mesonlib3
          - mesonlib1
          - mesonlib2
          - mesonlib4
          - messetmeta1
        note: The Python minimum leaves the installed TLS library, context and peer groups unspecified.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - mesonlib3
          - mesonlib1
          - mesonlib2
          - mesonlib4
          - messetmeta1
        note: Meson uses Python’s default URL opener context or an optional truststore context. The certificate and peer can vary.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: runtime/python
        version_constraint: ">=3.10"
        applies_when: Meson 1.13.1 runs under CPython and fetches a wrap over HTTPS during a build with subproject downloads enabled.
        feature: HTTPS wrap downloads
        source_refs:
          - mesonlib3
          - mesonlib1
          - mesonlib2
          - mesonlib4
          - messetmeta1
        selection: selected
        evaluation:
          status: unresolved
          note: The Python minimum leaves the installed TLS library, context and peer groups unspecified.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: runtime/python
        version_constraint: ">=3.10"
        applies_when: Meson 1.13.1 runs under CPython and fetches a wrap over HTTPS during a build with subproject downloads enabled.
        feature: HTTPS wrap downloads
        source_refs:
          - mesonlib3
          - mesonlib1
          - mesonlib2
          - mesonlib4
          - messetmeta1
        selection: selected
        evaluation:
          status: unresolved
          note: Meson uses Python’s default URL opener context or an optional truststore context. The certificate and peer can vary.
---

Meson can fetch source archives over HTTPS through Python during build configuration.
