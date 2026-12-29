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
- `pq-opt-in` means use depends on a setting, policy, API choice, or another
  documented prerequisite. Use `signing-key` only under `signatures.requires`
  when the signer needs an algorithm-specific key. Identify the signer and
  any peer requirements in the note. A key may already exist or be provisioned
  automatically. Its availability alone does not establish what peers select.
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

## Version 3 format

Start the file with `---`, a YAML mapping, and a closing `---` on its own
line. Use YAML 1.2 core types. Quote dates, version numbers, and strings
that resemble booleans or numbers. Use `null` for unknown nullable values.

| Key | Value |
| --- | --- |
| `schema_version` | Integer `3`. Historical documents use versions 1 and 2. |
| `id`, `ecosystem` | Stable lowercase identity. Letters, digits, periods, underscores, hyphens, and at signs are allowed. An ID can have slash-separated segments. Each segment starts with a letter or digit. |
| `name` | Official product name. |
| `kind` | `software`, `package`, `os`, `cloud-service`, `runtime`, `server`, `protocol`, `app`, or `algorithm`. |
| `vendor`, `parent` | Vendor name and provider entry ID, each nullable. A parent in the same ecosystem takes priority, otherwise its ID must resolve uniquely. |
| `uses_public_key_crypto` | `yes`, `no`, or `indirect`. |
| `key_exchange`, `signatures` | Each has `status`, nullable `since_version` and `algorithm`, a string `note`, and a `sources` list. Each source has an HTTPS `url`, `title`, nullable `published`, `accessed` in YYYY-MM-DD, and an exact `quote` for claimed statuses. Use `requires` to record any required setup. |
| `description`, `description_source` | One plain sentence about what the product is, up to 120 characters, and a first-party HTTPS source. Use nulls for an unknown description. |
| `summary`, `last_verified` | Status summary and the YYYY-MM-DD date of the last entry-wide evidence review. |
| `latest_known_version`, `latest_known_version_source`, `latest_known_version_checked` | Latest version identified in publisher or registry metadata, with its HTTPS source and YYYY-MM-DD lookup date. An unversioned or unverified product uses null for the version. A completed lookup can still keep a source and date. |
| `status_changed` | Date the overall answer last changed. |
| `applicability` | A `value`, `reason_code`, and one plain sentence in `reason`. |
| `aliases` | Former `ecosystem/id` routes, unique in the catalog. |
| `scopes`, `headline_scope`, `scope_sources` | Optional client and server assessments for specific operations or configurations, the scope used for headline cells, and their cited evidence. |
| `versions` | Optional release notes, each with `version`, nullable `released` date, HTTPS `source`, assessed capabilities and their citations, and the old `summary`. Former scoped evidence, vendor statements, registry coordinates and dependencies can stay with the release. |
| `dependencies` | Optional direct registry metadata. Each edge has a `target` registry coordinate, `constraint`, `usage` of `runtime` or `possible`, and its HTTPS `source`. |
| `registry`, `upstream_url` | Optional registry identity and official product URL for duplicate checks. |
| `confidence` | `primary`, `observed`, `secondary`, or `unverified`. A `pq-default` capability requires verified confidence and quoted evidence. |
| `list_credits` | Optional object keyed by a stable external list ID. Each value carries the named publisher credit, original and optional record URL, license and terms, supplied notice, dated snapshot URL and SHA-256, and the scoped source record with its observation and access dates, method, selected fields and normalization. |
| Optional product guidance | `responsibility`, `responsibility_note`, `applies_to`, `effective`, `how_to_check`, `console_url`, `docs_url`, `docs_title`, and `check`. Follow the [schema](scripts/schema.ts) and a comparable product entry. |

Keep `last_verified` when adding evidence that covers only part of an entry.
Record when the source was read in `accessed` and when the measurement was
taken in `list_credits.<id>.record.observed`. Advance `last_verified` after
reviewing the evidence for the whole entry.

For a credited entry, the Markdown body ends with the `List credits` section
generated from `list_credits`, followed by `Official statements` when present.
The validator checks both sections against the front matter. The product
merge command regenerates them and the README generator includes the full
credit on each credited row.

The converter warns about unknown front-matter keys and omits them from JSON.
Introduce new statuses and provider fields through a reviewed schema and
consumer update. The initial import retained older records with missing quotes.
The validator warns only for the exact inherited claims. Add the quotes when
editing one of those claims. The strict check reports all remaining gaps.

Keep provisioning methods for the same product in one entry. Record each
default in a named scope with its own conditions, claims and evidence. Use
the weaker default for the headline scope and product capabilities, describe
the difference in `summary`, and retain any retired routes in `aliases`.

For a status change, append a single JSON object with `date`, `type`
(`status`), `ecosystem`, `id`, `capability` (`key_exchange` or
`signatures`), `from`, `to`, and a short `summary`. The log is
append-only. Use `added`, `corrected`, or `removed` for other changes.

## Applicability and version display

A product is applicable if it opens network connections, performs public-key
cryptography, or relies on a dependency that does. Use `direct` for its own
operations, `dependency` for inherited operations, and `unreviewed` when
the evidence leaves the operation or dependency use unresolved.
Include build, install and development requests in this decision, including
downloads, registry lookups, update checks and telemetry. Record
`applicability.phase` as `runtime`, `build` or `both` when the evidence identifies
the affected phases. Keep a package manager's ordinary download on the
manager's entry. Attribute a delegated request to the product that invokes it.

The closed list of reasons for inapplicable products is:

- `no-network-no-public-key` for local operations such as parsing and formatting.
- `build-time-only` for build or packaging tools whose metadata also passes the no-network and no-public-key checks.
- `types-or-data-only` for data, interfaces, or type declarations.
- `platform-binary-of-parent` for one platform's distribution of another product. Name the product in the reason.
- `symmetric-or-hash-only` for shared-key operations or hashing.
- `local-only` for a documented local mode with no public-key operations. Cite an exact source quote about the binding or local-only implementation, and set both capabilities to `not-applicable`.

A dependency-only product keeps its own client and server cells marked N/A.
Its overall answer follows the weakest relevant dependency. Use a reviewed
scope selection or a runtime pin tied to evidence for the selected version
to assign a definite status. An unresolved range, optional or platform-specific
dependency, unlisted package, or unknown runtime use gives `needs-info` when
it could affect the result. Keep the dependency and its source available for
review. Stats omit inapplicable results.

Use `basis` on a dependency edge to record where it came from. Omitted
`basis` means `declared`, as does registry or formula metadata. Use
`bundled-observed` for components seen in a shipped bundle,
`fingerprint-matched` for a version, symbol or hash match, and `inferred`
for a platform default or documentation without direct observation. Set
`usage: possible` on fingerprint-matched and inferred edges.
Use `phase` on edges where the registry or reviewed source identifies when the
consumer uses the dependency. `build` covers build, install and development.
Leave the phase unset if the source does not identify it. A build-only edge
has its own listing in Dependencies and stays out of the consumer's runtime verdict.

The converter and `doesitquantum show` compute a dependency summary from
the catalog. A declared empty list counts as checked. An omitted list or a
list containing only inferred or fingerprint-matched edges remains unchecked.
The summary labels possible and build dependencies separately. It describes
the listed suppliers. Only the assessment binds a supplier to a selected release.

For a green capability, `since_version` is the earliest product release
where the status is documented for that scope. Put rollout dates, feature
names, and separate backport thresholds in the capability note. The exported
`as_of(entry)` in [scripts/as-of.ts](scripts/as-of.ts) returns
`{version, basis}`. A green answer uses `earliest-green`. When both
capabilities are green, it uses the first release where both are documented
as green. Other answers use `latest-known`. A missing or incomparable
version uses `{version: null, basis: "unknown"}`. The converter adds
`as_of`, `overall_status`, `dependency_summary`, and applicable `dependency_assessment` data to
its existing JSON array.

The initial `status_changed` backfill walked each entry's committed history
on the first-parent chain, newest to oldest, and used the Git committer date
of the oldest consecutive snapshot with the same overall answer. A merged
product starts from the history of its current assessment. A changed answer
in this migration uses the change date. Keep that date when updating a
citation or version alone. Freshness tooling should advance it when the
overall answer changes.

## TLS endpoint observations

The updater keeps each day's early TLS replies in `observations/tls/<host>.jsonl`.
It confirms hybrid group preference after qualifying replies on seven distinct
UTC days in a ten-day window from the Worker. Tiki samples can corroborate or
contradict the result. A completed early reply with a classical group in the
mixed offer opens a review flag after confirmation. Two distinct classical
dates withdraw the confirmation and restore daily checks. Seven days of a
classical mixed response and hybrid-only refusal with a classical control at
the same address support a bounded `classical-observed` endpoint finding.

The JSON export includes `tls_observations` for the named endpoint, with the
start of the confirming series, its vantage points, and a link to the log.
These early replies describe group selection at that endpoint. A change to a
catalog capability requires evidence for its assessed scope. Observation-led
claims about TLS key exchange or authentication require completed,
authenticated measurements.

### Automatic changes from the daily series

The observer Worker probes each reviewed host once a day in its own UTC hour,
or once a week after confirmation, and never two hosts of one provider in the
same hour. A scheduled GitHub Actions workflow imports its rows with
`update observe --import`, applies them through `update apply`, validates the
catalog and commits to `main`. The import updates `observations/tls-state.json`,
which records each endpoint's cadence, runner and confirmation dates. Hosts that
refuse the Worker's connections move to the native `local-runner`.

What runs without a person:

- Confirmation, weekly cadence and the return to daily checks.
- Review flags when an endpoint is confirmed, when a confirmed endpoint first
  selects a classical group, when the confirmation is withdrawn on a second
  classical day, and when the bounded classical finding appears.
- The export field that lets the site show "confirmed by daily handshake since
  <date>" for that endpoint.

What does not: the early-flight probe stops at the server's first reply, before
authentication, so it never raises or lowers a catalog status by itself. A
status change from an observation series requires rows of kind
`completed_authenticated`, which no runner produces yet. When one exists, the
same seven-of-ten-day rule on those rows alone may change `key_exchange` for a
`cloud-service` entry whose only `check` is that host and that has no structured
`scopes`: `unknown` or `needs-info` to `pq-default` or `not-pq`, and back to
`needs-info` for a status that series set. It never touches `signatures`,
passes the usual green evidence checks, writes a status changelog line with the
observation log as its source, and is capped at five per run. The rest become
flags. The importer refuses `completed_authenticated` rows from the Worker.

## Algorithm entries

Use the `standard` ecosystem and `kind: algorithm` for cryptographic algorithms and protocol-specific combinations. Keep a specification's publication status in the capability note. A post-quantum design can have a standard in development. Use the exact description of the algorithm's post-quantum status in `summary`, and cite the first-party specification or transition guidance in the assessed capability.

## Duplicate entries

Keep one row per product. Record release-specific differences in `versions`.
Use the audit to see candidates and the reviewed merge plan to preview a
merge. The merge checks entry relationships before writing, keeps evidence
with each version, and records old routes as aliases.

```sh
bun scripts/catalog.ts duplicates:audit
bun scripts/catalog.ts duplicates:fix --dry-run path/to/reviewed-plan.json
bun scripts/catalog.ts duplicates:fix --apply path/to/reviewed-plan.json
```

Make a plan using the completed [OS and protocol merges](scripts/product-merges-2026-12-04.json)
or [Go module merges](scripts/go-module-merges-2026-12-04.json) as a guide. Run a dry run on the input
catalog before applying a new plan. `bun run verify` fails on unreviewed
candidate pairs and stale exceptions. Give each intentional exception a
specific reason in [scripts/duplicate-allowlist.json](scripts/duplicate-allowlist.json).

## Validate locally

From the repository root, use the Bun version in [`package.json`](package.json).
Install `strace` to include the Linux CLI socket test in local runs.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run readme:apply
bun run verify
```

`bun run verify` validates the Markdown and change log, checks that the README
is current, and runs the catalog and CLI tests. After staging a change,
`bun run verify:staged` runs only the catalog and generated document checks
if the change is documentation, and `bun run verify` otherwise. Catalog
entries are data and always get the full checks. The staged command reports
an error if a staged file also has unstaged edits, since Bun reads the
working tree. Run
`bun run validate --strict-quotes` to audit quotes across the entire catalog.
See [Alpine Linux](catalog/os/alpine.md) for a product with release notes.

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

Use `distributions` to record the same application build across stores and
platforms. The primary `registry` must match one distribution's `store/id`.
Keep iOS, Android, and desktop builds on separate entries where the source
shows separate builds. Shared store branding or a shared display name is
insufficient evidence to join desktop builds.

Use `platform_evidence` on a capability to document a platform-specific
finding and cite existing source IDs. Add `platforms` to a source that
applies only to particular platforms. The overall capability follows the
weakest documented platform.
