---
schema_version: 1
id: "gcp-lb"
name: "Application and supported proxy Network Load Balancer frontends"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2026-10"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls"
      title: "Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "it has been enabled by default since October 2026."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/ssl-certificates"
      title: "SSL certificates overview | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "the public key algorithm (ECDSA or RSA) of the certificate that the load balancer selected."
summary: "Keep the default on application or supported global external and classic proxy network load balancers."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
applies_to: "new-and-existing"
effective: "October 2026"
console_url: "https://console.cloud.google.com/net-services/ssl-policies/list"
how_to_check: "Inspect the frontend SSL policy. A DEFERRED policy can turn off the hybrid default."
docs_url: "https://docs.cloud.google.com/load-balancing/docs/use-ssl-policies"
---

Keep the default on application or supported global external and classic proxy network load balancers.
