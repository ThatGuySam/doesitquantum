---
name: doesitquantum-inventory
description: Check a reviewed software or dependency inventory for documented post-quantum key exchange and signature support. Use for package lists, cloud services, and software migration planning.
---

# Does It Quantum inventory

## Review the inventory

Ask the user which software, packages, or services to check. Have them prepare and review the list locally before sharing it. Keep only approved product names, catalog ecosystem slugs (when known), and installed versions (when known). Leave private identifiers, device and account details, paths, and raw exports out of the lookup. Use a qualified catalog ID when an ecosystem or product name is ambiguous. Ask the user to confirm the intended listing when multiple candidates remain.

## Check the reviewed rows

- Use `check_inventory` for inventory rows. Send `rows` as an array of objects with `name`, optional `category` (the catalog ecosystem slug), and optional `version`. Send up to 100 rows per call. For example, `{"rows":[{"name":"OpenSSL","category":"tool","version":"3.5.0"}],"limit":10}`.
- Set `limit` to at most 10 results per page. While the response has a non-null `nextOffset`, resend the same rows and page size with `offset` set to `nextOffset` and `catalog_revision` set to the response's revision. If the server reports a catalog change, discard that batch's partial results and restart at offset 0 without the old revision. Account for every approved row across all batches.
- Use `check_apps` for a name-only lookup. Send up to 20 strings in `names`. Qualified IDs work here, for example `{"names":["tool/openssl","server/openssh-sshd"]}`. Treat this as listing-level evidence.

## Report the evidence

Report key exchange and signatures separately for each row. Give the version checked, the documented configuration or peer requirements where available, and the next action. Use the inventory's `documented_version` for each capability alongside the listing's `since_version`. A row can retain a catalog headline of “yes” even when the supplied version predates the documented threshold. If the version comparison is unknown, report the listing's scope and leave the installed-version conclusion unknown.

For “needs setup” (`setup`) or opt-in support (`pq-opt-in`), state the documented condition and who controls it. A required signing key may already exist or belong to the peer. Recommend manual configuration only when the evidence calls for it. Reserve “fully post-quantum” for evidence that all applicable capabilities default to post-quantum within the reviewed scope. A catalog result describes documented behavior. It does not observe the user's deployment.

Mark unlisted or unresolved products unknown and distinguish them from a listed product with inconclusive evidence. Cite each matched listing's `url` and the relevant `sources` under `key_exchange` and `signatures` when available. Use the cited scope when summarizing evidence. Finish with any rows still needing a version, a confirmed identity, or a configuration check.
