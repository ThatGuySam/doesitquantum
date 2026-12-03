# Contribute to Does It Quantum

## Add or edit an entry

1. Search the [catalog](README.md#catalog) for the exact product and ecosystem.
2. Edit its Markdown file, or copy the closest entry in the GitHub editor.
   Use `catalog/<ecosystem>/<id>.md`, or
   `catalog/<ecosystem>/<parent>/<id>.md` for a provider product.
3. Set the identity and both capabilities. Cite a source for each claim and
   update the verification date when you review the evidence. Use the body
   for a human summary and any explanatory notes. Keep the body summary
   consistent with the structured summary.
4. Append a dated line to [changelog.jsonl](changelog.jsonl) for an addition
   or correction, and a status line for each changed capability status. Run
   the checks below and open a pull request. The maintainer can regenerate
   the README for a contribution made in the GitHub editor.

## Evidence and review

Use public first-party release notes, manuals, versioned source, standards,
or attributable vendor statements. A vendor can substantiate what it reports.
Name the product, version or policy date, peer requirements, and who controls
the setting. For cloud products, describe the provider-managed default on new
resources and identify cases that need customer setup or verification.

- `pq-default` means the capability uses post-quantum cryptography under
  the documented default, with any peer requirements stated.
- `pq-opt-in` means a setting, policy, or explicit API call enables it.
- `not-pq` requires evidence of classical-only or unsupported operation in
  the stated scope. Silence and a single failed connection are insufficient.
- `needs-info` means the available evidence is inconclusive, for example
  when it covers a different release or connection leg. Cite what is known.
- `not-applicable` means the product has no such capability or delegates it.
  Cite architectural evidence when available.
- `unknown` means there is too little evidence and may have no sources.

Give a public HTTPS source and an exact supporting quote for each claimed
capability status. Use the shortest excerpt that establishes the claim.
For an observation, record the date, endpoint or configuration, and exact
result. A reviewer checks the entry identity, whether the cited words support
the status in scope, the change log, and CI. Vendors follow the same review
and disclose their affiliation.

## Version 1 format

Start the file with `---`, a YAML mapping, and a closing `---` on its own
line. Use YAML 1.2 core types. Quote dates, version numbers, and strings
that resemble booleans or numbers. Use `null` for unknown nullable values.

| Key | Value |
| --- | --- |
| `schema_version` | Integer `1`. |
| `id`, `ecosystem` | Stable lowercase identity. Letters, digits, periods, underscores, hyphens, and at signs are allowed. An ID can have slash-separated segments. Each segment starts with a letter or digit. |
| `name` | Official product name. |
| `kind` | `software`, `package`, `os`, `cloud-service`, `runtime`, `server`, `protocol`, or `app`. |
| `vendor`, `parent` | Vendor name and provider entry ID, each nullable. A parent in the same ecosystem takes priority, otherwise its ID must resolve uniquely. |
| `uses_public_key_crypto` | `yes`, `no`, or `indirect`. |
| `key_exchange`, `signatures` | Each has `status`, nullable `since_version` and `algorithm`, a string `note`, and a `sources` list. Each source has an HTTPS `url`, `title`, nullable `published`, `accessed` in YYYY-MM-DD, and an exact `quote` for claimed statuses. |
| `summary`, `last_verified` | A brief plain-text summary and a YYYY-MM-DD date. |
| `confidence` | `primary`, `observed`, `secondary`, or `unverified`. |
| Optional product guidance | `responsibility`, `responsibility_note`, `applies_to`, `effective`, `how_to_check`, `console_url`, `docs_url`, `docs_title`, and `check`. Follow the [schema](scripts/schema.ts) and a comparable product entry. |

The converter warns about unknown front-matter keys and omits them from JSON.
Introduce new statuses and provider fields through a reviewed schema and
consumer update. The initial import retained older records with missing quotes.
The validator warns only for the exact inherited claims. Add the quotes when
editing one of those claims. The strict check reports all remaining gaps.

For a status change, append a single JSON object with `date`, `type`
(`status`), `ecosystem`, `id`, `capability` (`key_exchange` or
`signatures`), `from`, `to`, and a short `summary`. The log is
append-only. Use `added`, `corrected`, or `removed` for other changes.

## Validate locally

From the repository root, use the Bun version in [`package.json`](package.json).
Install `strace` to include the Linux CLI socket test in local runs.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run readme:apply
bun run verify
```

`bun run verify` validates the Markdown and change log, checks that the README
is current, and runs the catalog and CLI tests. Run
`bun run validate --strict-quotes` to audit quotes across the entire catalog.
A versioned example is [AWS CloudFront](catalog/cloud/aws/aws-cloudfront.md).

## Corrections

Send the entry, the proposed change, and a public source with an exact quote.
Open a pull request, use the [correction form](https://github.com/ThatGuySam/doesitquantum/issues/new?template=correct.yml), or
[reply to the corrections post on X](https://x.com/thatguysam/status/2128391040675758183).

The maintainer aims to respond within seven days and fixes clear errors first.
If a sourced correction remains unresolved after seven days, the maintainer can
mark it disputed in the entry notes. Vendors may supply a short, dated, publicly
attributed statement. The maintainer records corrections in the change log and
marks a claim unknown when the evidence no longer supports it. Accurate,
sourced entries stay in the catalog. Send issues that could reveal an
unreported vulnerability through the [private reporting process](SECURITY.md).
