# Crypto evidence benchmark starter

This harness builds source-owned controls, checks their runtime behavior, and
compares that behavior with the native scanner's static output. It starts with
Linux ELF and key encapsulation. The result documents failure modes of using
static signals to predict what a workload did.

## Run the matrix

Build the native scanner from the same revision. Use Python 3.11+, a C compiler
and linker for Linux, `pkg-config`, and installed OpenSSL 3.5+ development files.
Rust and Node are optional. The Rust fixture uses a native C bridge to the same
OpenSSL provider. Use a trusted Node 24.7+ runtime for KEM and Node 25.5+ for
the optional single-executable fixture. Only binaries built in the scratch
directory and explicitly selected toolchains are executed. The suite uses no
network and deletes its temporary build products on exit.

```sh
cargo build --locked --offline -j 2 --manifest-path packages/scanner/Cargo.toml
python3 packages/scanner/eval/run.py \
  --scanner packages/scanner/target/debug/diq-scanner \
  --cc gcc --rustc rustc --node node --node-sea > "$TMPDIR/diq-eval.json"
```

On Tiki, submit the build and run through `mq2` and use the installed Rust
1.99.1 toolchain. The `--cc` option accepts another installed GNU-compatible
C frontend such as Clang. The C matrix varies optimization and stripping.
The Rust matrix also exercises ThinLTO. Run each toolchain version in a separate
invocation and keep its JSON receipt. The SEA case uses about 150 MiB of disk
with the tested Node build. The Node executable itself is scanned separately
from the SEA and both are subject to normal scanner limits.

## Ground truth and scores

The KEM ground truth comes from a successful encapsulation and decapsulation
round trip with matching 32-byte shared secrets and the expected ciphertext
length. The named tests use ML-KEM-768. The externally configured tests run
both ML-KEM-768 and X25519 DHKEM through the same executable. The no-crypto
controls contain a plain program, a label, a crypto-looking stub symbol or
copied arithmetic constants. The table control contains both FIPS 203 tables.
Its source only reads and prints a value.

The JSON stores compiler and runtime versions, fixture and artifact hashes,
build commands, per-artifact findings and coverage, and verified workload
outcomes. Identical input hashes share a single static scan, even when they
were used in different runs. The rates intentionally score an unsafe proxy
that treats any PQ or hybrid static finding as a prediction of ML-KEM use on
that run. Unsupported or size-limited artifacts are counted separately. The
scanner itself reports evidence and leaves runtime use unknown.

Compiler variants and repeated runs of the same artifact are correlated.
Treat reported fractions as descriptive for this matrix. They do not estimate
the error rate of the scanner on independently sampled software. A file-level
benchmark needs separate ground truth for implementation presence, reference,
configuration and actual operation. Keep signature ground truth separate from
key establishment.

## Candidate version pairs

These are candidates for later fixture generation. For each pair, record the
exact tag or commit, package digest, toolchain, architecture, link mode,
features, provider, runtime configuration and independently checked outcome.

| Candidate | Comparison to verify |
| --- | --- |
| Node 24.6.0 and 24.7.0 | Test the JavaScript KEM API before and after ML-KEM became available there. Check bundled OpenSSL capabilities separately. [Node release](https://nodejs.org/en/blog/release/v24.7.0) |
| OpenSSL 3.4 and 3.5 default providers | Check the upstream ML-KEM introduction with explicit provider and peer configuration. Run both a classical and a hybrid TLS fixture where the release supports them. [OpenSSL groups](https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/) |
| Go 1.23 and 1.24 | Differentiate the draft Kyber TLS group from the standardized ML-KEM group. Verify explicit `CurvePreferences` and the version-specific default. [Go 1.23](https://go.dev/doc/go1.23#crypto/tls) · [Go 1.24](https://go.dev/doc/go1.24#crypto/tls) |
| One pinned Rustls release, two providers | Build the same client with `ring` and `aws-lc-rs`. Record the selected provider and compare the peer-confirmed group. Repeat with ThinLTO, stripped symbols and a second architecture. [Rustls provider API](https://docs.rs/rustls/0.23.48/rustls/crypto/struct.CryptoProvider.html) |

Keep upstream project families separate when summarizing results. Pair a
source-reviewed capability label with an independently observed operation.
For TLS, use owned peers and record selected group, handshake completion and
verification separately. Keep build variants from the same project together
when holding out examples for testing a new rule.

## Scan the signed OpenSSL archive pair

On Arch with the distribution keyring, `gpgv`, `bsdtar` and `curl`, this
replays a static comparison across the OpenSSL 3.4.1 and 3.5.0 release
boundary. It verifies the pinned package digests and signatures, reads the
two libraries from each archive as data, and prints four scanner reports as
consecutive JSON documents. It uses the official [Arch package archive](https://archive.archlinux.org/packages/o/openssl/).

```sh
bash packages/scanner/eval/scan-arch-openssl.sh packages/scanner/target/debug/diq-scanner
```

The 3.4.1 `libssl` reports the experimental Kyber group name. Upstream uses
that literal in the diagnostic TLS trace name table. A retained trace entry
establishes a name association and leaves implementation and negotiation
unknown. The 3.5.0 `libcrypto` adds identifier, OID and paired-table evidence.
[OpenSSL 3.4.1 trace table](https://raw.githubusercontent.com/openssl/openssl/openssl-3.4.1/ssl/t1_trce.c)
· [OpenSSL 3.5.0 release](https://github.com/openssl/openssl/releases/tag/openssl-3.5.0)
