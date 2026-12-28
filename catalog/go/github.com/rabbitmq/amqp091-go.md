---
schema_version: 3
description: RabbitMQ’s Go client sends and receives messages using AMQP 0.9.1.
description_source: https://raw.githubusercontent.com/rabbitmq/amqp091-go/v1.17.0/README.md
latest_known_version: v1.17.0
latest_known_version_source: https://proxy.golang.org/github.com/rabbitmq/amqp091-go/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: applicable
  reason_code: direct
  reason: The client opens a TCP connection to a message broker and uses TLS for the amqps scheme.
aliases: []
registry: go/github.com/rabbitmq/amqp091-go
id: github.com/rabbitmq/amqp091-go
name: github.com/rabbitmq/amqp091-go
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The amqps scheme uses Go TLS. The client build, configuration and broker determine the negotiated group.
  sources:
    - url: https://raw.githubusercontent.com/rabbitmq/amqp091-go/v1.17.0/connection.go
      title: RabbitMQ Go client v1.17.0 connection setup
      published: null
      accessed: 2026-12-28
      quote: |-
        Dial uses the zero value of tls.Config when it encounters an amqps://
        // scheme.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The TLS configuration and the broker’s certificate chain determine authentication.
  sources:
    - url: https://raw.githubusercontent.com/rabbitmq/amqp091-go/v1.17.0/connection.go
      title: RabbitMQ Go client v1.17.0 custom TLS configuration
      published: null
      accessed: 2026-12-28
      quote: DialTLS uses the provided tls.Config when encountering an amqps:// scheme.
summary: For amqps connections, the client uses Go TLS. The negotiated key exchange and certificate signatures remain unknown.
last_verified: 2026-12-28
confidence: unverified
upstream_url: https://github.com/rabbitmq/amqp091-go
dependencies:
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/rabbitmq/amqp091-go/@v/v1.17.0.mod
    basis: declared
    phase: build
---

For amqps connections, the client uses Go TLS. The negotiated key exchange and certificate signatures remain unknown.

[Dial and DialTLS](https://raw.githubusercontent.com/rabbitmq/amqp091-go/v1.17.0/connection.go) differ in who selects the TLS configuration. This assessment covers the client connection to a broker.
