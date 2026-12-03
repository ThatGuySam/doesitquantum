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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: schannel on Windows or openssl on Linux; 8, 9 and 10 have platform-specific TLS behavior; 10 separately exposes an MLKem API."
  sources:
    - url: "https://learn.microsoft.com/en-us/dotnet/core/extensions/sslstream-troubleshooting"
      title: "Troubleshoot SslStream authentication issues - .NET | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Schannel on Windows) or low-level system libraries (like OpenSSL on Linux)"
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
---

Check both the OS TLS provider and the PQ API’s IsSupported property.

## Official statements

- [What&#39;s new in .NET libraries for .NET 10](<https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries>) · read 2026-12-03
