---
schema_version: 1
id: "botocore"
name: "botocore"
kind: "package"
ecosystem: "pypi"
vendor: "boto"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The standard botocore HTTPS session uses urllib3. The linked TLS provider and any optional CRT path determine negotiation."
  sources:
    - url: "https://raw.githubusercontent.com/boto/botocore/develop/botocore/httpsession.py"
      title: "botocore HTTPS session source"
      published: null
      accessed: "2026-12-03"
      quote: "from urllib3.poolmanager import PoolKey"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The standard botocore HTTPS session uses urllib3. The linked TLS provider and any optional CRT path determine negotiation."
  sources:
    - url: "https://raw.githubusercontent.com/boto/botocore/develop/botocore/httpsession.py"
      title: "botocore HTTPS session source"
      published: null
      accessed: "2026-12-03"
      quote: "from urllib3.poolmanager import PoolKey"
summary: "Check urllib3 and Python ssl or a CRT-backed path for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check urllib3 and Python ssl or a CRT-backed path for the effective algorithms.
