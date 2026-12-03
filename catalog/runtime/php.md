---
schema_version: 1
id: "php"
name: "PHP OpenSSL streams"
kind: "runtime"
ecosystem: "runtime"
vendor: "PHP Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5 for compatible PHP 8.1–8.x builds; PHP 8.0 documents an OpenSSL upper bound below 3.0."
  sources:
    - url: "https://www.php.net/manual/en/openssl.requirements.php"
      title: "PHP: Requirements - Manual"
      published: null
      accessed: "2026-12-03"
      quote: ">= 1.1.1, < 4.0"
    - url: "https://raw.githubusercontent.com/php/php-src/PHP-8.4/ext/openssl/xp_ssl.c"
      title: "raw.githubusercontent.com/php/php-src/PHP-8.4/ext/openssl/xp_ssl.c"
      published: null
      accessed: "2026-12-03"
      quote: "SSL_CTX_set_ecdh_auto(ctx, 1);"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://www.php.net/manual/en/openssl.requirements.php"
      title: "PHP: Requirements - Manual"
      published: null
      accessed: "2026-12-03"
      quote: "PHP 7.1-8.0 requires OpenSSL >= 1.0.1, < 3.0."
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://www.php.net/manual/en/openssl.requirements.php"
      title: "PHP: Requirements - Manual"
      published: null
      accessed: "2026-12-03"
      quote: ">= 1.1.1, < 4.0"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "Check the OpenSSL library reported by the PHP installation serving the application."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.php.net"
statements:
  - url: "https://www.php.net/releases/8.6/en.php"
    title: "PHP 8.6 release announcement"
    published: "2026-11-19"
    accessed: "2026-12-03"
    quote: "The Sodium extension adds post-quantum key encapsulation (X-Wing and ML-KEM-768), IP address encryption, and the SHAKE and TurboSHAKE extendable-output functions."
    publisher: "PHP"
    kind: "release-notes"
---

Check the OpenSSL library reported by the PHP installation serving the application.

## Official statements

- [PHP 8.6 release announcement](<https://www.php.net/releases/8.6/en.php>) · 2026-11-19
