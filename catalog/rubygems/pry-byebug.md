---
schema_version: 3
description: Combine 'pry' with 'byebug'.
description_source: https://rubygems.org/api/v1/gems/pry-byebug.json
latest_known_version: 3.12.0
latest_known_version_source: https://rubygems.org/api/v1/gems/pry-byebug.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: unreviewed
  phase: build
  reason: The optional pry-remote integration can attach a remote session through a separate debugger extension.
aliases: []
registry: rubygems/pry-byebug
id: pry-byebug
name: pry-byebug
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Any TLS key exchange on this path depends on the configured remote debugger transport.
  sources:
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/lib/pry-byebug/pry_remote_ext.rb
      title: deivid-rodriguez/pry-byebug v3.12.0 pry_remote_ext.rb
      published: null
      accessed: 2026-12-29
      quote: require "pry-remote"
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/lib/pry-byebug/pry_remote_ext.rb
      title: deivid-rodriguez/pry-byebug v3.12.0 pry_remote_ext.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        setup
              Pry.start @object, input: client.input_proxy, output: client.output
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/lib/byebug/processors/pry_processor.rb
      title: deivid-rodriguez/pry-byebug v3.12.0 pry_processor.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def self.start
              Byebug.start
              Setting[:autolist] = false
              Context.processor = self
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/pry-byebug.gemspec
      title: deivid-rodriguez/pry-byebug v3.12.0 pry-byebug.gemspec
      published: null
      accessed: 2026-12-29
      quote: gem.files = Dir["lib/**/*.rb", "LICENSE"]
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Server authentication on this path depends on the configured remote debugger transport.
  sources:
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/lib/pry-byebug/pry_remote_ext.rb
      title: deivid-rodriguez/pry-byebug v3.12.0 pry_remote_ext.rb
      published: null
      accessed: 2026-12-29
      quote: require "pry-remote"
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/lib/pry-byebug/pry_remote_ext.rb
      title: deivid-rodriguez/pry-byebug v3.12.0 pry_remote_ext.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        setup
              Pry.start @object, input: client.input_proxy, output: client.output
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/lib/byebug/processors/pry_processor.rb
      title: deivid-rodriguez/pry-byebug v3.12.0 pry_processor.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def self.start
              Byebug.start
              Setting[:autolist] = false
              Context.processor = self
    - url: https://raw.githubusercontent.com/deivid-rodriguez/pry-byebug/v3.12.0/pry-byebug.gemspec
      title: deivid-rodriguez/pry-byebug v3.12.0 pry-byebug.gemspec
      published: null
      accessed: 2026-12-29
      quote: gem.files = Dir["lib/**/*.rb", "LICENSE"]
summary: Ordinary stepping uses Byebug locally. The gem also ships an optional pry-remote extension that passes a remote client’s input and output to Pry. The transport depends on that separate extension.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/deivid-rodriguez/pry-byebug
dependencies:
  - target: rubygems/byebug
    constraint: ~> 13.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/pry-byebug/versions/3.12.0.json
    basis: declared
    relationship: context
    scope: The stepping processor calls Byebug.start. Remote input and output use the optional pry-remote integration.
  - target: rubygems/pry
    constraint: ">= 0.13, < 0.17"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/pry-byebug/versions/3.12.0.json
    basis: declared
---

Ordinary stepping uses Byebug locally. The gem also ships an optional pry-remote extension that passes a remote client’s input and output to Pry. The transport depends on that separate extension.
