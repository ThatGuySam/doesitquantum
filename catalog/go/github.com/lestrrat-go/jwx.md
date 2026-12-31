---
schema_version: 3
description: Package jwx contains tools that deal with the various JWx (JOSE) technologies such as JWT, JWS, JWE, etc in Go.
description_source: https://pkg.go.dev/github.com/lestrrat-go/jwx/v4
latest_known_version: v4.10.0
latest_known_version_source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v4/@latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - go/github.com/lestrrat-go/jwx/v2
  - go/github.com/lestrrat-go/jwx/v3
  - go/github.com/lestrrat-go/jwx/v4
registry: go/github.com/lestrrat-go/jwx/v4
id: github.com/lestrrat-go/jwx
name: JWX
kind: package
ecosystem: go
vendor: lestrrat-go
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  requires: [api-call, preview]
  since_version: v4.0.0
  algorithm: ML-KEM and hybrids
  note: For post-quantum JWE, v4.7.2 recommends the experimental hpkepq extension. Its keys and messages are incompatible with the mlkem extension.
  sources:
    - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
      title: lestrrat-go/jwx v4.0.0 release notes
      published: 2026-04-19
      accessed: 2026-12-03
      quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
    - id: hpke-guide
      url: https://raw.githubusercontent.com/lestrrat-go/jwx/v4.7.2/docs/10-extensions.md
      title: JWX v4.7.2 extension guidance
      published: null
      accessed: 2026-12-20
      quote: "Prefer `hpkepq` for post-quantum JWE because it follows the JOSE working group's current HPKE post-quantum draft."
    - id: hpke-compat
      url: https://raw.githubusercontent.com/lestrrat-go/jwx/v4.7.2/README.md
      title: JWX v4.7.2 extension compatibility
      published: null
      accessed: 2026-12-20
      quote: "Both extensions are experimental, and their keys and messages are incompatible."
    - url: "https://raw.githubusercontent.com/lestrrat-go/jwx/v4.8.0/docs/10-extensions.md"
      title: "jwx experimental HPKE extension example"
      published: null
      accessed: "2026-12-28"
      quote: "encrypted, _ := jwe.Encrypt(payload, jwe.WithKey(hpkepq.HPKE9KE(), sk.PublicKey()))"
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: v4.0.0
  algorithm: ML-DSA
  note: Register the companion module or use the native implementation introduced in v4.4.0 on Go 1.27.
  sources:
    - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
      title: lestrrat-go/jwx v4.0.0 release notes
      published: 2026-04-19
      accessed: 2026-12-03
      quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
    - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.4.0
      title: lestrrat-go/jwx v4.4.0 release notes
      published: 2026-08-20
      accessed: 2026-12-03
      quote: implement ML-DSA natively on Go 1.27
    - url: "https://raw.githubusercontent.com/lestrrat-go/jwx/v4.8.0/jws/mldsa_test.go"
      title: "jwx ML-DSA JWS example"
      published: null
      accessed: "2026-12-28"
      quote: "signed, err := jws.Sign(payload, jws.WithKey(jwa.MLDSA65(), signer))"
summary: "Choose a compatible JWE extension for post-quantum encryption. On Go 1.27 the library supports ML-DSA signatures natively."
last_verified: 2026-12-20
confidence: primary
headline_scope: file-encryption
scope_sources:
  - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
    title: lestrrat-go/jwx v4.0.0 release notes
    published: 2026-04-19
    accessed: 2026-12-03
    quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
    id: key-exchange-1
  - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
    title: lestrrat-go/jwx v4.0.0 release notes
    published: 2026-04-19
    accessed: 2026-12-03
    quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
    id: signatures-1
  - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.4.0
    title: lestrrat-go/jwx v4.4.0 release notes
    published: 2026-08-20
    accessed: 2026-12-03
    quote: implement ML-DSA natively on Go 1.27
    id: signatures-2
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/lestrrat-go/jwx/v4.8.0/docs/10-extensions.md"
    title: "jwx experimental HPKE extension example"
    published: null
    accessed: "2026-12-28"
    quote: "encrypted, _ := jwe.Encrypt(payload, jwe.WithKey(hpkepq.HPKE9KE(), sk.PublicKey()))"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/lestrrat-go/jwx/v4.8.0/jws/mldsa_test.go"
    title: "jwx ML-DSA JWS example"
    published: null
    accessed: "2026-12-28"
    quote: "signed, err := jws.Sign(payload, jws.WithKey(jwa.MLDSA65(), signer))"
scopes:
  - id: file-encryption
    label: Local JOSE encryption and signatures
    operation: file-encryption
    plane: at-rest
    applies_when: The application selects a compatible JWE extension and key for ML-KEM encryption or uses a companion module or Go 1.27 for ML-DSA signatures.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: For post-quantum JWE, v4.7.2 recommends the experimental hpkepq extension. Its keys and messages are incompatible with the mlkem extension.
        basis: primary
        since_version: v4.0.0
        algorithm: ML-KEM and hybrids
        source_refs:
          - key-exchange-1
          - hpke-guide
          - hpke-compat
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Register the companion module or use the native implementation introduced in v4.4.0 on Go 1.27.
        basis: primary
        since_version: v4.0.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
versions:
  - version: v2.1.7
    released: 2026-06-29
    source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.info
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: ECDH-ES or RSA for asymmetric key management
      note: The v2.1.7 built-in JWE algorithm list uses classical asymmetric key management or symmetric algorithms.
      sources:
        - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v2.1.7/jwa/key_encryption_gen.go
          title: JWX 2.1.7 supported key management algorithms
          published: null
          accessed: 2026-12-03
          quote: ECDH_ES KeyEncryptionAlgorithm = "ECDH-ES" // ECDH-ES
    signatures:
      status: not-pq
      since_version: null
      algorithm: RSA, ECDSA, EdDSA or HMAC
      note: The v2.1.7 built-in JWS algorithm registry lists classical or symmetric algorithms.
      sources:
        - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v2.1.7/jwa/signature_gen.go
          title: JWX 2.1.7 supported signature algorithms
          published: null
          accessed: 2026-12-03
          quote: EdDSA SignatureAlgorithm = "EdDSA" // EdDSA signature algorithms
    summary: Review the package’s key exchange and signature paths where it is used.
    scopes:
      - id: file-encryption
        label: Local JOSE encryption and signatures
        operation: file-encryption
        plane: at-rest
        applies_when: Review the package’s key exchange and signature paths where it is used.
        roles:
          - local
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: local
            capability: key_exchange
            status: not-pq
            note: The v2.1.7 built-in JWE algorithm list uses classical asymmetric key management or symmetric algorithms.
            basis: primary
            since_version: null
            algorithm: ECDH-ES or RSA for asymmetric key management
            source_refs:
              - key-exchange-1
          - role: local
            capability: signatures
            status: not-pq
            note: The v2.1.7 built-in JWS algorithm registry lists classical or symmetric algorithms.
            basis: primary
            since_version: null
            algorithm: RSA, ECDSA, EdDSA or HMAC
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: file-encryption
    scope_sources:
      - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v2.1.7/jwa/key_encryption_gen.go
        title: JWX 2.1.7 supported key management algorithms
        published: null
        accessed: 2026-12-03
        quote: ECDH_ES KeyEncryptionAlgorithm = "ECDH-ES" // ECDH-ES
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v2.1.7/jwa/signature_gen.go
        title: JWX 2.1.7 supported signature algorithms
        published: null
        accessed: 2026-12-03
        quote: EdDSA SignatureAlgorithm = "EdDSA" // EdDSA signature algorithms
        id: signatures-1
    registry: go/github.com/lestrrat-go/jwx/v2
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
    dependencies:
      - target: go/github.com/decred/dcrd/dcrec/secp256k1/v4
        constraint: v4.4.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/github.com/goccy/go-json
        constraint: v0.10.6
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/github.com/lestrrat-go/blackmagic
        constraint: v1.0.4
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/github.com/lestrrat-go/httprc
        constraint: v1.0.6
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/github.com/lestrrat-go/iter
        constraint: v1.0.2
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/github.com/lestrrat-go/option
        constraint: v1.0.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/github.com/segmentio/asm
        constraint: v1.2.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/github.com/stretchr/testify
        constraint: v1.11.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
      - target: go/golang.org/x/crypto
        constraint: v0.53.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v2/@v/v2.1.7.mod
        basis: declared
  - version: v3.5.1
    released: 2026-12-02
    source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.info
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: ECDH-ES or RSA for asymmetric key management
      note: The v3.5.1 built-in JWE algorithm list uses classical asymmetric key management or symmetric algorithms.
      sources:
        - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.5.1/jwa/key_encryption_gen.go
          title: JWX 3.5.1 built-in key management registry
          published: null
          accessed: 2026-12-03
          quote: // builtin values for KeyEncryptionAlgorithm algorithms := make([]KeyEncryptionAlgorithm, 19)
    signatures:
      status: not-pq
      since_version: null
      algorithm: RSA, ECDSA, EdDSA or HMAC
      note: The v3.5.1 built-in JWS algorithm registry lists classical or symmetric algorithms. The separate v4 module has its own post-quantum support.
      sources:
        - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.5.1/jwa/signature_gen.go
          title: JWX 3.5.1 built-in signature registry
          published: null
          accessed: 2026-12-03
          quote: // builtin values for SignatureAlgorithm algorithms := make([]SignatureAlgorithm, 16)
    summary: Review the package’s key exchange and signature paths where it is used.
    scopes:
      - id: file-encryption
        label: Local JOSE encryption and signatures
        operation: file-encryption
        plane: at-rest
        applies_when: Review the package’s key exchange and signature paths where it is used.
        roles:
          - local
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: local
            capability: key_exchange
            status: not-pq
            note: The v3.5.1 built-in JWE algorithm list uses classical asymmetric key management or symmetric algorithms.
            basis: primary
            since_version: null
            algorithm: ECDH-ES or RSA for asymmetric key management
            source_refs:
              - key-exchange-1
          - role: local
            capability: signatures
            status: not-pq
            note: The v3.5.1 built-in JWS algorithm registry lists classical or symmetric algorithms. The separate v4 module has its own post-quantum support.
            basis: primary
            since_version: null
            algorithm: RSA, ECDSA, EdDSA or HMAC
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: file-encryption
    scope_sources:
      - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.5.1/jwa/key_encryption_gen.go
        title: JWX 3.5.1 built-in key management registry
        published: null
        accessed: 2026-12-03
        quote: // builtin values for KeyEncryptionAlgorithm algorithms := make([]KeyEncryptionAlgorithm, 19)
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.5.1/jwa/signature_gen.go
        title: JWX 3.5.1 built-in signature registry
        published: null
        accessed: 2026-12-03
        quote: // builtin values for SignatureAlgorithm algorithms := make([]SignatureAlgorithm, 16)
        id: signatures-1
    registry: go/github.com/lestrrat-go/jwx/v3
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
    dependencies:
      - target: go/github.com/decred/dcrd/dcrec/secp256k1/v4
        constraint: v4.4.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/goccy/go-json
        constraint: v0.12.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/lestrrat-go/blackmagic
        constraint: v1.0.4
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/lestrrat-go/dsig
        constraint: v1.4.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/lestrrat-go/dsig-secp256k1
        constraint: v1.0.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/lestrrat-go/httprc/v3
        constraint: v3.0.6
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/lestrrat-go/option/v2
        constraint: v2.0.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/segmentio/asm
        constraint: v1.2.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/stretchr/testify
        constraint: v1.12.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
      - target: go/github.com/valyala/fastjson
        constraint: v1.6.10
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.5.1.mod
        basis: declared
  - version: v3.6.0
    released: '2026-12-29'
    source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.info
    key_exchange:
      status: not-pq
      since_version: null
      algorithm: ECDH-ES or RSA for asymmetric key management
      note: The built-in v3.6.0 JWE registry lists ECDH-ES and RSA for asymmetric key management.
      sources:
        - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.6.0/jwa/key_encryption_gen.go
          title: JWX v3.6.0 JWE key management registry
          published: null
          accessed: '2026-12-29'
          quote: "// builtin values for KeyEncryptionAlgorithm\n\talgorithms := make([]KeyEncryptionAlgorithm, 19)"
    signatures:
      status: not-pq
      since_version: null
      algorithm: RSA, ECDSA, EdDSA, Ed25519 or HMAC
      note: The built-in v3.6.0 JWS signing methods use classical signatures or a symmetric MAC.
      sources:
        - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.6.0/jwa/signature_gen.go
          title: JWX v3.6.0 JWS signatures registry
          published: null
          accessed: '2026-12-29'
          quote: "// builtin values for SignatureAlgorithm\n\talgorithms := make([]SignatureAlgorithm, 16)"
    summary: JWX v3.6.0 uses classical or symmetric algorithms for built-in JWE key management and JWS signatures. The v4 module has a separate registry.
    scopes:
      - id: file-encryption
        label: Local JOSE encryption and signatures
        operation: file-encryption
        plane: at-rest
        applies_when: JWX v3.6.0 uses classical or symmetric algorithms for built-in JWE key management and JWS signatures. The v4 module has a separate registry.
        roles:
          - local
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
        claims:
          - role: local
            capability: key_exchange
            status: not-pq
            note: The built-in v3.6.0 JWE registry lists ECDH-ES and RSA for asymmetric key management.
            basis: primary
            since_version: null
            algorithm: ECDH-ES or RSA for asymmetric key management
            source_refs:
              - key-exchange-1
          - role: local
            capability: signatures
            status: not-pq
            note: The built-in v3.6.0 JWS signing methods use classical signatures or a symmetric MAC.
            basis: primary
            since_version: null
            algorithm: RSA, ECDSA, EdDSA, Ed25519 or HMAC
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: file-encryption
    scope_sources:
      - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.6.0/jwa/key_encryption_gen.go
        title: JWX v3.6.0 JWE key management registry
        published: null
        accessed: '2026-12-29'
        quote: "// builtin values for KeyEncryptionAlgorithm\n\talgorithms := make([]KeyEncryptionAlgorithm, 19)"
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/lestrrat-go/jwx/v3.6.0/jwa/signature_gen.go
        title: JWX v3.6.0 JWS signatures registry
        published: null
        accessed: '2026-12-29'
        quote: "// builtin values for SignatureAlgorithm\n\talgorithms := make([]SignatureAlgorithm, 16)"
        id: signatures-1
    registry: go/github.com/lestrrat-go/jwx/v3
    applicability:
      value: applicable
      reason_code: direct
      reason: JWX handles encrypted and signed JOSE messages locally.
    dependencies:
      - target: go/github.com/decred/dcrd/dcrec/secp256k1/v4
        constraint: v4.4.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/goccy/go-json
        constraint: v0.12.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/lestrrat-go/blackmagic
        constraint: v1.0.4
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/lestrrat-go/dsig
        constraint: v1.4.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/lestrrat-go/dsig-secp256k1
        constraint: v1.0.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/lestrrat-go/httprc/v3
        constraint: v3.0.6
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/lestrrat-go/option/v2
        constraint: v2.0.0
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/segmentio/asm
        constraint: v1.2.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/stretchr/testify
        constraint: v1.12.1
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
      - target: go/github.com/valyala/fastjson
        constraint: v1.6.10
        usage: runtime
        source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v3/@v/v3.6.0.mod
        basis: declared
  - version: v4.7.1
    released: 2026-12-02
    source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v4/@v/v4.7.1.info
    key_exchange:
      status: pq-opt-in
      since_version: v4.0.0
      algorithm: ML-KEM and hybrids
      note: Register the companion module and select a JWE algorithm.
      sources:
        - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
          title: lestrrat-go/jwx v4.0.0 release notes
          published: 2026-04-19
          accessed: 2026-12-03
          quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
    signatures:
      status: pq-opt-in
      since_version: v4.0.0
      algorithm: ML-DSA
      note: Register the companion module or use the native implementation introduced in v4.4.0 on Go 1.27.
      sources:
        - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
          title: lestrrat-go/jwx v4.0.0 release notes
          published: 2026-04-19
          accessed: 2026-12-03
          quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
        - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.4.0
          title: lestrrat-go/jwx v4.4.0 release notes
          published: 2026-08-20
          accessed: 2026-12-03
          quote: implement ML-DSA natively on Go 1.27
    summary: Check the recorded algorithm, minimum version and provider for the feature you use.
    scopes:
      - id: file-encryption
        label: Local JOSE encryption and signatures
        operation: file-encryption
        plane: at-rest
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        roles:
          - local
        role_coverage: complete
        role_source_refs:
          - key-exchange-1
          - signatures-1
          - signatures-2
        claims:
          - role: local
            capability: key_exchange
            status: pq-opt-in
            note: Register the companion module and select a JWE algorithm.
            basis: primary
            since_version: v4.0.0
            algorithm: ML-KEM and hybrids
            source_refs:
              - key-exchange-1
          - role: local
            capability: signatures
            status: pq-opt-in
            note: Register the companion module or use the native implementation introduced in v4.4.0 on Go 1.27.
            basis: primary
            since_version: v4.0.0
            algorithm: ML-DSA
            source_refs:
              - signatures-1
              - signatures-2
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: file-encryption
    scope_sources:
      - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
        title: lestrrat-go/jwx v4.0.0 release notes
        published: 2026-04-19
        accessed: 2026-12-03
        quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
        id: key-exchange-1
      - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.0.0
        title: lestrrat-go/jwx v4.0.0 release notes
        published: 2026-04-19
        accessed: 2026-12-03
        quote: ML-KEM and ML-DSA, HPKE (+Hybrid) are supported through companion modules.
        id: signatures-1
      - url: https://github.com/lestrrat-go/jwx/releases/tag/v4.4.0
        title: lestrrat-go/jwx v4.4.0 release notes
        published: 2026-08-20
        accessed: 2026-12-03
        quote: implement ML-DSA natively on Go 1.27
        id: signatures-2
    registry: go/github.com/lestrrat-go/jwx/v4
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
dependencies:
  - target: go/github.com/lestrrat-go/dsig
    constraint: v1.5.1
    usage: runtime
    source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v4/@v/v4.10.0.mod
    basis: declared
  - target: go/github.com/lestrrat-go/option/v3
    constraint: v3.0.0-alpha1
    usage: runtime
    source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v4/@v/v4.10.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/lestrrat-go/jwx/v4/@v/v4.10.0.mod
    basis: declared
---

Choose a compatible JWE extension for post-quantum encryption. On Go 1.27 the library supports ML-DSA signatures natively.
