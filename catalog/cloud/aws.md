---
schema_version: 1
id: "aws"
name: "AWS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "AWS aligns with federal 2030 key-establishment and 2031 signing deadlines without giving one fleet-wide finish date."
  sources:
    - url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
      title: "AWS post-quantum cryptography migration plan | AWS Security Blog"
      published: null
      accessed: "2026-12-03"
      quote: "This transition will happen in phases"
    - url: "https://aws.amazon.com/blogs/publicsector/how-aws-is-helping-federal-agencies-lead-in-quantum-computing-and-post-quantum-security/"
      title: "How AWS is helping federal agencies lead in quantum computing and post-quantum security | AWS Public Sector Blog"
      published: null
      accessed: "2026-12-03"
      quote: "in alignment with the 2030 and 2031 deadlines outlined in the Executive Order."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Public and private certificates have different capabilities."
  sources:
    - url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html"
      title: "AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager"
      published: null
      accessed: "2026-12-03"
      quote: "ACM supports these RSA and ECDSA public key algorithms"
summary: "AWS is not fully post-quantum because RDS Proxy lacks hybrid key exchange and ACM public certificates use classical keys."
last_verified: "2026-12-03"
confidence: "primary"
---

AWS is not fully post-quantum because RDS Proxy lacks hybrid key exchange and ACM public certificates use classical keys.
