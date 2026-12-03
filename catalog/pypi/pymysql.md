---
schema_version: 1
id: "pymysql"
name: "pymysql"
kind: "package"
ecosystem: "pypi"
vendor: "PyMySQL"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This applies to the package’s own classical RSA password wrapping. TLS inherits Python ssl."
  sources:
    - url: "https://raw.githubusercontent.com/PyMySQL/PyMySQL/main/pymysql/_auth.py"
      title: "raw.githubusercontent.com · _auth.py"
      published: null
      accessed: "2026-12-03"
      quote: "def sha2_rsa_encrypt(password, salt, public_key):"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl and its OpenSSL build for server certificates."
  sources:
    - url: "https://pypi.org/pypi/pymysql/json"
      title: "PyPI publisher metadata for pymysql"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Python MySQL Driver"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
