---
schema_version: 1
id: "redis"
name: "redis"
kind: "package"
ecosystem: "pypi"
vendor: "redis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The async client uses a Python SSL context for TLS. Its provider, peer and credentials decide which algorithms are used."
  sources:
    - url: "https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html"
      title: "redis-py async connection source"
      published: null
      accessed: "2026-12-03"
      quote: "context = ssl.create_default_context()"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The async client uses a Python SSL context for TLS. Its provider, peer and credentials decide which algorithms are used."
  sources:
    - url: "https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html"
      title: "redis-py async connection source"
      published: null
      accessed: "2026-12-03"
      quote: "context = ssl.create_default_context()"
summary: "Check Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check Python ssl for the effective algorithms.
