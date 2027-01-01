---
schema_version: 3
description: google-cloud-env provides information on the Google Cloud Platform hosting environment.
description_source: https://rubygems.org/api/v1/gems/google-cloud-env.json
latest_known_version: 2.4.3
latest_known_version_source: https://rubygems.org/api/v1/gems/google-cloud-env.json
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Google Cloud Env sends compute metadata requests through Faraday.
aliases: []
registry: rubygems/google-cloud-env
id: google-cloud-env
name: google-cloud-env
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The compute metadata client uses Faraday. Check the configured host and connection settings."
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Google Cloud Env sends compute metadata requests through Faraday.
last_verified: 2027-01-01
confidence: unverified
statement_hosts:
  - raw.githubusercontent.com/googleapis
statements:
  - url: https://raw.githubusercontent.com/googleapis/ruby-cloud-env/google-cloud-env/v2.4.3/lib/google/cloud/env/compute_metadata.rb
    title: Google Cloud Env 2.4.3 metadata connection
    publisher: Google Cloud
    published: null
    accessed: 2027-01-01
    kind: documentation
    quote: "@connection = Faraday.new url: host"
upstream_url: https://github.com/googleapis/ruby-cloud-env
dependencies:
  - target: rubygems/base64
    constraint: ~> 0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-cloud-env/versions/2.4.3.json
    basis: declared
  - target: rubygems/faraday
    constraint: ">= 1.0, < 3.a"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-cloud-env/versions/2.4.3.json
    basis: declared
---

Google Cloud Env sends compute metadata requests through Faraday.

## Official statements

- [Google Cloud Env 2.4.3 metadata connection](<https://raw.githubusercontent.com/googleapis/ruby-cloud-env/google-cloud-env/v2.4.3/lib/google/cloud/env/compute_metadata.rb>) · read 2027-01-01
