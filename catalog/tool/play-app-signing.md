---
schema_version: 1
id: "play-app-signing"
name: "Google Play App Signing (new apps)"
kind: "software"
ecosystem: "tool"
vendor: "Google"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This listing covers the signature on the distributed APK. Verifying it requires the signing public keys, with no session key to exchange."
  sources:
    - url: "https://support.google.com/googleplay/android-developer/answer/9842756?hl=en"
      title: "Use Play App Signing"
      published: null
      accessed: "2026-12-03"
      quote: "Google uses this key to sign the final APKs delivered to users' devices."
signatures:
  status: "pq-default"
  since_version: "Android 17 (verification)"
  algorithm: "RSA-4096 + ML-DSA-65"
  note: "New apps using the default Google-generated keys receive APK Signature Scheme v3.2. Existing apps require an upgrade. Earlier Android versions verify the classical signature."
  sources:
    - url: "https://support.google.com/googleplay/android-developer/answer/9842756?hl=en"
      title: "Use Play App Signing"
      published: null
      accessed: "2026-12-03"
      quote: "automatically enrolled in quantum-ready, hybrid signing with Google-generated keys."
summary: "Google Play automatically signs new apps with a hybrid key. Android 17 and later verify the hybrid APK signature."
last_verified: "2026-12-03"
confidence: "primary"
---

Google Play automatically signs new apps with a hybrid key. Android 17 and later verify the hybrid APK signature.

In Play Console, open Protected with Play → Play Store distribution → Play app signing and inspect the app’s signing keys.
