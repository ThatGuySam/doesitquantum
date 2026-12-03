---
schema_version: 1
id: "python3-saml"
name: "python3-saml"
kind: "package"
ecosystem: "pypi"
vendor: "SAML-Toolkits"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The SAML XML encryption path uses RSA key wrapping."
  sources:
    - url: "https://raw.githubusercontent.com/SAML-Toolkits/python3-saml/master/src/onelogin/saml2/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA_OAEP_MGF1P"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The built-in XML signature algorithm set is classical."
  sources:
    - url: "https://raw.githubusercontent.com/SAML-Toolkits/python3-saml/master/src/onelogin/saml2/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA_SHA256"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
