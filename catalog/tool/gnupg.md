---
schema_version: 1
id: "gnupg"
name: "GnuPG"
kind: "app"
ecosystem: "tool"
vendor: "GnuPG Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2.5.0"
  algorithm: "hybrid Kyber / ML-KEM + ECC"
  note: "2.5.0 introduced the pqc key-generation option; stable 2.5.24 supports RFC 9980 encryption in 9980 mode."
  sources:
    - url: "https://raw.githubusercontent.com/gpg/gnupg/master/NEWS"
      title: "raw.githubusercontent.com/gpg/gnupg/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "Allow algo string \"pqc\" for --quick-gen-key."
    - url: "https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html"
      title: "[Announce] GnuPG 2.5.24 and Gpg4win 5.1.1 released"
      published: null
      accessed: "2026-12-03"
      quote: "In 9980 mode support PQC encryption using ML-KEM"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "2.5.24 recognizes composite signing IDs but its algorithm-support check lacks a backend mapping; a working stable OpenPGP signing path was not verified."
  sources:
    - url: "https://raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c"
      title: "raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c"
      published: null
      accessed: "2026-12-03"
      quote: "if (!ga) return gpg_error (GPG_ERR_PUBKEY_ALGO);"
    - url: "https://raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c"
      title: "raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c"
      published: null
      accessed: "2026-12-03"
      quote: "case PUBKEY_ALGO_MLD87_448: use = PUBKEY_USAGE_CERT | PUBKEY_USAGE_SIG;"
summary: "Check the actual recipient subkey and OpenPGP profile."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "lists.gnupg.org"
statements:
  - url: "https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html"
    title: "GnuPG 2.5.24 release announcement"
    published: "2026-09-23"
    accessed: "2026-12-03"
    quote: "In 9980 mode support PQC encryption using ML-KEM (aka Kyber)"
    publisher: "GnuPG"
    kind: "release-notes"
---

Check the actual recipient subkey and OpenPGP profile.

## Official statements

- [GnuPG 2.5.24 release announcement](<https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html>) · 2026-09-23
