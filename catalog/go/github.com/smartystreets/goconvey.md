---
schema_version: 3
description: "GoConvey runs Go tests and displays their results in the terminal or a browser."
description_source: https://raw.githubusercontent.com/smartystreets/goconvey/v1.8.1/README.md
latest_known_version: v1.8.1
latest_known_version_source: https://proxy.golang.org/github.com/smartystreets/goconvey/@latest
latest_known_version_checked: 2026-12-09
status_changed: '2026-12-29'
applicability:
  value: applicable
  reason_code: direct
  reason: GoConvey opens an HTTP listener and its development script uses curl to refresh web assets.
  phase: both
aliases: []
registry: go/github.com/smartystreets/goconvey
id: github.com/smartystreets/goconvey
name: github.com/smartystreets/goconvey
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The web UI uses plain HTTP on a configurable host. HTTPS key exchange for the optional asset refresh depends on the curl build and remote server.
  sources:
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: flag.StringVar(&host, "host", "127.0.0.1", "The host at which to serve http.")
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: l, err := net.Listen("tcp", fmt.Sprintf("%s:%d", host, port))
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: url := fmt.Sprintf("http://%s", addr)
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: err := ret.Serve(listener)
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/check_third_party.sh
      title: github.com/smartystreets/goconvey v1.8.1 check_third_party.sh
      published: null
      accessed: '2026-12-29'
      quote: sh ./web/client/resources/js/lib/update.sh
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/web/client/resources/js/lib/update.sh
      title: github.com/smartystreets/goconvey v1.8.1 web/client/resources/js/lib/update.sh
      published: null
      accessed: '2026-12-29'
      quote: for url in *.url; do
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/web/client/resources/js/lib/update.sh
      title: github.com/smartystreets/goconvey v1.8.1 web/client/resources/js/lib/update.sh
      published: null
      accessed: '2026-12-29'
      quote: curl --parallel --parallel-immediate --config -
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/web/client/resources/js/lib/jquery.js.url
      title: github.com/smartystreets/goconvey v1.8.1 web/client/resources/js/lib/jquery.js.url
      published: null
      accessed: '2026-12-29'
      quote: https://code.jquery.com/jquery-2.1.0.js
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The HTTP listener has no TLS certificate. The HTTPS asset refresh uses the local curl installation and the remote server’s certificate.
  sources:
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: flag.StringVar(&host, "host", "127.0.0.1", "The host at which to serve http.")
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: l, err := net.Listen("tcp", fmt.Sprintf("%s:%d", host, port))
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: url := fmt.Sprintf("http://%s", addr)
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/goconvey.go
      title: github.com/smartystreets/goconvey v1.8.1 goconvey.go
      published: null
      accessed: '2026-12-29'
      quote: err := ret.Serve(listener)
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/check_third_party.sh
      title: github.com/smartystreets/goconvey v1.8.1 check_third_party.sh
      published: null
      accessed: '2026-12-29'
      quote: sh ./web/client/resources/js/lib/update.sh
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/web/client/resources/js/lib/update.sh
      title: github.com/smartystreets/goconvey v1.8.1 web/client/resources/js/lib/update.sh
      published: null
      accessed: '2026-12-29'
      quote: for url in *.url; do
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/web/client/resources/js/lib/update.sh
      title: github.com/smartystreets/goconvey v1.8.1 web/client/resources/js/lib/update.sh
      published: null
      accessed: '2026-12-29'
      quote: curl --parallel --parallel-immediate --config -
    - url: https://raw.githubusercontent.com/smartystreets/goconvey/485adb037b3c3c978f3a8e8ad2481d5a4824d9a3/web/client/resources/js/lib/jquery.js.url
      title: github.com/smartystreets/goconvey v1.8.1 web/client/resources/js/lib/jquery.js.url
      published: null
      accessed: '2026-12-29'
      quote: https://code.jquery.com/jquery-2.1.0.js
summary: The web UI uses plain HTTP on loopback by default. The separate asset refresh script uses curl with HTTPS URLs.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/smartystreets/goconvey
dependencies:
  - target: go/github.com/jtolds/gls
    constraint: v4.20.0+incompatible
    usage: runtime
    source: https://proxy.golang.org/github.com/smartystreets/goconvey/@v/v1.8.1.mod
    basis: declared
  - target: go/github.com/smarty/assertions
    constraint: v1.15.0
    usage: runtime
    source: https://proxy.golang.org/github.com/smartystreets/goconvey/@v/v1.8.1.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/smartystreets/goconvey/@v/v1.8.1.mod
    basis: declared
    relationship: context
    scope: GoConvey loads package names and import metadata to identify test import cycles.
---

The web UI uses plain HTTP on loopback by default. The separate asset refresh script uses curl with HTTPS URLs.
