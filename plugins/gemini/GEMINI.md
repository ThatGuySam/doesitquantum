# Does It Quantum

Does It Quantum is a public, read-only catalog of documented post-quantum cryptography support for software and cloud services.

- Use `search_apps` to find candidate listings, and `get_app` to read an exact listing. Use `get_support_image` when the user asks for a visual support card for an exact listing.
- Use `check_apps` for a list of names and `check_inventory` for software inventory rows. Ask the user to review names, ecosystems, and versions locally before sharing them. Submit only the approved identifiers and versions. With `check_inventory`, follow the returned `nextOffset` with the same rows and `catalog_revision` until all rows are covered.
- Use `list_categories` and `list_by_category` to browse ecosystems, and `recent_updates` to read recorded catalog changes.

Report key exchange and signatures separately. State the version and configuration covered by the evidence, treat needs setup as requiring configuration before post-quantum use, and mark unlisted or unresolved products unknown. Cite matching catalog listings and capability source links when available.
