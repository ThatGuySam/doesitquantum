# Does It Quantum CLI

Run the CLI from a checkout with the Bun version in the root
[`package.json`](../../package.json).

```sh
bun install --frozen-lockfile --ignore-scripts
bun run cli help
bun run cli show tool/openssl
bun run cli scan .
```

The install command can fetch the locked YAML parser. CLI commands use the
installed copy, with Bun's automatic package installation disabled. There is
no telemetry, update check, or catalog download.

## Command I/O

| Command | Reads or runs | Connects to |
| --- | --- | --- |
| `help` or `--help` | Built-in usage text. | No network. |
| `show <ecosystem/id>` | The checkout's Markdown catalog. Prints the matching entry and source links. A bare ID also works. | No network. |
| `list [status]` | The Markdown catalog and the optional status argument. | No network. |
| `validate` | The Markdown catalog, including paths, schema, evidence fields, and provider relationships. | No network. |
| `scan [dir]` | The Markdown catalog and dependency declarations under the supplied directory, which defaults to the current directory. It reads npm manifests and lockfiles, Cargo manifests and lockfiles, Python requirements and pyproject files, Gemfiles, Go modules, Dockerfiles, and image declarations in YAML. | No network. |
| `local` | The Markdown catalog and version output from installed tools on `PATH`. Runs `ssh -V`, `openssl version`, `node --version`, `go version`, `age --version`, `caddy version`, and `java -version` when the corresponding entry exists. Go uses its installed toolchain with downloads disabled. | No network for the standard tools. Custom executables on `PATH` run with the caller's permissions. |
| `host <name[:port]>` | The server's initial TLS response to a hybrid-only ClientHello. | The named host via Bun's TCP socket, port 443 by default. The system resolver may look up the name. |
| `ssh <name[:port]>` | The SSH identification and advertised key exchange and host-key algorithms. | The named host via Bun's TCP socket, port 22 by default. The system resolver may look up the name. |

`scan` skips symlinks, hidden directories, and common dependency and build
directories. It examines up to 2,000 regular files under 5 MB. It reads text
and uses the catalog to interpret dependency versions. A dependency-only
finding has its own `dependencies` status. It needs review when the scan
cannot match the package to the cataloged version. Source links are printed
as text.

`show` resolves former product routes, including `os/alpine-3-24`, and
prints the description and “as of” version. `show --json` and `list --json`
include `as_of`, `overall_status`, and any inherited dependency assessment.
`list` orders results by `status_changed`, with name as the tie-breaker.

## What the probes measure

Only run `host` and `ssh` against systems you own or have permission to test.
The CLI does not perform key exchange or verify signatures. It sends protocol
negotiation messages, reads the first replies, and disconnects before the
server authenticates itself.

- [`host`](src/probe-tls.ts) asks for hybrid TLS 1.3 groups and stops before
  certificate authentication. A retry requesting an offered group confirms that
  the endpoint supports it. Alerts, malformed answers, and timeouts are
  inconclusive and exit with status 2. A probe reflects one endpoint at one time.
- [`ssh`](src/probe-ssh.ts) reads the server's advertised algorithms and
  disconnects before negotiation or login.

Run `bun test packages/cli` from the repository root. The Linux socket test
uses `strace` to detect network socket creation and connection attempts in the
CLI and its child processes. It allows the operating system's local
name-service cache lookup during `local`. GitHub Actions requires the test.
Set `REQUIRE_SOCKET_TRACE=1` on Linux to require it locally as well.
