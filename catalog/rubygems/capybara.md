---
schema_version: 3
description: Capybara is an integration testing tool for rack based web applications.
description_source: https://rubygems.org/api/v1/gems/capybara.json
latest_known_version: 3.40.0
latest_known_version_source: https://rubygems.org/api/v1/gems/capybara.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The test tool uses browser drivers and can start a local application server.
aliases: []
registry: rubygems/capybara
id: capybara
name: capybara
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: no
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
summary: The test tool uses browser drivers and can start a local application server.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/teamcapybara/capybara
dependencies:
  - target: rubygems/addressable
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
  - target: rubygems/matrix
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
  - target: rubygems/mini_mime
    constraint: ">= 0.1.3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
  - target: rubygems/nokogiri
    constraint: ~> 1.11
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 1.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
  - target: rubygems/rack-test
    constraint: ">= 0.6.3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
  - target: rubygems/regexp_parser
    constraint: ">= 1.5, < 3.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
  - target: rubygems/xpath
    constraint: ~> 3.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/capybara/versions/3.40.0.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/teamcapybara/capybara/3.40.0/README.md
    title: Capybara 3.40.0 Selenium driver
    published: null
    accessed: 2026-12-10
    quote: comes with Rack::Test and Selenium support built in
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The test tool uses browser drivers and can start a local application server.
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
    label: Remote WebDriver commands over HTTPS
    operation: tls
    plane: data
    applies_when: The test selects the Selenium remote driver with an HTTPS WebDriver server.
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
        target: rubygems/selenium-webdriver
        version_constraint: Capybara 3.40.0 Selenium remote driver
        applies_when: The test selects the Selenium remote driver with an HTTPS WebDriver server.
        feature: Remote WebDriver commands over HTTPS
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
        target: rubygems/selenium-webdriver
        version_constraint: Capybara 3.40.0 Selenium remote driver
        applies_when: The test selects the Selenium remote driver with an HTTPS WebDriver server.
        feature: Remote WebDriver commands over HTTPS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The test tool uses browser drivers and can start a local application server.
