# Catalog versions and applicability progress

The starting revision was `06e69e4` on `main`. It has 962 entries. 438 entries have both capabilities marked not applicable. 436 have `uses_public_key_crypto: no`. The brief's 532 does not match either count in this checkout.

- Read decisions 51–53 and reviewed how Does It ARM assigns scans to a canonical listing, retains versioned reports, and tests its intentional identity exceptions.
- Added a read-only candidate audit. Next, inspect the pairs, retain the intentional distinctions, merge release rows, and make unreviewed candidates fail verification.
- The site owns its Markdown reader mirror, index, routes and Atom feed rendering. The migration will keep the public converter's array shape and publish the fields the site needs.
- Added v3 parsing and validation with backwards-compatible history reads. The converter and CLI now expose `as_of` and `overall_status`. The Markdown loader projects a dependency-only result for new entries that declare it. The catalog is still on its prior rows in this checkpoint.
- Applied the reviewed merge plan after a dry run. Thirteen groups became one product each. Fedora's existing release row moved to a stable route. The catalog now has 932 rows, and 44 former routes are retained as aliases. Verification now rejects new duplicate candidates and stale exceptions.
- The duplicate audit found no versioned runtime or server groups. Windows desktop and Windows Server remain separate products. Akamai keeps its aggregate and two connection legs. The AWS console and API listener rows keep their different provisioning defaults.
- Populated the five registry ecosystems from npm, PyPI, crates.io, RubyGems and Go publisher metadata. Added direct dependency constraints and source URLs to the registry entries reviewed for applicability. Go module requirements, optional dependencies and unresolved constraints require runtime review.
- Finished vendor metadata and consolidated the two records for Go's standard-library TLS package. The canonical record keeps the original Go 1.23 source and both scoped reports.
- The finished catalog has 931 entries, 45 former routes, 931 sourced descriptions and 781 latest known versions. There are 246 inapplicable entries and 184 dependency-only entries requiring runtime or version evidence.
- The [applicability report](applicability-2026-12-04.md) has the before and after counts and review samples. The [site handoff](site-handoff-2026-12-04.md) covers the mirrored reader, index, redirects and feeds.
- Queue job `q2154` passed all 95 tests, including the socket checks with signed Arch strace and the base-commit changelog check.
- A direct comparison found all original source URL and quote pairs in the canonical entries and version notes for all 45 aliases. Strict quote validation also passed.
