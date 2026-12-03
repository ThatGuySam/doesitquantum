---
schema_version: 1
id: "aws-direct-connect"
name: "Direct Connect data link"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "AWS documents static symmetric MACsec keys for the circuit. PQ TLS guidance applies when delivering the key over the management connection."
  sources:
    - url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html"
      title: "MAC Security in Direct Connect"
      published: null
      accessed: "2026-12-03"
      quote: "Direct Connect supports only static CAK mode but not dynamic CAK mode."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The MACsec circuit uses a static symmetric connectivity association key for peer authentication."
  sources:
    - url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html"
      title: "MAC Security in Direct Connect"
      published: null
      accessed: "2026-12-03"
      quote: "Direct Connect supports only static CAK mode but not dynamic CAK mode."
summary: "Check the circuit encryption separately from the Direct Connect management API."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "shared"
responsibility_note: "AWS supplies the Direct Connect device. The other end of the circuit uses your or your partner’s network device."
how_to_check: "Check the circuit separately from the Direct Connect management endpoint."
docs_url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html"
docs_title: "MAC Security in Direct Connect"
statements:
  - url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html"
    title: "MAC Security in Direct Connect - AWS Direct Connect"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Direct Connect supports only static CAK mode but not dynamic CAK mode."
---

Check the circuit encryption separately from the Direct Connect management API.

## Official statements

- [MAC Security in Direct Connect - AWS Direct Connect](<https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html>) · read 2026-12-03
