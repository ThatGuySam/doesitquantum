# Site handoff for catalog schema 3

The public catalog has 923 products and 55 former routes. The private site currently mirrors the Markdown reader under `src/catalog-source/`. Update that reader for v3 or build from the public converter. `bun run convert` in the catalog checkout returns the same array shape with the new fields.

| Site use | Catalog field |
| --- | --- |
| Plain text under the product name | `description`, with provenance in `description_source` |
| Status sentence | `summary` |
| Status pill and version | `overall_status` and `as_of.version` |
| Explanation of the display version | `as_of.basis` is `earliest-green`, `latest-known`, or `unknown`. Render a null version as “unknown”. |
| Latest recorded release | `latest_known_version`, `latest_known_version_source`, `latest_known_version_checked` |
| Default list order | `status_changed` descending, then name and catalog key |
| Applicability explanation and stats | `applicability.value`, `applicability.reason_code`, `applicability.reason` |
| Per-release records | `versions[*].version`, `released`, `source`, `key_exchange`, `signatures`, and any scoped evidence or statements |
| Former public routes | `aliases`, containing `ecosystem/id` strings |

Use the shared `as_of` or the converter's derived result for individual
entries. An aggregate provider answer still comes from the site's coverage
calculation. Leave its version unknown unless the aggregate has an actual
versioned release. Cloud policy names and rollout dates remain evidence in
the details.

Exclude `applicability.value === "not-applicable"` from the summary bar's
counts and denominator. Keep these results searchable and show their reason
on detail pages. Base site search visibility on applicability, including
rows whose original `uses_public_key_crypto` value is `no`. Include the
description in search text and send `status_changed` to the existing index's
`lastUpdated` field. Keep `last_verified` on detail pages as the evidence
check date.

A dependency-only row has `dependency_assessment.status`, `note` and
`waiting_on`. Each waiting item has `target`, `constraint`, nullable
`version`, `status`, a `url` to the product or package, and the HTTPS
`source` for the dependency evidence. Point the Dependencies cell at the
existing `#dependencies` anchor. Its payload differs from the scoped
requirement objects in `cell-details.astro`. Render that payload directly
and leave both own cells marked N/A with the supplied reason.

Build redirects from the alias routes and their `feed.xml` paths to the
canonical paths. Resolve both the canonical key and its aliases when selecting
entries for their Atom feed and when linking from the global feed. Preserve
old changelog IDs and Atom item IDs. New applicability corrections are in
the append-only changelog. Keep saved stack selections working by resolving
aliases on load.

The AWS Application and Network Load Balancer entries use the existing
`scopes` fields for their console and API provisioning defaults. The detail
page can render the headline and additional scopes with the existing cell
details component. Show the product `summary` above those details and
resolve the former provisioning routes through `aliases`.

The catalog CI verifies the converter and README. The site's mirrored
reader, site index, redirect output and Atom rendering need verification in
the site repository before the next release.
