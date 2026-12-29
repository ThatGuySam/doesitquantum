---
schema_version: 3
description: The meson-python build backend invokes Meson to configure Python package builds.
description_source: https://mesonbuild.com/meson-python/
latest_known_version: 0.22.1
latest_known_version_source: https://pypi.org/pypi/meson-python/0.22.1/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The meson-python build backend invokes Meson to configure Python package builds.
  phase: build
aliases: []
registry: pypi/meson-python
id: meson-python
name: meson-python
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
    - url: https://pypi.org/pypi/meson-python/0.22.1/json
      title: meson-python 0.22.1 PyPI runtime dependencies
      published: null
      accessed: 2026-12-10
      quote: meson>=1.2.3
    - url: https://raw.githubusercontent.com/mesonbuild/meson-python/0.22.1/mesonpy/__init__.py
      title: meson-python 0.22.1 build configuration
      published: null
      accessed: 2026-12-27
      quote: "self._run(self._meson + ['setup', *setup_args])"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected build download transport and peer determine negotiation.
  sources:
    - url: https://pypi.org/pypi/meson-python/0.22.1/json
      title: meson-python 0.22.1 PyPI runtime dependencies
      published: null
      accessed: 2026-12-10
      quote: meson>=1.2.3
summary: The meson-python build backend invokes Meson to configure Python package builds.
last_verified: 2026-12-27
confidence: primary
upstream_url: https://mesonbuild.com/meson-python/
dependencies:
  - target: pypi/meson
    constraint: '>=0.64.0; python_version < "3.12"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
    phase: build
  - target: pypi/meson
    constraint: '>=1.2.3; python_version >= "3.12"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: '>=23.2; sys_platform != "ios"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: '>=24.2; sys_platform == "ios"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
    phase: build
  - target: pypi/pyproject-metadata
    constraint: ">=0.9.0"
    usage: runtime
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
    phase: build
  - target: pypi/tomli
    constraint: '>=1.0.0; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
    phase: build
scope_sources:
  - id: meson1
    url: https://raw.githubusercontent.com/mesonbuild/meson-python/0.22.1/mesonpy/__init__.py
    title: meson-python 0.22.1 Meson command
    published: null
    accessed: 2026-12-29
    quote: self._meson = _get_meson_command(pyproject_config.get('meson'))
  - id: meson2
    url: https://raw.githubusercontent.com/mesonbuild/meson-python/0.22.1/mesonpy/__init__.py
    title: meson-python 0.22.1 Meson command
    published: null
    accessed: 2026-12-29
    quote: self._run(self._meson + ['setup', *setup_args])
  - id: meson3
    url: https://raw.githubusercontent.com/mesonbuild/meson-python/0.22.1/mesonpy/__init__.py
    title: meson-python 0.22.1 Meson command
    published: null
    accessed: 2026-12-29
    quote: meson = os.environ.get('MESON', meson or 'meson')
  - id: mmeta2
    url: https://raw.githubusercontent.com/mesonbuild/meson-python/0.22.1/pyproject.toml
    title: meson-python 0.22.1 build requirements
    published: null
    accessed: 2026-12-29
    quote: |-
      'meson >= 0.64.0; python_version < "3.12"',
        'meson >= 1.2.3; python_version >= "3.12"',
  - id: mesonlib1
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    title: Meson 1.13.1 wrap downloads
    published: null
    accessed: 2026-12-29
    quote: |-
      if self.wrap_mode is WrapMode.nodownload:
                  m = 'Automatic wrap-based subproject downloading is disabled'
                  raise WrapException(m)
  - id: mesonlib2
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    title: Meson 1.13.1 wrap downloads
    published: null
    accessed: 2026-12-29
    quote: resp = urllib.request.urlopen(req, timeout=REQ_TIMEOUT, context=ssl_truststore())
  - id: mesonlib3
    url: https://raw.githubusercontent.com/mesonbuild/meson/1.13.1/mesonbuild/wrap/wrap.py
    title: Meson 1.13.1 wrap downloads
    published: null
    accessed: 2026-12-29
    quote: |-
      def _download(self, what: str, ofname: str, packagename: str, fallback: bool = False) -> None:
              self.check_can_download()
              srcurl = self.wrap.get(what + ('_fallback_url' if fallback else '_url'))
  - id: mmeta1
    url: https://raw.githubusercontent.com/mesonbuild/meson-python/0.22.1/pyproject.toml
    title: meson-python 0.22.1 build requirements
    published: null
    accessed: 2026-12-29
    quote: |-
      requires = [
        'meson >= 0.64.0; python_version < "3.12"',
        'meson >= 1.2.3; python_version >= "3.12"',
        'packaging >= 23.2; sys_platform != "ios"',
        'packaging >= 24.2; sys_platform == "ios"',
        'pyproject-metadata >= 0.9.0',
        'tomli >= 1.0.0; python_version < "3.11"',
      ]
headline_scope: build-wrap
scopes:
  - id: build-wrap
    label: Meson source build downloads
    operation: tls
    plane: other
    applies_when: During a source build, meson-python 0.22.1 runs the declared Meson executable and setup needs a permitted HTTPS wrap download.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - meson1
      - meson2
      - meson3
      - mmeta2
      - mesonlib1
      - mesonlib2
      - mesonlib3
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - meson1
          - meson2
          - meson3
          - mmeta2
          - mesonlib1
          - mesonlib2
          - mesonlib3
        note: MESON can override the executable. Meson 1.13.1 uses Python for wrap downloads, but the selected version and TLS context vary.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - meson1
          - meson2
          - meson3
          - mmeta2
          - mesonlib1
          - mesonlib2
          - mesonlib3
        note: The selected download client, certificate configuration and peer determine server authentication.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: pypi/meson
        version_constraint: Python < 3.12 requires Meson >=0.64.0. Python >= 3.12 requires Meson >=1.2.3.
        applies_when: During a source build, meson-python 0.22.1 runs the declared Meson executable and setup needs a permitted HTTPS wrap download.
        feature: Meson source build downloads
        source_refs:
          - meson1
          - meson2
          - meson3
          - mmeta2
          - mesonlib1
          - mesonlib2
          - mesonlib3
        selection: selected
        evaluation:
          status: unresolved
          note: MESON can override the executable. Meson 1.13.1 uses Python for wrap downloads, but the selected version and TLS context vary.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: pypi/meson
        version_constraint: Python < 3.12 requires Meson >=0.64.0. Python >= 3.12 requires Meson >=1.2.3.
        applies_when: During a source build, meson-python 0.22.1 runs the declared Meson executable and setup needs a permitted HTTPS wrap download.
        feature: Meson source build downloads
        source_refs:
          - meson1
          - meson2
          - meson3
          - mmeta2
          - mesonlib1
          - mesonlib2
          - mesonlib3
        selection: selected
        evaluation:
          status: unresolved
          note: The selected download client, certificate configuration and peer determine server authentication.
---

The meson-python build backend invokes Meson to configure Python package builds.
