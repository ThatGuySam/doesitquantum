# Stage 1 verification on Tiki

On 2026-12-03, the stage 1 scanner inspected both `/usr/lib/libcrypto.so*`
paths and `/usr/bin/ssh` on Linux x86-64. The full text output is in
[tiki-smoke.txt](tiki-smoke.txt). The symlink option was explicit so the report
includes both the alias and its resolved file. The version strings below
describe evidence present in the inspected bytes.

| Artifact | What the scan found |
| --- | --- |
| `/usr/lib/libcrypto.so` → `/usr/lib/libcrypto.so.3` | OpenSSL 3.6.5. 241 findings per path, including ML-KEM-512/768/1024, ML-DSA and SLH-DSA identifiers, `X25519MLKEM768`, and the ML-KEM-768 OID. Exports include the generic `EVP_KEM_fetch` and `EVP_PKEY_encapsulate` APIs with OpenSSL ABI versions. |
| `/usr/bin/ssh` | OpenSSH 10.6p1. 87 findings, including `mlkem768x25519-sha256`, `mlkem768nistp256-sha256`, both `sntrup761x25519-sha512` forms, and ML-DSA-44/Ed25519 signature identifiers. ELF `DT_NEEDED` declares `libcrypto.so.3`. The ordinary symbol table is absent. |

SHA-256 of the inputs:

```text
a75a864dcda6ef9e4dc29fad4b7988ca832b904c3915a63c920062c40763dae1  /usr/lib/libcrypto.so.3
0d82109d60d32e5ca4007bd39b4abf213ff037fca99491bc2669a6b52051b74c  /usr/bin/ssh
```

## Disproof controls

The locked Cargo test run passed all ten tests with the Linux tracer required.
The generated fixtures cover classical markers, a stripped string-only mock,
dedicated and generic symbol stubs, an unused linked library, nested binary
locations, a truncated universal slice, an oversized file and an external
symlink. The string-only and stub fixtures retained the scanner’s uncertainty
wording. The test that requires a full TLS group table rejected a lone group
number and rejected the table without Go build-info context.

The local smoke check also compiled a program containing only `main`, using
`-Wl,--no-as-needed /usr/lib/libcrypto.so.3` to retain the dependency. Its
scan reported the library reference and kept support unknown. The real OpenSSL
and SSH files supplied the positive controls. Runtime algorithm selection on
both remains unknown.

The scanner passed the fixture syscall test. A separate `strace` run on the
smoke targets showed the initial scanner `execve`, zero network syscalls, and
zero additional exec calls. The tracer was Arch Linux’s strace 7.3 package,
verified against the Arch Linux keyring and extracted into scratch.

## Repeat

From this crate, using a built scanner:

```sh
target/debug/diq-scanner --follow-symlinks /usr/lib/libcrypto.so* /usr/bin/ssh
target/debug/diq-scanner --json --follow-symlinks /usr/lib/libcrypto.so* /usr/bin/ssh
strace -f -qq -e trace=%network,execve,execveat -- \
  target/debug/diq-scanner --follow-symlinks /usr/lib/libcrypto.so* /usr/bin/ssh
```

The PE and Mach-O fixture tests compare ordinary import/section coverage
against Goblin. They cover the parser on byte fixtures. Native host tests ran
on Linux. Neither the fixtures nor the smoke check measures recall on packed,
optimized or stripped real-world artifacts across platforms.
