---
schema_version: 1
id: "firefox"
name: "Mozilla Firefox"
kind: "app"
ecosystem: "tool"
vendor: "Mozilla"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "132 (desktop, final ML-KEM)"
  algorithm: "X25519MLKEM768"
  note: "inherits from: nss; 131 stable disabled the draft preference, 132 enables desktop final ML-KEM, 135 enables desktop HTTP/3 and 145 enables Android."
  sources:
    - url: "https://www.mozilla.org/en-US/firefox/132.0/releasenotes/"
      title: "Firefox 132.0, See All New Features, Updates and Fixes"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for a post-quantum key exchange mechanism for TLS 1.3 (mlkem768x25519)"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_132_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "security.tls.enable_kyber type: RelaxedAtomicBool value: @IS_NOT_ANDROID@"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_135_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_135_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "network.http.http3.enable_kyber type: RelaxedAtomicBool value: @IS_NOT_ANDROID@"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_145_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_145_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "security.tls.enable_kyber type: RelaxedAtomicBool value: true"
    - url: "https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_131_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      title: "raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_131_0_RELEASE/modules/libpref/init/StaticPrefList.yaml"
      published: null
      accessed: "2026-12-03"
      quote: "value: @IS_NIGHTLY_BUILD@"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check the Firefox version, platform and transport."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the Firefox version, platform and transport.
