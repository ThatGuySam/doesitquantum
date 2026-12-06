# Does It Quantum file scanner

Experimental and unreleased. This read-only scanner reports static evidence of
post-quantum and classical public-key algorithms in selected files. It cannot
establish which algorithms an application enables or negotiates. Finding
post-quantum code in a file does not show that a connection uses it.

## Run from this checkout

Use Rust 1.99.1, the toolchain pinned in CI. From this directory:

```sh
cargo build --locked
target/debug/diq-scanner /usr/bin/ssh
target/debug/diq-scanner --json /path/to/App.app /path/to/program.exe
target/debug/diq-scanner --follow-symlinks /usr/lib/libcrypto.so
```

The scanner takes one or more file or directory paths and writes to stdout.
Use `--` before paths that start with a hyphen. It reads regular files, skips
symlinks by default and follows them only with `--follow-symlinks`. That flag
allows targets outside the selected directory. It opens no network connections
and executes no scanned file. Partial scans still produce a report and exit 0.
Invalid arguments and output errors exit 2.

## Run the browser demo

Use Rust 1.99.1 with the `wasm32-unknown-unknown` target. From this
directory, run `bash scripts/build-web.sh`. On Tiki, submit it through
`mq2`. The script builds with two Cargo jobs and stages six static files in
`target/web/`. Serve that directory over HTTPS or from a loopback HTTP
server with `application/wasm` for `diq_scanner.wasm`.

The page loads the worker source and Wasm before enabling the file controls.
It then applies `connect-src 'none'`. It can restart the worker from memory
after cancellation. Files are read inside the worker in spans of at most
256 KiB. The same Rust scan emits the CLI JSON schema, including partial
coverage. Browser-supplied path labels and errors reflect the browser's file
access.

The build rejects Wasm larger than 768 KiB raw or 320 KiB after `gzip -9`.
The browser build has a 64 MiB Wasm linear memory ceiling. The shared parser
caps its per-file object-table cache at 8 MiB and a single table request at
2 MiB. The browser also caps its retained JSON output at 16 MiB before adding
a record describing any truncated output.

See [stage 2 verification](docs/tiki-stage-2.md) for the local network
test, parity fixtures, and NTT validation.

## Read the report

- Evidence records carry the exact matched bytes as text or a decoded identifier,
  the signal, algorithm family and role, rule version, source, and location.
  Offsets in JSON are decimal byte offsets from the start of the submitted file,
  including for universal slices and archive members. A missing offset means
  the format reader did not expose one for that record.
- Key exchange and signatures have distinct roles. Generic APIs and ambiguous
  public-key identifiers can have unspecified families or roles. An imported or
  exported symbol establishes a named reference or declaration. A version string
  or an ELF ABI version supplies only the identity evidence stated in the record.
- An algorithm OID found as text or bytes has unknown object context. The
  standalone DER reader distinguishes an SPKI field from the outer certificate
  signature field. It checks structure and leaves key validity and signer
  trust unknown.
- The contextual TLS table rule requires the whole versioned group sequence in
  read-only data plus a Go build-info marker. It reports a possible table
  association. Individual values such as `0x11ec` carry no result.
- The NTT rule requires both complete ML-KEM roots tables near one another in
  read-only data. It reports constants consistent with ML-KEM/Kyber and
  leaves implementation and runtime use unknown. One copied table is insufficient.
- Coverage records identify architecture slices, inspected byte ranges and
  reasons for omitted regions. A missing hit or skipped region leaves support
  unknown. JSON uses schema version 1 and includes the same uncertainty wording
  as the text output.

The [local proof](docs/tiki-proof.md) records the smoke inputs and results.
The [benchmark starter](eval/README.md) builds controlled fixtures and compares
static signals with independently checked operations.

## Coverage

The scanner reads ELF, thin and universal Mach-O, PE/COFF, regular `ar`
archives, and standalone DER SPKI and certificates. An unpacked macOS `.app`
gets a bundle record with selected XML or binary `Info.plist` keys and an
inventory of its regular files, including helpers, frameworks and plug-ins.
It records declared Mach-O deployment targets and code-signature load commands.
Platform, SDK, signer trust and available runtime providers cannot be verified
from that metadata alone.

The scanner reads at most 64 MiB per input file and 256 MiB per invocation.
It limits paths to 4,096, directory depth to 32, archive nesting to three levels,
members and slices to 256 per input, and findings to 512 per input. Reports
identify these limits when reached. Unsupported formats, thin archive external
members, compressed data, debug data and unavailable tables can leave gaps.
Packed files, dynamic loading, optimization and stripping can hide evidence.
Java archives, ASAR, CMS, embedded certificate discovery, verification of
application signatures, other NTT layouts, and captures remain outside the
supported formats. Browser reports currently contain file evidence only.
Local catalog matching still needs a signed snapshot with verified artifact
identities.

## Contribute a rule

Edit [rules.json](rules.json). Give the rule a unique ID, the exact identifiers
or typed symbols, algorithm family and role, and a primary source link. Preserve
draft and predecessor names separately. Add a fixture with a positive and a
near miss if changing how an identifier is recognized, then increment the rule
version. The default rule set is embedded at build time.

Run `cargo test --locked -j 2` and `cargo clippy --locked -j 2 --all-targets -- -D warnings`.
Linux fixtures build small binaries with `cc` and `ar`. Set
`REQUIRE_SOCKET_TRACE=1` to require `strace`; `STRACE` can name a locally
available tracer. CI requires the trace.

## Dependency pins

`Cargo.lock` fixes the transitive versions. Before updating it, verify the
registry publication date and licence of each changed crate. Apply the
repository’s seven-day minimum release age to direct and transitive updates.

| Crate | Pin | Published | Licence |
| --- | --- | --- | --- |
| [object](https://crates.io/crates/object/0.41.0) | 0.41.0 | 2026-11-10 | Apache-2.0 OR MIT |
| [plist](https://crates.io/crates/plist/1.10.4) | 1.10.4 | 2026-11-16 | MIT |
| [goblin](https://crates.io/crates/goblin/0.10.7), fixture comparison only | 0.10.7 | 2026-05-28 | MIT |
| [aho-corasick](https://crates.io/crates/aho-corasick/1.1.5) | 1.1.5 | 2026-08-03 | Unlicense OR MIT |
| [cap-fs-ext](https://crates.io/crates/cap-fs-ext/4.0.3) | 4.0.3 | 2026-08-20 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT |
| [cap-std](https://crates.io/crates/cap-std/4.0.3) | 4.0.3 | 2026-08-20 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT |
| [rustix](https://crates.io/crates/rustix/1.1.6) | 1.1.6 | 2026-10-27 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT |
| [serde](https://crates.io/crates/serde/1.0.229) | 1.0.229 | 2026-07-18 | MIT OR Apache-2.0 |
| [serde_json](https://crates.io/crates/serde_json/1.0.154) | 1.0.154 | 2026-10-11 | MIT OR Apache-2.0 |
