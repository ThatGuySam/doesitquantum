# Hosted updater preview

[updater-fallback.yml](updater-fallback.yml) is an inactive example. GitHub
Actions ignores this directory. The optional daily schedule is commented out.
Workflow activation and scheduling require separate review.

Run the offline gate from the repository root with the Bun version pinned in
`package.json`. It reads local observation logs without installing packages.

```sh
bun --no-install --no-env-file packages/updater/src/fallback-run.ts gate
```

Checks run when the newest valid `tiki` observation is over 48 hours old or
missing. Observation freshness cannot confirm that other updater jobs ran.
Set `FALLBACK_MAX_AGE_HOURS` to 1–720 or `FALLBACK_FORCE=true` to override the
gate. The gate alone never starts checks.

The following preview needs installed dependencies and network access to
public metadata. It rechecks the gate, writes proposals in a fresh directory
under the supplied scratch path outside the checkout, and validates them with
`apply --dry-run`. It makes no catalog edits, commits, or TLS observations.

```sh
FALLBACK_CHECKS=versions FALLBACK_LIMIT=50 \
  bun --no-install --no-env-file packages/updater/src/fallback-run.ts check /tmp
```

Choose `versions`, `dependencies`, or `all` (default). Each check selects 1–200
entries, default 50. Manual runs start at the beginning unless given a
`FALLBACK_CURSOR`. Use the check name and cursor from the same summary to
resume after that key. A scheduled run rotates through each check's eligible
pages by UTC day. Catalog changes can shift page boundaries.

Partial checks identify source errors, unanswered checks, or rejected
proposals. A shared Go release list can fail for multiple packages while other
registries still return valid results. One package's HTTP 404 and its skip count
as one result. Review partial results before advancing. A stopped command,
missing verdict or inconsistent page fails the run. Both partial and failed
reports give the starting cursor for a retry. Copy the command from the report.
The preview does not save a cursor for the next run.
