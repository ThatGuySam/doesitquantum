---
schema_version: 3
description: Selenium implements the W3C WebDriver protocol to automate popular browsers.
description_source: https://rubygems.org/api/v1/gems/selenium-webdriver.json
latest_known_version: 4.54.0
latest_known_version_source: https://rubygems.org/api/v1/gems/selenium-webdriver.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package communicates over WebDriver HTTP and WebSocket protocols and can download browser drivers.
aliases: []
registry: rubygems/selenium-webdriver
id: selenium-webdriver
name: selenium-webdriver
kind: package
ecosystem: rubygems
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
summary: The package communicates over WebDriver HTTP and WebSocket protocols and can download browser drivers.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/SeleniumHQ/selenium/tree/trunk/rb
dependencies:
  - target: rubygems/base64
    constraint: ~> 0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/selenium-webdriver/versions/4.54.0.json
    basis: declared
  - target: rubygems/logger
    constraint: ~> 1.4
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/selenium-webdriver/versions/4.54.0.json
    basis: declared
  - target: rubygems/rubyzip
    constraint: ">= 1.2.2, < 4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/selenium-webdriver/versions/4.54.0.json
    basis: declared
  - target: rubygems/websocket
    constraint: ~> 1.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/selenium-webdriver/versions/4.54.0.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/SeleniumHQ/selenium/trunk/rb/lib/selenium/webdriver/remote/http/default.rb
    title: Selenium Ruby remote HTTP transport
    published: null
    accessed: 2026-12-10
    quote: Net::HTTP.new
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The package communicates over WebDriver HTTP and WebSocket protocols and can download browser drivers.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Selenium Ruby remote HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS to a remote WebDriver server using the default Ruby HTTP client.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS to a remote WebDriver server using the default Ruby HTTP client.
        feature: Selenium Ruby remote HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS to a remote WebDriver server using the default Ruby HTTP client.
        feature: Selenium Ruby remote HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The package communicates over WebDriver HTTP and WebSocket protocols and can download browser drivers.
