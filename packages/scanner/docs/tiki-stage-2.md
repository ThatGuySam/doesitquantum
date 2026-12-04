# Stage 2 verification on Tiki

On 2026-12-03, the queued scanner checks passed on Linux x86-64 using Rust
1.99.1 and headless Chromium 155.0.8059.84. The native tests passed with
the socket tracer required. The Wasm was 593,763 bytes raw and 206,334 bytes
with `gzip -9`.

## Chromium proof

The test served the static page on loopback, recorded Chromium HTTP(S)
requests and WebSocket openings, and independently logged requests received
by the server. Loading the page took six asset requests, including the Wasm.
The test verified the tightened `connect-src` blocked a same-origin probe,
then observed **zero requests** during file selection, folder selection,
drop, cancellation and rescan.

CLI and Wasm JSON matched across 27 records after accounting for the
browser's basename labels. The same native fixture bytes covered stripped
ELF, sectionless ELF, unused linkage, regular and thin archives, a Mach-O universal file with
a truncated slice, PE imports, DER, macOS bundle metadata and NTT controls.
A separate ELF with a 60 MiB read-only section tested an identifier across a
chunk boundary, an identifier with a disqualifying prefix, and a version
string across a boundary. The largest source read was 262,144 bytes and Wasm
linear memory reached 3,932,160 bytes. Dropping a macOS app bundle with
the same large ELF reached the same memory usage. Chromium went offline
before the cancellation and successfully scanned again without reloading the page.

A separate loopback test served the scanner on a different origin from a
sandboxed iframe's parent. With the scanner's HTTP CSP permitting that
parent and the parent's CSP allowing the scanner frame, a DER scan finished
with zero post-ready requests.

For a Linux reproduction, use a fresh absolute `SCANNER_PARITY_FIXTURES`
directory and set `PLAYWRIGHT_MODULE` to Playwright Core 1.58.2's
`index.mjs`. With the pinned Rust toolchain, run these in order from the
scanner directory. Use `CHROMIUM` if the executable is elsewhere.

```sh
cargo build --locked -j 2
cargo test --locked -j 2
bash scripts/build-web.sh
node scripts/verify-web.mjs
```

On Tiki, run the Cargo and web builds sequentially through `mq2` and the
last command as a separate browser job.

## NTT validation

Rule `ml-kem-ntt-roots@2` derives both tables from FIPS 203 Algorithms 9
and 10 and Appendix A using integer modular arithmetic. It uses original
code and no upstream implementation source or table bytes. It recognizes
unsigned 16-bit residues in either byte order, requires both 128-entry
sequences within 2 KiB of each other in a read-only data section, and
records the start of the roots table. [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)

| Input | GNU build ID | Roots offset in original ELF |
| --- | --- | --- |
| OpenSSL 3.6.5 `/usr/lib/libcrypto.so.3` | `1a725f84d7c552e667ab3d384230a9b5e8597acd` | `0x4580e0` |
| Chromium 155.0.8059.84 BoringSSL build | `5d5548cb28306d7315041c787c89e78b73f3ea2b` | `0x10be520` |

Chromium exceeds the 64 MiB input cap. For validation, `readelf -SW`
confirmed the span was in `.rodata`. An ELF test object wrapped 1,024
unchanged bytes from Chromium at file offset `0x10be420` in its own
`.rodata`. The scanner found the roots 256 bytes into that span. The
OpenSSL check used the original full file. The fixture tests rejected a
single copied roots table and a complete pair in writable data.

Both builds matched the little-endian encoding. This check leaves SIMD,
signed and Montgomery layouts, and other NTT families unmeasured.
