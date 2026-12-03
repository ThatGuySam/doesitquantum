---
schema_version: 1
id: "aws-nlb-console"
name: "Network Load Balancer (new console listener)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html"
      title: "Security policies for your Network Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "Console – The default security policy is ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/tls-listener-certificates.html"
      title: "Server certificates for your Network Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "Supported key algorithms RSA 1024-bit RSA 2048-bit RSA 3072-bit ECDSA 256-bit ECDSA 384-bit ECDSA 521-bit"
summary: "Keep the console default and connect with a TLS 1.3 client that offers ML-KEM."
last_verified: "2026-12-03"
confidence: "unverified"
---

Keep the console default and connect with a TLS 1.3 client that offers ML-KEM.
