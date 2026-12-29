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
installed copy, with Bun's automatic package installation disabled. The CLI
sends no telemetry and performs no update check or catalog download.

## Command I/O

| Command | Reads or runs | Connects to |
| --- | --- | --- |
| `help` or `--help` | Built-in usage text. | No network. |
| `show <ecosystem/id>` | The checkout's Markdown catalog. Prints the matching entry and source links. A unique bare ID, former ID or exact display name also works. Matches ignore case. Ambiguous input such as `openssl` lists the qualified IDs and exits with code 2. | No network. |
| `list [status]` | The Markdown catalog and the optional status argument. | No network. |
| `validate` | The Markdown catalog, including paths, schema, evidence fields, and provider relationships. | No network. |
| `scan [dir]` | The Markdown catalog and dependency declarations under the supplied directory, which defaults to the current directory. It reads npm manifests and lockfiles, Cargo manifests and lockfiles, Python requirements and pyproject files, Gemfiles, Go modules, Dockerfiles, and image declarations in YAML. | No network. |
| `local` | The Markdown catalog and version output from installed tools on `PATH`. Runs `ssh -V`, `openssl version`, `node --version`, `go version`, `age --version`, `caddy version`, and `java -version` when the corresponding entry exists. Go uses its installed toolchain with downloads disabled. | No network for the standard tools. Custom executables on `PATH` run with the caller's permissions. |
| `observe <file.jsonl>` | A local version 1 metadata file from the reference HTTPS client. Prints an unsigned evidence report. | No network. |
| `host <name[:port]>` | The server's initial TLS response to a hybrid-only ClientHello. | The named host via Bun's TCP socket, port 443 by default. The system resolver may look up the name. |
| `ssh <name[:port]>` | The SSH identification and advertised key exchange and host-key algorithms. | The named host via Bun's TCP socket, port 22 by default. The system resolver may look up the name. |

`scan` skips symlinks, hidden directories, and common dependency and build
directories. It examines up to 2,000 regular files under 5 MB. It reads text
and uses the catalog to interpret dependency versions. A dependency-only
finding has its own `dependencies` status. It needs review when the scan
cannot match the package to the cataloged version. Source links are printed
as text.

For each `go.mod`, `scan` reads direct and indirect requirements and applies
matching `replace` directives. A versioned remote replacement is checked under
its own module path. Local replacements, conflicts and excluded pins appear
as unlisted with a null version. Local replacement paths stay private. The
scan does not resolve the Go build list, read `go.work` or download modules.

`show` resolves former product routes, including `os/alpine-3-24`, and
prints the description and “as of” version. For an archived Go module path,
`show` lists recorded versions and exits with code 2. Use `scan` on a directory
with a pinned `go.mod` to check that module and release. A dependency-only
archive needs its own supplier assessment.

`show --json` and `list --json`
include `as_of`, `overall_status`, and any inherited dependency assessment.
`list` orders results by `status_changed`, with name as the tie-breaker.

## Observe a direct HTTPS request

`observe` reports claims from the separately built
[OpenSSL reference client](native/observe-https.c). It reads existing JSONL
and runs without the native binary or catalog. It gives no product or default
support verdict. The report cannot independently verify unsigned records or
measure connections outside the input.

```sh
bun run cli observe packages/cli/tests/fixtures/observation.jsonl
bun run cli observe packages/cli/tests/fixtures/observation.jsonl --json
```

The reference client builds on Linux with GCC and OpenSSL 3.5 or later.
From the repository root, use an existing writable scratch directory and
provide the CA PEM and DNS SAN name for an HTTPS listener you own. The example
uses a listener on loopback port 8443 and a CA file at `$ca_pem`.

```sh
scratch="$(mktemp -d -p "${TMPDIR:-$HOME/.cache/agent-scratch}" diq-observer.XXXXXX)"
gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -O2 \
  packages/cli/native/observe-https.c -o "$scratch/observe-https" -lssl -lcrypto
"$scratch/observe-https" 127.0.0.1 8443 fixture.invalid "$ca_pem" hybrid \
  3>>"$scratch/observations.jsonl"
bun run cli observe "$scratch/observations.jsonl" --json
```

The client accepts a numeric IPv4 address, port, DNS name for SNI and
certificate verification, local CA PEM bundle of up to 1 MiB, and group
policy. `classical` offers X25519, `hybrid` offers X25519MLKEM768, and
`mixed` offers both. The DNS name must match a certificate SAN and the
certificate must validate against the supplied trust bundle. The client
makes one TLS 1.3 connection, without DNS resolution, and writes one
`GET /` request with a Host header and `Connection: close` after verification.
There are no credentials, redirects, retries to a new connection, or fallback
to older TLS versions.

TCP connect, TLS, request write and status-line read share a five-second
deadline. The client reads at most 1 KiB while looking for the first status
line. It reports a final HTTP/1.0 or HTTP/1.1 status in the range 200–599,
including 4xx and 5xx. An interim response, premature close, malformed
status or timeout gives no HTTP status claim. A complete request write means
OpenSSL accepted the entire request buffer. A status line demonstrates a
reply over that connection. Response headers, body and HTTP message
completion are outside the measurement. The client closes the socket after
the status line or failure, without waiting for a TLS close-notify exchange.
Exit 0 means it observed a final status and printed `HTTP <code>` to stdout.
Exit 1 means the attempt failed to observe a final status. Exit 2 means
invalid arguments or local setup failure.

An optional fd 3 writes one JSON line per connection attempt to a separate
writable regular file after closing the socket. An export failure is reported
on stderr and leaves the workload's output and exit code intact. Argument
and setup failures produce no record. The record contains the UTC observation
time, random run ID, process ID, run-local connection ID, outbound leg,
producer and OpenSSL versions, measurement method, trust policy, protocol,
group and source, peer signature scheme, symmetric cipher suite, resumption
state, attempt outcome and optional HTTP status. It carries no endpoint
address, DNS name, CA path, certificate, request or response contents, or
credentials.

TLS algorithm IDs are numeric and interpreted against the
[IANA TLS Parameters snapshot dated 2026-11-05](https://www.iana.org/assignments/tls-parameters/).
The producer maps the two supported named groups and a set of exact peer
signature scheme names from OpenSSL. The cipher ID comes from OpenSSL's
protocol ID accessor. Missing or unmapped values are null. The offline report
preserves unrecognized numeric IDs with an unknown name or group type.
Authentication and symmetric cipher are independent of the group selection.
The report derives handshake, verification and request stages from the
attempt outcome.

A completed fresh handshake comes from a successful `SSL_connect` with
peer and hostname verification. If certificate verification rejects the
connection after OpenSSL established a group, the verification callback can
report the current group with its own provenance. Such records have no
verified-handshake or request claim. An unsuccessful negotiation can leave
the group unknown. The client opens a new socket for each invocation and
does not reuse connections or import sessions. An unexpected resumed session
ends the attempt with group and signature unknown. Inherited groups and
resumed request attribution are outside version 1 coverage.

Input is a regular UTF-8 file up to 4 MiB, with at most 4,096 lines and
4,096 bytes per line. Every record ends in a newline. Equivalent lines
count once per run. Conflicting records or structurally invalid records
with a readable run ID exclude that run. The report lists other rejected
lines by number and reason and counts only accepted claims. Input issues
give exit 2, even if part of the report could be read. Empty input produces
an empty report. A correctly recorded failed TLS or HTTP attempt is valid
evidence and does not by itself cause a report error.

Run the observer tests on tiki from the repository root. The native fixture
builds a temporary client, generates a CA and RSA leaf, and uses short-lived
listeners bound to ephemeral loopback ports. It covers classical and hybrid
success with the same cipher and signature, classical rejection, a mixed
offer selecting classical, trust and hostname rejection, a verified TLS
connection with no usable HTTP status, connection refusal and a handshake
timeout. It also exercises the offline report on the produced JSONL.

```sh
mq2 submit --class test -- bun test packages/cli
mq2 submit --class test -- python3 packages/cli/tests/observe-loopback.py
mq2 submit --class test -- bun run verify
```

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
