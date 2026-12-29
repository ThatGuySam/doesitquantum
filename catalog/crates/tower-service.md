---
schema_version: 3
description: Trait representing an asynchronous, request / response based, client or server.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.3.3
latest_known_version_source: https://index.crates.io/to/we/tower-service
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The trait and forwarding implementations leave transport to the supplied service.
aliases: []
registry: crates/tower-service
id: tower-service
name: tower-service
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The forwarding call delegates transport to the supplied service.
  sources:
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        impl<'a, S, Request> Service<Request> for &'a mut S
        where
            S: Service<Request> + 'a,
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn call(&mut self, request: Request) -> S::Future {
                (**self).call(request)
            }
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        impl<S, Request> Service<Request> for Box<S>
        where
            S: Service<Request> + ?Sized,
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn call(&mut self, request: Request) -> S::Future {
                (**self).call(request)
            }
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The forwarding implementations leave authentication to the supplied service.
  sources:
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        impl<'a, S, Request> Service<Request> for &'a mut S
        where
            S: Service<Request> + 'a,
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn call(&mut self, request: Request) -> S::Future {
                (**self).call(request)
            }
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        impl<S, Request> Service<Request> for Box<S>
        where
            S: Service<Request> + ?Sized,
    - url: https://raw.githubusercontent.com/tower-rs/tower/646804d77eebf072dac180cb5e1256b9ee7e0229/tower-service/src/lib.rs
      title: tower-service 0.3.3 src/lib.rs
      published: null
      accessed: 2026-12-29
      quote: |-
        fn call(&mut self, request: Request) -> S::Future {
                (**self).call(request)
            }
summary: tower-service defines the Service trait and forwards calls through mutable references and boxes. The underlying service controls any network transport.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/tower-rs/tower
dependencies:
  - target: crates/futures
    constraint: ^0.3.22
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
  - target: crates/http
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1.6.2
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
    relationship: context
    scope: The timeout example uses Tokio’s timer and select macro to wait on the inner service.
  - target: crates/tower-layer
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/to/we/tower-service
    basis: declared
    phase: build
---

tower-service defines the Service trait and forwards calls through mutable references and boxes. The underlying service controls any network transport.
