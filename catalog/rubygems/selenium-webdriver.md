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
---

The package communicates over WebDriver HTTP and WebSocket protocols and can download browser drivers.
