---
schema_version: 3
description: .NET is a platform for building and running applications.
description_source: https://learn.microsoft.com/en-us/dotnet/core/introduction
latest_known_version: 11.0.1
latest_known_version_source: https://dotnetcli.blob.core.windows.net/dotnet/release-metadata/releases-index.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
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
    - url: "https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/libraries"
      title: "ML-KEM recipients in .NET 11 EnvelopedCms"
      published: null
      accessed: "2026-12-16"
      quote: "The Cryptographic Message Syntax (CMS) API, EnvelopedCms, can encrypt and decrypt messages by using ML-KEM key encapsulation mechanism (KEM) recipients. Support is limited to the pure ML-KEM algorithm, and it's available only on non-Windows platforms."
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "10"
  algorithm: "ML-DSA, SLH-DSA"
  note: "Use supported System.Security.Cryptography types on a capable platform."
  sources:
    - url: "https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries"
      title: "What's new in .NET libraries for .NET 10 | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: ".NET 10 includes support for three new asymmetric algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204), and SLH-DSA (FIPS 205)."
    - url: "https://raw.githubusercontent.com/dotnet/runtime/v10.0.0/src/libraries/Common/src/System/Security/Cryptography/MLDsa.cs"
      title: ".NET 10 MLDsa key generation"
      published: null
      accessed: "2026-12-28"
      quote: "public static MLDsa GenerateKey(MLDsaAlgorithm algorithm)"
    - url: "https://raw.githubusercontent.com/dotnet/runtime/v10.0.0/src/libraries/Common/src/System/Security/Cryptography/SlhDsa.cs"
      title: ".NET 10 SlhDsa key generation"
      published: null
      accessed: "2026-12-28"
      quote: "public static SlhDsa GenerateKey(SlhDsaAlgorithm algorithm)"
summary: "Check both the OS TLS provider and the PQ API’s IsSupported property."
last_verified: "2026-12-16"
confidence: "primary"
statement_hosts:
  - "learn.microsoft.com"
statements:
  - url: "https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/libraries"
    title: "What's new in .NET libraries for .NET 11"
    publisher: "Microsoft"
    published: null
    accessed: "2026-12-08"
    kind: "release-notes"
    quote: "CompositeMLKem and Hpke are experimental in .NET 11 and might change."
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
headline_scope: tls
scope_sources:
  - url: https://learn.microsoft.com/en-us/dotnet/core/extensions/sslstream-troubleshooting
    title: Troubleshoot SslStream authentication issues - .NET | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Schannel on Windows) or low-level system libraries (like OpenSSL on Linux)
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries
    title: What's new in .NET libraries for .NET 10 | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: '.NET 10 includes support for three new asymmetric algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204), and SLH-DSA (FIPS 205).'
    id: signatures-1
scopes:
  - id: tls
    label: .NET SslStream TLS
    operation: tls
    plane: data
    applies_when: The platform TLS implementation used by SslStream on the installed .NET build.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The TLS implementation varies by OS and by the active platform provider.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: needs-info
        note: The TLS implementation varies by OS and by the active platform provider.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: system-tls
        target: tool/schannel
        version_constraint: Installed Windows Schannel build
        applies_when: The platform TLS implementation used by SslStream on the installed .NET build.
        feature: Windows SslStream provider
        source_refs:
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: Determine the servicing level and group policy.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: system-tls
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: The platform TLS implementation used by SslStream on the installed .NET build.
        feature: Selected OpenSSL TLS implementation
        source_refs:
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: Check the Linux system library and effective TLS group list.
  - id: mldsa-api
    label: .NET 10 ML-DSA API
    operation: signing
    plane: data
    applies_when: An application invoking the .NET 10 ML-DSA API on a platform where IsSupported is true.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Use supported System.Security.Cryptography types on a capable platform.
        basis: primary
        since_version: '10'
        algorithm: ML-DSA, SLH-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: tool/schannel
    constraint: Windows SslStream
    basis: inferred
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/dotnet/core/extensions/sslstream-troubleshooting
  - target: tool/openssl
    constraint: Linux SslStream with the system OpenSSL
    basis: inferred
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/dotnet/core/extensions/sslstream-troubleshooting
---

Check both the OS TLS provider and the PQ API’s IsSupported property.

[.NET 11](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/libraries) supports pure ML-KEM recipients for CMS message encryption and decryption on non-Windows platforms only. This API is separate from SslStream’s TLS negotiation.

## Official statements

- [What&#39;s new in .NET libraries for .NET 11](<https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/libraries>) · read 2026-12-08
- [What&#39;s new in .NET libraries for .NET 10](<https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries>) · read 2026-12-03
- [Cross-platform cryptography in .NET](<https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography>) · read 2026-12-03
