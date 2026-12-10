---
schema_version: 3
description: Windows SMB 3.1.1 supports AES-GCM encryption for network share and named pipe traffic.
description_source: https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-feature-descriptions
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: Windows SMB 3.1.1 supports AES-GCM encryption for network share and named pipe traffic.
aliases: []
id: windows-smb
name: Windows SMB 3.1.1 encryption
kind: software
ecosystem: tool
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This entry covers the negotiated symmetric AES-GCM cipher for SMB payload protection.
  sources:
    - url: https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-feature-descriptions
      title: Microsoft Windows SMB encryption cipher table
      published: null
      accessed: 2026-12-10
      quote: AES-128-GCM is the default for SMB 3.1.1 connections
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This entry covers the negotiated symmetric AES-GCM cipher for SMB payload protection.
  sources:
    - url: https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-feature-descriptions
      title: Microsoft Windows SMB encryption cipher table
      published: null
      accessed: 2026-12-10
      quote: AES-128-GCM is the default for SMB 3.1.1 connections
summary: Windows SMB 3.1.1 supports AES-GCM encryption for network share and named pipe traffic.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-feature-descriptions
dependencies:
  - target: standard/aes-gcm
    constraint: When SMB 3.1.1 negotiates AES-128-GCM or AES-256-GCM
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-feature-descriptions
---

Windows SMB 3.1.1 supports AES-GCM encryption for network share and named pipe traffic.
