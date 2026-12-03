---
schema_version: 1
id: "dotnet"
name: ".NET"
kind: "runtime"
ecosystem: "runtime"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "SslStream inherits the system TLS provider. On Linux with stock OpenSSL 3.5 and default groups the library offers the hybrid; the .NET release alone does not identify the provider, policy or peer."
  sources:
    - url: "https://learn.microsoft.com/en-us/dotnet/core/extensions/sslstream-troubleshooting"
      title: "Troubleshoot SslStream authentication issues"
      published: null
      accessed: "2026-12-03"
      quote: "interop with either the OS API (such as Schannel on Windows) or low-level system libraries (like OpenSSL on Linux)"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "OpenSSL 3.5 supported TLS groups"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
signatures:
  status: "pq-opt-in"
  since_version: "10"
  algorithm: "ML-DSA, SLH-DSA"
  note: "Use supported System.Security.Cryptography types on a capable platform."
  sources:
    - url: "https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries"
      title: "What's new in .NET libraries for .NET 10 | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: ".NET 10 includes support for three new asymmetric algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204), and SLH-DSA (FIPS 205)."
summary: "Check both the OS TLS provider and the PQ API’s IsSupported property."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "learn.microsoft.com"
statements:
  - url: "https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries"
    title: "What's new in .NET libraries for .NET 10"
    publisher: "Microsoft"
    published: null
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: ".NET 10 includes support for three new asymmetric algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204), and SLH-DSA (FIPS 205)."
  - url: "https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography"
    title: "Cross-platform cryptography in .NET"
    published: null
    accessed: "2026-12-03"
    quote: "MLDsaOpenSsl: OpenSSL 3.5.0+"
    publisher: "Microsoft"
    kind: "documentation"
---

Check both the OS TLS provider and the PQ API’s IsSupported property.

## Official statements

- [What&#39;s new in .NET libraries for .NET 10](<https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries>) · read 2026-12-03
- [Cross-platform cryptography in .NET](<https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography>) · read 2026-12-03
