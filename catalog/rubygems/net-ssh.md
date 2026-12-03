---
schema_version: 1
id: "net-ssh"
name: "net-ssh"
kind: "package"
ecosystem: "rubygems"
vendor: "net-ssh"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported key exchange algorithms are classical and ML-KEM is tracked in PR 1005."
  sources:
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/master/lib/net/ssh/transport/algorithms.rb"
      title: "raw.githubusercontent.com · algorithms.rb"
      published: null
      accessed: "2026-12-03"
      quote: "kex: %w[ecdh-sha2-nistp521"
    - url: "https://github.com/net-ssh/net-ssh/pull/1005"
      title: "Open upstream tracker"
      published: "2026-06-19"
      accessed: "2026-12-03"
      quote: "Add OpenSSL-backed ML-KEM key exchange"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released host and user authentication lists are classical."
  sources:
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/master/lib/net/ssh/transport/algorithms.rb"
      title: "raw.githubusercontent.com · algorithms.rb"
      published: null
      accessed: "2026-12-03"
      quote: "host_key: %w[ecdsa-sha2-nistp521-cert-v01@openssh.com"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
