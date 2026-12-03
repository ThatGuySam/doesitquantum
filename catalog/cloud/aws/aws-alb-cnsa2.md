---
schema_version: 1
id: "aws-alb-cnsa2"
name: "Application Load Balancer CNSA 2.0 interop listener"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2026-11-20"
  algorithm: "ML-KEM-1024 (pure) with classical fallback"
  note: ""
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
      title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
      published: "2026-11-20"
      accessed: "2026-12-03"
      quote: "Post-quantum-capable clients negotiate using CNSA 2.0 ML-KEM-1024"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The announcement does not name a PQ signature algorithm or a supported certificate enrollment path."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
      title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
      published: "2026-11-20"
      accessed: "2026-12-03"
      quote: "The policies support post-quantum key exchange and digital signatures by default"
summary: "Select a CNSA 2.0 interop listener policy and verify authentication independently."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
console_url: "https://console.aws.amazon.com/ec2/"
docs_url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
docs_title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
how_to_check: "Select a CNSA 2.0 interop listener policy and verify authentication independently."
effective: "2026-11-20"
statements:
  - url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
    title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
    publisher: "Amazon Web Services"
    published: "2026-11-20"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Post-quantum-capable clients negotiate using CNSA 2.0 ML-KEM-1024, while classical-only clients fall back to CNSA 1.0 ECDHE."
---

Select a CNSA 2.0 interop listener policy and verify authentication independently.

## Official statements

- [AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS](<https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/>) · 2026-11-20
