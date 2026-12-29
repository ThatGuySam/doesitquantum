---
schema_version: 3
description: MQTT version 5.0/3.1.1 client class.
description_source: https://pypi.org/pypi/paho-mqtt/json
latest_known_version: 2.2.0
latest_known_version_source: https://pypi.org/pypi/paho-mqtt/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/paho-mqtt
id: "paho-mqtt"
name: "paho-mqtt"
kind: "package"
ecosystem: "pypi"
vendor: "eclipse-paho"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/paho-mqtt/json"
      title: "PyPI publisher metadata for paho-mqtt"
      published: null
      accessed: "2026-12-03"
      quote: "MQTT version 5.0/3.1.1 client class"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/paho-mqtt/json"
      title: "PyPI publisher metadata for paho-mqtt"
      published: null
      accessed: "2026-12-03"
      quote: "MQTT version 5.0/3.1.1 client class"
summary: "The Paho MQTT client accepts a Python SSL context for TLS. The context settings and broker determine which algorithms the connection uses."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/paho-mqtt/json
    title: PyPI publisher metadata for paho-mqtt
    published: null
    accessed: 2026-12-03
    quote: MQTT version 5.0/3.1.1 client class
    id: key-exchange-1
  - url: https://pypi.org/pypi/paho-mqtt/json
    title: PyPI publisher metadata for paho-mqtt
    published: null
    accessed: 2026-12-03
    quote: MQTT version 5.0/3.1.1 client class
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/eclipse-paho/paho.mqtt.python/v2.2.0/src/paho/mqtt/client.py
    title: Paho MQTT TLS client
    published: null
    accessed: 2026-12-10
    quote: ssl.SSLContext
scopes:
  - id: tls
    label: MQTT or database client TLS
    operation: tls
    plane: data
    applies_when: The MQTT client connects to a broker with TLS enabled.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Python ssl.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Paho MQTT TLS client
    operation: tls
    plane: data
    applies_when: MQTT client configured for TLS using the Python SSL context.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: MQTT client configured for TLS using the Python SSL context.
        feature: Paho MQTT TLS client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: MQTT client configured for TLS using the Python SSL context.
        feature: Paho MQTT TLS client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/pysocks
    constraint: ; extra == "proxy"
    usage: possible
    source: https://pypi.org/pypi/paho-mqtt/2.2.0/json
    basis: declared
---

The Paho MQTT client accepts a Python SSL context for TLS. The context settings and broker determine which algorithms the connection uses.
