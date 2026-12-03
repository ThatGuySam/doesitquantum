---
schema_version: 1
id: "edge"
name: "Microsoft Edge"
kind: "app"
ecosystem: "tool"
vendor: "Microsoft"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: boringssl; 131.0.2903.48 switched from draft Kyber to ML-KEM and 147 removed the disable policy."
  sources:
    - url: "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-archive-stable-channel"
      title: "Archived release notes for Microsoft Edge Stable Channel | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Edge offers a key share prediction for hybrid ML-KEM (codepoint 0x11EC)."
    - url: "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/postquantumkeyagreementenabled"
      title: "Microsoft Edge Browser Policy Documentation PostQuantumKeyAgreementEnabled | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "If you enable or don't configure this policy, Microsoft Edge offers a post-quantum key agreement"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check Edge policy and version independently of the Windows Schannel configuration."
last_verified: "2026-12-03"
confidence: "primary"
---

Check Edge policy and version independently of the Windows Schannel configuration.
