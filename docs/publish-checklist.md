# Publication checklist

Checked on 2026-12-03 before opening the repository to the public.

| Check | Result |
| --- | --- |
| Catalog and README | Bun 1.3.14 validated 880 Markdown entries and the append-only change log. The generated README groups entries by ecosystem, shows counts and both capabilities, and fits below [GitHub's 500 KiB limit](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes). An older generated list failed `readme:check` with the expected stale README error. |
| CLI and network | The full verification run passed 50 tests, including 38 CLI tests. The Linux trace detected a deliberate loopback socket and found no network socket or unexpected connection attempts in the offline commands. TLS alert tests confirm that a refused probe is inconclusive. The [command reference](../packages/cli/README.md) lists the reads and connections for each command. |
| Site compatibility | Built the site from the Markdown checkout. The static output had 880 API records, pages for all 880 README detail links, both self-ratings, and the post-quantum guide. This was a local build. The new detail pages go live with a future site deployment. |
| Self-ratings | Both new entries passed strict quote validation. The [website probe](../catalog/web/does-it-quantum.md#observed-on-2026-12-03) reported `X25519MLKEM768`. OpenSSL confirmed the group and observed an ECDSA signature. The [CLI entry](../catalog/tool/does-it-quantum-cli.md) records both capabilities as not applicable to the CLI itself. |
| Licences | The repository includes the official [CC BY 4.0](../LICENSE-DATA) and [Apache-2.0](../LICENSE) texts. The README specifies which material each covers and gives the catalog attribution. |
| Contributions and CI | The [contribution guide](../CONTRIBUTING.md), issue forms, and pull request template request public evidence and exact quotes. The [validation workflow](../.github/workflows/validate.yml) uses full commit SHAs for actions, read-only repository access, and requires the Linux socket test. Fork pull requests run without repository secrets. |

The strict catalog-wide quote audit still reports six inherited missing
excerpts across the GitHub HTTPS, npm, and Stripe entries. The standard
validator reports these as warnings and requires exact quotes for new claims.

## History and tracked files

Betterleaks scanned all reachable Git history and the tracked tree and reported
zero secrets. The manual review found zero personal email addresses in file
contents, machine-specific paths, actual account IDs, private deployment files,
or private research material. Email-like strings were SSH algorithm names.
Account-ID-like matches were a documentation placeholder and a TLS fixture
value. Earlier revisions contain three draft placeholders that have been
resolved in the current files. Git author and committer metadata uses the
maintainer's existing public Git identity.

## Repository settings

When making the repository public, enable **Private vulnerability reporting**
under **Settings → Advanced Security**. The [security policy](../SECURITY.md)
also gives reporters a direct-message fallback. [GitHub's setup instructions](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/configure-vulnerability-reporting/configure-for-a-repository)
