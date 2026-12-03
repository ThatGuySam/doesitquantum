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
  status: "pq-opt-in"
  since_version: "October 2026 Windows security update"
  algorithm: "ML-DSA"
  note: "Microsoft documents ML-DSA certificate authentication in Windows 11 24H2 and later and Windows Server 2025 with the October 2026 security update. The client or server must use Schannel and have the appropriate certificate and peer support."
  sources:
    - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
      title: "Preparing for a Post-Quantum Future with TLS in Windows"
      published: "2026-11-17"
      accessed: "2026-12-03"
      quote: "With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."
summary: "On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649"
docs_title: "ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography"
how_to_check: "On updated Windows enable a supported hybrid group in Schannel and confirm the SDK uses that TLS provider."
effective: "Windows 11 / Server 2025 (GA announced 2026-07-14)"
statements:
  - url: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619"
    title: "Preparing for a Post-Quantum Future with TLS in Windows | Microsoft Community Hub"
    publisher: "Microsoft Azure"
    published: "2026-11-17"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "With the October 2026 security update, Windows expands that foundation with pure post-quantum key exchange and authentication."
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

- [Preparing for a Post-Quantum Future with TLS in Windows &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619>) · 2026-11-17
- [ASP.NET, Kestrel and Schannel GA with TLS 1.3 Post-Quantum Cryptography &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649>) · 2026-07-14
