---
schema_version: 1
id: "azure-sdk"
name: "Windows Schannel-based SDK clients"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "Windows 11 / Server 2025 (GA announced 2026-07-14)"
  algorithm: "Hybrid ML-KEM"
  note: ""
  sources:
    - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649"
      title: "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography"
      published: "2026-07-14"
      accessed: "2026-12-03"
      quote: "the PQC groups are not enabled by default, so you must set them up."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649"
docs_title: "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography"
how_to_check: "On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider."
effective: "Windows 11 / Server 2025 (GA announced 2026-07-14)"
statements:
  - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649"
    title: "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography | Microsoft Community Hub"
    publisher: "Microsoft Azure"
    published: "2026-07-14"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Hybrid TLS using ML-KEM key exchange groups is now generally available (GA) in Windows 11 and Windows Server 2025."
---

On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider.

## Official statements

- [ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649>) · 2026-07-14
