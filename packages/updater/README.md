# Catalog updater

Run `bun run update` from the catalog checkout. The `diq-update` executable exposes the same commands.

| Command after `bun run update` | Result |
| --- | --- |
| `update versions [--ecosystem E]` | Proposes version changes and refreshes check dates older than 30 days. |
| `update observe --state DIR [--initial]` | Measures early TLS group selection at reviewed endpoints. Pass a durable, private claim directory. A standard run selects the current UTC hour. A one-time initial pass starts at the first reviewed host. |
| `update observe --import URL` | Reads new rows from the observer Worker's `/v1/observations` endpoint since the stored cursor and proposes the log appends, flags and `observations/tls-state.json`. Any row outside the reviewed contract fails the run. |
| `update digest --since 24h [--format markdown\|text\|html]` | Renders a roundup of catalog changes, new flags and TLS observations in a UTC window. |
| `update dependencies [--ecosystem E]` | Proposes fresh registry declarations for the stored package version and Homebrew declarations for mapped tools. |
| `discover packages --registry E [--count N]` | Proposes up to 100 new packages by default and a snapshot of up to 300 ranks. |
| `discover images [--image NAME] [--limit N] [--cursor OFFSET]` | Proposes Docker Official Images scoped to the Linux/amd64 `latest` manifest. Bounded layer inspection observes installed libraries when the image fits the inspection budget. |
| `discover apps --store ios\|mas\|play\|winget [--country CC] [--count N]` | Proposes entries and a chart snapshot for up to 100 free apps in one store. The default country is `us`. Windows ranks come from the Microsoft Store US top-free PC chart and use Microsoft Store IDs in WinGet. Android ranks come from AppGoat’s US Google Play chart. |
| `check go-history [--cursor KEY] [--limit N] [--out FILE]` | Reviews secondary Go registries against their own latest release and manifest. |
| `coverage [--date YYYY-MM-DD] [--max-age-days N] [--limit N] [--out FILE]` | Reports command coverage, review dates and unlisted dependencies offline. |
| `apply changes.jsonl [--dry-run]` | Validates each proposal against the current checkout and reports the result. With `--dry-run`, `applied` means the proposal can be applied. |

The package registries are `npm`, `crates`, `pypi`, `rubygems`, and `go`. Version checks also accept `tool`, `server`, and `runtime` and use their existing citations to select machine endpoints. GitHub checks read Atom first. Set `DIQ_GITHUB_TOKEN` to enable the API fallback. Dependency checks accept `tool` for mapped Homebrew formulae.

Rust discovery reads download rank from crates.io and selects the stable
release and dependencies from the sparse index. It checks the crate name,
version and yank status in that release’s crates.io record before citing its
description. A missing description stays empty. A conflicting release or a
failed lookup is reported and the affected proposal is withheld.

PyPI dependency checks keep environment markers in the constraint and mark the dependency
as possible. They classify a requirement as build time when every alternative needs a build,
development, documentation or test extra. A reviewed phase on an exact declaration takes priority.

Go version checks use one official release list per batch for the runtime and five reviewed standard
packages with matching Go download citations (`net/http`, `crypto/tls`, `crypto/x509`, `crypto/mlkem`
and `crypto/mldsa`). These packages do not have separate module manifests. External module checks
use the Go proxy, including for a module at a domain root such as `go.opencensus.io`.
A single product can cover multiple Go modules. The normal version and dependency
updaters track the primary module. Offline `coverage` lists secondary registries
from explicit version notes in `review.go_history`. The report groups exact
declarations by constraint and counts distinct consumers. Declared versions
do not establish what a consumer installed.

Run `bun run update check go-history` to check up to 25 secondary paths in key order.
Use the returned `next_cursor` as `--cursor` to continue. Each path gets its own
Go proxy release and module identity check. A `review` row means a release is
missing, direct declarations changed or the record lacks reported requirements.
An empty proxy manifest can be synthetic on older releases. It cannot prove
the product has no dependencies. Blocked and skipped rows need individual
review. Source failures preserve the rest of the JSON report and exit 3.
The command produces no patches and does not change the primary registry.

The `review.subpackages` section of `coverage` lists packages whose release comes from a
containing module. For example, `golang.org/x/crypto/ssh` shares the version of `golang.org/x/crypto`.
Dependency checks run on the module. The subpackage needs separate review of its imports.

Go discovery accepts stable tags. To track a module that has no tagged release, review and record
its initial pseudo-version manually. The updater follows an existing `vN.0.0-YYYYMMDDHHMMSS-abcdef123456`
pin only when the module path, major version, UTC commit time and Git revision agree with the proxy
and manifest. A switch between tagged and untagged releases, a rename or two revisions in the same
second requires review. A newer version check leaves the capability evidence unchanged.


Update and discovery commands write proposal JSONL to stdout and a run report to stderr. Use `--out FILE` to save the JSONL to a file. These commands accept `--dry-run` and always leave the catalog untouched. `--date YYYY-MM-DD` sets the run date and defaults to the current UTC date. Source retrieval timestamps use UTC. Version and dependency checks accept `--limit N` and `--cursor KEY`. Package discovery takes a rank as its cursor. Pass the cursor returned in the run report to resume.

`counts.automated` and `counts.agent` sum to `counts.entries`. Command counts overlap when an entry supports multiple commands. `discover apps` can record an existing track ID in a chart snapshot. Package discovery selects new entries. Entries listed as `agent` need manual research for updates. Capability and applicability reviews also need an agent or a human. App entries with `priority: low` are omitted from update sweeps, coverage, and digest highlights. They remain available in the full catalog. The README's top apps require `priority: high`.

For Apple charts, check `errors` and count rows in `skipped` with `code` set to
`apple-lookup-unresolved`. Those listings still lack usable metadata after the available
Lookup attempts. This includes Mac listings without a chart bundle ID when Lookup returns only
iOS metadata. The command keeps the chart and any candidates and can exit successfully.
Older reports have only `key` and `reason` on these rows.

Microsoft Store discovery shares a 100-second request budget across chart pages, metadata batches
and retries. A valid chart can still yield a partial report. Check `errors` before reviewing those
candidates. A chart rank establishes the listing only. A version needs a matching preferred SKU.
Missing ranks or an unexpected repeated listing invalidate the chart.

## Review app discovery exclusions

The [exclusion list](src/core/app-discovery-exclusions.json) links selected removals
in [the changelog](../../changelog.jsonl) to a specific store and chart ID. Discovery keeps
the chart rank, sets `catalog_key` to null and reports the skip. A current catalog entry with
that store coordinate takes precedence. A new listing ID or a different store remains eligible,
even if the name or bundle matches. Historical replays from before a decision stay reproducible.

To add an exclusion, confirm that the removal was intentional and should apply to future
discovery. Copy the exact `recorded_at`, `method` and catalog key from the removal, then match
that key to one row in the original public chart. Use its store, listing ID and Apple bundle
when present. The chart determines the store even when an old Mac listing had an iOS route.
Leave ambiguous matches out. A removal alone never adds an exclusion.

To reverse a decision, remove that listing from the JSON and delete any empty group.
When restoring a reviewed app directly, include its store coordinate and clear the stale
exclusion in the same change. If a regression test uses this listing as an example, select
another reviewed fixture. Keep the original changelog and charts intact. Run `bun test packages/updater/tests/app-discovery-exclusions.test.ts`
from the repository root to check the recorded removals against chart identities and later additions.

## Monitor vendor signals

`diq-update update signals --state /path/to/signals-state.json --out changes.jsonl` polls due entries from
[`signals.json`](../../signals.json). Use `--id ID` to select a signal or `--limit N` to bound a run.
Keep the state file outside Git and pass the same path on subsequent runs. Runs without a state file
start from an empty state. Check and apply the emitted JSONL separately.

RSS, Atom, and GitHub release notes produce reviewable flags for post-quantum mentions dated after
the entry was last verified. Draft availability and changes in a protocol flag or feature bitmap
are review signals. Only an enrolled first-party table row can emit a revoke, after matching on
two HTTP 200 runs at least 24 hours apart. The apply circuit breaker still governs every revoke.
AWS rows covering a different connection leg or a version prerequisite are review-only.

## Reconcile dependency defaults

```sh
date=$(date -u +%F)
bun run update update dependency-inference --date "$date" --out dependency-inference.jsonl
bun run update apply dependency-inference.jsonl --date "$date" --dry-run
bun run update apply dependency-inference.jsonl --date "$date"
```

The command reads reviewed default-path receipts in
`src/core/dependency-receipts.ts` and reports changed entry counts by ecosystem.
Even a possible or inferred edge qualifies when the receipt identifies it as the
main runtime network path. For an app's outbound TLS, a possible dependency on
its operating system's default TLS provider can also qualify. Evidence that the
app uses a bundled TLS stack for its main traffic takes precedence. The selected
supplier needs an independently sourced `not-pq` verdict for the same operation.
Components, fallbacks and dependencies scoped to other operations are excluded.
A changed binding or matching direct evidence retires the inference and restores
the previous capability when the rule still owns it.

Apply the generated JSONL as a separate batch. The apply planner recomputes the
batch against the current catalog and refuses stale, incomplete, or over-limit
batches. The public observation workflow runs reconciliation after each
scheduled import.

Each inferred capability exposes `inference.basis`, `inference.confidence`,
`inference.target`, `inference.supplier`, `inference.scope`, and
`inference.binding`. Its informational `classification-changed` flag uses the
`dependency-default-v1` signal and stores its prior and written values in
`observed`. For graph traces, the `relationship` field on a dependency marks
`component`, `fallback`, and `context` edges. Their `scope` explains where the
relationship applies.

## Generate the daily digest

Use `bun run update update digest --since 24h` for Markdown or choose
`--format text` or `--format html` for email bodies. Pass `--end` with an ISO
timestamp to reproduce a window. The digest includes events after the start
and through the end. Older date-only records use their first Git publication
time when available or midnight UTC otherwise.

Pass `--proposals --out /path/to/digest.jsonl` and apply that file to publish
`docs/digest/latest.md` and a dated Markdown copy. In a Worker, use
`generateDigest` with the logs and UTC window, and `digestChanges` to emit the
publication proposals. The digest places status changes first, groups new
entries by ecosystem, and uses the catalog's importance scores to highlight
up to five entries per ecosystem and five version bumps.

## Proposal format

Each JSONL line contains one change with `op`, `key`, `path`, `method`, and `evidence`. Evidence records a source URL, its UTC retrieval timestamp, and the SHA-256 of the response when available.

| `op` | Fields |
| --- | --- |
| `set` | `fields` contains the proposed entry fields. `expect` holds the values the change was based on. `changelog` records a correction or status change when applicable. |
| `add-entry` | `entry` contains the full front matter. `body` can supply Markdown. `changelog` records the addition. |
| `remove-entry` | Requires an agent method, `expect: {"key": "ecosystem/id"}`, and a one-line `reason`. The entry is deleted and the reason is recorded as a removal in the changelog. Remove any incoming dependency edges in the same batch. |
| `write-file` | `content` contains a dated list snapshot, the signal registry, or a generated daily digest. The method identifies the allowed output path. |

Agents can submit the same format with `method` starting with `agent:`. Use a short description after the colon. `apply` flags agent changes for review. The following proposal records a verified curl release tag.

```json
{"op":"set","key":"tool/curl","path":"catalog/tool/curl.md","expect":{"latest_known_version":"curl-8_23_0"},"fields":{"latest_known_version":"curl-8_24_0","latest_known_version_source":"https://github.com/curl/curl/releases.atom","latest_known_version_checked":"2026-12-09"},"changelog":{"type":"corrected","summary":"Record curl-8_24_0."},"method":"agent:verify curl release tag","evidence":[{"url":"https://github.com/curl/curl/releases.atom","retrieved_at":"2026-12-10T02:09:53.781Z","sha256":"84a2ca8d657d65455d4cef1cb806212329f43c1ad79ff8d317d52f17033f0b9e"}]}
```

Use `--dry-run` to check the proposal before applying it. The report identifies stale expectations, existing entries, duplicate candidates, validation failures, and agent edits. Repeating a proposal reports matching entries as `unchanged` and avoids duplicate changelog lines. A successful application that adds entries or changes generated rows needs `bun run readme:apply` before `bun run verify`.

Usage errors exit with status `2`. Update and discovery commands exit with status `3` if every requested source fails. Read the report for partial failures and shortfalls.

An agent `set` change can include a Markdown `body` string alongside its
`fields` object. Changing `statements` also updates the rendered Official
statements section. The body value contains the entry's prose and headings.
The updater supplies generated statement and credit sections.

A `flag` change names a catalog entry, capability, signal, severity and
observation. Applying it records the observation in `flags.jsonl`. An agent
can append a `resolved` or `dismissed` state using the same entry and capability,
the flag `id`, and a one-line `reason`. A `revoke` can lower a green capability
when a registered first-party table repeats the same contradictory value, the
entry declares required setup, or all first-party supporting quotes are absent
on two checks seven days apart. The changelog and flag log record each applied
revocation.


## TLS observation evidence

[Probe scope and opt-out](../../docs/probe.md) explains the recorded wire profiles. Run the observer hourly and keep one shared claim directory per vantage so each host gets a single sequence per UTC day. An initialization pass also claims each host before connecting. Retry is limited to connection failures before a ClientHello was sent.

Apply `append-observations` to keep each dated receipt, including repeated outcomes on different days. Seven qualifying Worker UTC days in the past ten confirm hybrid preference and switch the endpoint to weekly checks. Tiki samples can corroborate the finding, and classical mixed-offer replies count against it. The first classical date after confirmation can open a review flag. The second withdraws the finding and restores daily checks. A classical result also has a bounded finding when seven dates include a hybrid-only refusal and a successful classical control at the same address.

The early TLS probe stops before authentication. The export reports the resulting `tls_observations` alongside the catalog assessment. Capability changes require evidence for the assessed scope, including completed, authenticated measurements for observation-led TLS claims. Explicit Worker connection blocks or repeated Worker-only connection failures with a tiki response are recorded as `local-runner` in the observation state.

### Import from the observer Worker

`update observe --import https://OBSERVER/v1/observations` pages through rows
newer than the cursor in `observations/tls-state.json` (restarting at zero if
the origin changes). The origin must be the observer's
`does-it-quantum-tls-observer.<subdomain>.workers.dev` hostname or a
`doesitquantum.com` host. Each page must contain exactly `observations`,
`cursor`, `generation` and `more`, at most 200 rows and 1 MB. A changed
`generation` (a recreated ledger) or a cursor jump larger than the rows plus
100 fails the run; reset `cursor` to 0 and `generation` to null in the state
file by commit to start over. Each row is rebuilt from the known fields, and
unknown keys or oversized values fail the run. It must name a reviewed host on
port 443, come from a `cf-worker:XXX` vantage with a pinned 40-character
updater revision, carry no catalog entries and no `completed_authenticated`
kind, be no more than five minutes ahead, and fall inside its claimed UTC day
(from five minutes before it to two hours past midnight). One host has at most six Worker rows per day,
within ten minutes. A run accepts at most 2,000 rows and opens at most 20 flags;
the excess flags are summarized in one. Rows older than 45 days are skipped
while the cursor advances. Rows for opted-out hosts are skipped. Appends are
idempotent. `src/import-run.ts` imports and applies in one step for the
scheduled workflow and exits non-zero when any proposal does not apply.

Automatic status changes need `completed_authenticated` rows, which nothing
produces yet. Early-flight rows only drive cadence, flags and the export. See
CONTRIBUTING.md for the full rule.

### Run from a Worker Workflow

A Workflow can import `updateSignals`, `observeTls`, `parseObserveConfig`, `dohResolver` and
`workerTlsConnect` from the updater. Pass `workerTlsConnect(connect, dohResolver(fetch), reviewedHosts)`
with `connect` from `cloudflare:sockets` inside the scheduled handler. It refuses unreviewed names,
ports other than 443 and any host with a non-public DNS answer, then dials the vetted address.
Every core fetch uses `redirect: "manual"`, which the Workers runtime accepts, and treats a
redirect response as a failure. The Docker blob source follows one hop to an allowlisted storage
host. Give the hourly TLS step the trigger's timestamp as
`scheduledAt` so queue delays use the intended UTC slot. Use a durable, atomic claim
keyed by hostname and UTC date across retries and runners, and keep signal state in
durable storage. Apply the emitted changes through the normal validation gates.

Cloudflare blocks TCP sockets to Cloudflare IP ranges. Assign those endpoints to the
Bun runner in the same schedule and record their actual vantage. For a first-deploy
smoke check, restrict the reviewed config to `api.stripe.com` and use its daily
claim. The fixture covers the socket contract and early TLS reply.
[Cloudflare TCP sockets](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/#considerations)

### Review leads

`bun run update coverage` returns a `review` object. The scheduled observation
workflow copies two of its lists to the GitHub Actions summary.

- `suppliers` lists indirect providers referenced by a scope with neither a
  resolved rating nor a further scoped requirement. Check which backend the
  product actually uses.
- `applicability` lists entries marked not applicable that declare a runtime
  or build dependency on an applicable component. Check whether the product
  actually invokes that component's cryptographic functionality.

These two lists include low-priority entries. A documented `context` edge
with a nonempty scope does not count as a contradiction for that dependency.

Two more reports focus on active entries. Neither changes the catalog or
contacts an upstream source.

- `review.evidence` checks recorded verification and access dates, missing
  citations and missing excerpts. The default threshold is strictly older
  than 30 days as of the UTC date. A missing citation on an unknown capability
  is a research lead. An overdue date says nothing about whether a quote changed.
  This includes historical version evidence. A `moving-release` finding
  identifies a version quotation or historical release tied to a Go, npm or
  GitHub latest-release URL. Cite a release-specific record and keep the
  changing URL in `latest_known_version_source` for future lookups.
- `review.discovery` ranks unlisted dependencies by distinct consumers.
  Runtime references come first, followed by possible, build and contextual
  uses. Several constraints on the same dependency count once per consumer.
  The report recognizes existing aliases and registry coordinates.

For a reproducible review, run
`bun run update coverage --date 2026-12-28 --max-age-days 30 --limit 20`.
The limit caps each of the two reports while preserving totals.

The [hosted fallback example](examples/README.md) includes an offline
heartbeat check and a bounded, read-only preview. It has no active schedule.

### Check saved citations

Use a local archive of first-party source pages to check which catalog quotes
still appear in the captured text. Run this from the checkout root.

```sh
bun --no-install --no-env-file packages/updater/src/citation-audit.ts \
  --catalog . --snapshots /path/to/pages.jsonl --fail-on-drift > /tmp/citation-checks.jsonl
```

Each input line describes one HTTPS page. This example is a fixture.

```json
{"url":"https://example.org/document","retrieved_at":"2026-12-28","status":200,"content_type":"text/plain","body":"Text of the entire document."}
```

Supply the full body, or mark partial captures with `"truncated":true`. Use
`status` with an HTTP code or `null` for an unreachable source. Set
`content_type` to distinguish literal code, Markdown and JSON from rendered
HTML. For JSON responses the checker also searches decoded string values
individually, including escaped quotes and newlines. Literal version fragments
can match the original JSON. Raw GitHub source files can include HTML examples
inside code comments and templates. Use `--snapshots -` for stdin and repeat `--url` for selected pages.
The input limits are 4 MB per body, 8 MB per line and 512 MB per stream.

The checker groups matching references by source URL and quote digest. It
writes JSONL to stdout and counts to stderr. A text match does not establish
a product default. Inspect the affected fields and their context. Older,
missing, blocked or partial pages stay separate from confirmed quote misses.
With `--fail-on-drift`, a miss on a checkable page returns 1. Invalid input
returns 2. The command runs offline and leaves the catalog unchanged.
