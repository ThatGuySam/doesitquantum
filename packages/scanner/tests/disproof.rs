#![cfg(target_os = "linux")]

mod support;

use std::fs;
use std::path::{Path, PathBuf};
use std::process::{Command, Output};
use std::sync::atomic::{AtomicUsize, Ordering};

use serde_json::Value;

static SEQUENCE: AtomicUsize = AtomicUsize::new(0);
const SCANNER: &str = env!("CARGO_BIN_EXE_diq-scanner");

struct Scratch(PathBuf);

impl Scratch {
    fn new() -> Self {
        let path = std::env::temp_dir().join(format!(
            "diq-scanner-test-{}-{}",
            std::process::id(),
            SEQUENCE.fetch_add(1, Ordering::Relaxed)
        ));
        fs::create_dir(&path).unwrap();
        Self(path)
    }

    fn write(&self, path: &str, bytes: impl AsRef<[u8]>) -> PathBuf {
        let path = self.0.join(path);
        fs::create_dir_all(path.parent().unwrap()).unwrap();
        fs::write(&path, bytes).unwrap();
        path
    }
}

impl Drop for Scratch {
    fn drop(&mut self) {
        fs::remove_dir_all(&self.0).unwrap();
    }
}

fn complete(output: Output) -> Vec<u8> {
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    output.stdout
}

fn command(dir: &Path, program: &str, args: &[&str]) {
    complete(
        Command::new(program)
            .current_dir(dir)
            .args(args)
            .output()
            .unwrap(),
    );
}

fn reports(paths: &[&Path], flags: &[&str]) -> Vec<Value> {
    let bytes = complete(
        Command::new(SCANNER)
            .args(["--json"])
            .args(flags)
            .arg("--")
            .args(paths)
            .output()
            .unwrap(),
    );
    let report: Value = serde_json::from_slice(&bytes).unwrap();
    assert_eq!(report["schema_version"], 1);
    report["files"].as_array().unwrap().clone()
}

fn findings(file: &Value) -> &[Value] {
    file["findings"].as_array().unwrap()
}

fn has(file: &Value, signal: &str, marker: &str) -> bool {
    findings(file)
        .iter()
        .any(|item| item["signal"] == signal && item["matched"] == marker)
}

#[test]
fn blind_elf_fixtures_do_not_promote_evidence_to_implementation_or_default() {
    let work = Scratch::new();
    // The scanner receives opaque names. Ground truth is assigned only here.
    work.write(
        "classical.c",
        "const char *name(void) { return \"ssh-ed25519\"; }\nint main(void) { return name()[0]; }",
    );
    work.write(
        "names.c",
        r#"
        const char names[] = "mlkem768x25519-sha256\0ML-DSA-65\0X25519MLKEM768\0"
                             "2.16.840.1.101.3.4.4.2\0prefix-ML-KEM-768\0";
        const unsigned char raw_group_code[] = { 0x11, 0xec };
        int main(void) { return names[0] + raw_group_code[0]; }
    "#,
    );
    work.write(
        "library.c",
        r#"
        const char *marker(void) { return "ML-KEM-768"; }
        void OQS_KEM_ml_kem_768_encaps(void) { /* deliberately a stub */ }
        void EVP_PKEY_encapsulate(void) { /* deliberately a stub */ }
    "#,
    );
    work.write("unused.c", "int main(void) { return 0; }");
    command(&work.0, "cc", &["classical.c", "-o", "04"]);
    command(&work.0, "cc", &["-s", "names.c", "-o", "02"]);
    command(
        &work.0,
        "cc",
        &[
            "-shared",
            "-fPIC",
            "-Wl,-soname,lib01.so",
            "library.c",
            "-o",
            "lib01.so",
        ],
    );
    command(
        &work.0,
        "cc",
        &["unused.c", "-Wl,--no-as-needed", "-L.", "-l01", "-o", "03"],
    );
    command(&work.0, "cc", &["-c", "library.c", "-o", "library.o"]);
    command(&work.0, "ar", &["rcs", "05", "library.o"]);
    command(&work.0, "ar", &["rcsT", "06", "library.o"]);
    let inputs: Vec<_> = ["03", "02", "04", "lib01.so", "05", "06"]
        .map(|id| work.0.join(id))
        .into();
    for path in &inputs {
        support::save(
            &format!("blind/{}", path.file_name().unwrap().to_str().unwrap()),
            &fs::read(path).unwrap(),
        );
    }
    let results = reports(
        &inputs.iter().map(PathBuf::as_path).collect::<Vec<_>>(),
        &[],
    );
    let [unused, names, classical, library, archive, thin] = results.as_slice() else {
        panic!("unexpected reports");
    };
    assert!(has(unused, "dependency", "lib01.so"));
    assert!(
        findings(unused)
            .iter()
            .filter(|item| item["matched"] == "lib01.so")
            .all(|item| item["wording"]
                .as_str()
                .unwrap()
                .ends_with("Use of its post-quantum algorithms is unknown."))
    );
    assert_eq!(unused["conclusion"], diq_scanner::NO_PQ_EVIDENCE);
    assert_eq!(classical["conclusion"], diq_scanner::NO_PQ_EVIDENCE);
    assert!(has(classical, "identifier", "ssh-ed25519"));
    for (marker, role) in [
        ("mlkem768x25519-sha256", "key_exchange"),
        ("ML-DSA-65", "signature"),
        ("X25519MLKEM768", "key_exchange"),
    ] {
        let hit = findings(names)
            .iter()
            .find(|item| item["matched"] == marker)
            .unwrap();
        assert_eq!(hit["signal"], "identifier");
        assert_eq!(hit["role"], role);
        assert!(
            hit["wording"]
                .as_str()
                .unwrap()
                .ends_with("Implementation and use are unknown.")
        );
        let offset = hit["location"]["offset"].as_u64().unwrap() as usize;
        assert_eq!(
            &fs::read(&inputs[1]).unwrap()[offset..offset + marker.len()],
            marker.as_bytes()
        );
    }
    assert!(has(names, "oid_identifier", "2.16.840.1.101.3.4.4.2"));
    assert!(
        !findings(names)
            .iter()
            .any(|item| item["signal"] == "tls_group_table" || item["matched"] == "ML-KEM-768")
    );
    assert!(has(library, "export", "OQS_KEM_ml_kem_768_encaps"));
    assert!(
        findings(library)
            .iter()
            .filter(|item| item["matched"] == "OQS_KEM_ml_kem_768_encaps")
            .all(|item| item["wording"]
                .as_str()
                .unwrap()
                .ends_with("Runtime use is unknown."))
    );
    assert_eq!(
        findings(library)
            .iter()
            .find(|item| item["matched"] == "EVP_PKEY_encapsulate")
            .unwrap()["family"],
        "unspecified"
    );
    assert!(has(archive, "internal_symbol", "OQS_KEM_ml_kem_768_encaps"));
    assert!(findings(archive).iter().all(|item| {
        item["location"]["component"]
            .as_str()
            .unwrap()
            .contains("member 1 library.o")
    }));
    assert!(
        thin["partial"]
            .as_array()
            .is_some_and(|items| !items.is_empty())
    );
    assert_eq!(thin["conclusion"], diq_scanner::NO_PQ_EVIDENCE);
}

#[test]
fn elf_without_section_headers_retains_dynamic_dependency_offsets() {
    let work = Scratch::new();
    work.write("lib.c", "int marker(void) { return 0; }");
    work.write("main.c", "int main(void) { return 0; }");
    command(
        &work.0,
        "cc",
        &["-shared", "-fPIC", "lib.c", "-o", "libfixture.so"],
    );
    command(
        &work.0,
        "cc",
        &[
            "main.c",
            "-Wl,--no-as-needed",
            "-L.",
            "-lfixture",
            "-o",
            "main",
        ],
    );
    let mut bytes = fs::read(work.0.join("main")).unwrap();
    let ranges = if bytes[4] == 2 {
        [40..48, 58..64]
    } else {
        [32..36, 46..52]
    };
    for range in ranges {
        bytes[range].fill(0);
    }
    let path = work.write("sectionless", &bytes);
    support::save("blind/sectionless", &bytes);
    let output = reports(&[&path], &[]);
    let dependency = findings(&output[0])
        .iter()
        .find(|hit| hit["signal"] == "dependency" && hit["matched"] == "libfixture.so")
        .unwrap();
    let offset = dependency["location"]["offset"].as_u64().unwrap() as usize;
    assert!(bytes[offset..].starts_with(b"libfixture.so\0"));
}

#[test]
fn full_tls_group_table_requires_binary_context() {
    let work = Scratch::new();
    work.write(
        "table.c",
        r#"
        #ifdef GO_MARKER
        __attribute__((section(".go.buildinfo"), used))
        const unsigned char buildinfo[] = "\xff Go buildinf:";
        #endif
        const unsigned short groups[] = { 4588, 29, 23, 24, 25 };
        int main(void) { return groups[0]; }
    "#,
    );
    command(&work.0, "cc", &["table.c", "-o", "01"]);
    command(&work.0, "cc", &["-DGO_MARKER", "table.c", "-o", "02"]);
    for name in ["01", "02"] {
        support::save(
            &format!("tables/{name}"),
            &fs::read(work.0.join(name)).unwrap(),
        );
    }
    let output = reports(&[&work.0.join("01"), &work.0.join("02")], &[]);
    assert!(
        !findings(&output[0])
            .iter()
            .any(|hit| hit["signal"] == "tls_group_table")
    );
    assert!(findings(&output[1]).iter().any(|hit| {
        hit["signal"] == "tls_group_table"
            && hit["role"] == "key_exchange"
            && hit["matched"]
                .as_str()
                .unwrap()
                .starts_with("4588 (0x11ec)")
    }));
}

#[test]
fn bundle_symlinks_and_unreadable_regions_are_explicit() {
    let work = Scratch::new();
    let app = work.0.join("Fixture.app");
    let mut info = plist::Dictionary::new();
    info.insert("CFBundleExecutable".into(), "test-bin".into());
    info.insert(
        "CFBundleIdentifier".into(),
        "org.example.scanner-fixture".into(),
    );
    info.insert("LSMinimumSystemVersion".into(), "14.0".into());
    let mut bytes = Vec::new();
    plist::Value::Dictionary(info)
        .to_writer_binary(&mut bytes)
        .unwrap();
    support::save("Fixture.app/Contents/Info.plist", &bytes);
    support::save("Fixture.app/Contents/MacOS/test-bin", b"\x7fELF");
    support::save("Fixture.app/Contents/Resources/marker.txt", b"ML-KEM-768");
    work.write("Fixture.app/Contents/Info.plist", bytes);
    work.write("Fixture.app/Contents/MacOS/test-bin", b"\x7fELF");
    work.write(
        "Fixture.app/Contents/Resources/ML-KEM-768.txt",
        "ML-KEM-768",
    );
    let outside = work.write("outside", b"\x7fELF");
    let link = app.join("Contents/Resources/outside");
    std::os::unix::fs::symlink(&outside, &link).unwrap();
    std::os::unix::fs::symlink(&app, app.join("loop")).unwrap();
    let files = reports(&[&app], &[]);
    let bundle = files
        .iter()
        .find(|file| file["format"] == "macOS app bundle")
        .unwrap();
    assert!(
        bundle["metadata"]
            .as_array()
            .unwrap()
            .iter()
            .any(|m| m["key"] == "declared main executable"
                && m["value"] == "Contents/MacOS/test-bin")
    );
    let skipped: Vec<_> = files
        .iter()
        .filter(|file| !file["partial"].as_array().unwrap().is_empty())
        .collect();
    assert!(
        skipped
            .iter()
            .any(|file| file["path"].as_str().unwrap().ends_with("test-bin"))
    );
    let without = reports(&[&link], &[]);
    assert_eq!(without.len(), 1);
    assert!(without[0]["format"].is_null());
    let with = reports(&[&link], &["--follow-symlinks"]);
    assert!(with.iter().any(|file| file["format"] == "ELF"));
    assert!(
        skipped
            .iter()
            .flat_map(|file| file["partial"].as_array().unwrap())
            .all(|note| note.as_str().unwrap().ends_with("Support is unknown."))
    );

    let large = work.write("oversized", []);
    fs::OpenOptions::new()
        .write(true)
        .open(&large)
        .unwrap()
        .set_len(diq_scanner::MAX_FILE_BYTES as u64 + 1)
        .unwrap();
    assert!(
        reports(&[&large], &[])[0]["coverage"][0]["detail"]
            .as_str()
            .unwrap()
            .contains("limit")
    );
}

#[test]
fn no_network_syscalls_or_target_exec_when_traced() {
    let Some(tracer) = std::env::var_os("STRACE").or_else(|| {
        Command::new("strace")
            .arg("-V")
            .output()
            .ok()
            .filter(|result| result.status.success())
            .map(|_| "strace".into())
    }) else {
        assert!(
            std::env::var_os("REQUIRE_SOCKET_TRACE").is_none(),
            "strace is required for this check"
        );
        eprintln!("strace unavailable; offline syscall test skipped");
        return;
    };
    let work = Scratch::new();
    let fixture = work.write("must-not-run.sh", "#!/bin/sh\ntouch should-never-exist\n");
    use std::os::unix::fs::PermissionsExt;
    fs::set_permissions(&fixture, fs::Permissions::from_mode(0o755)).unwrap();
    let trace = work.0.join("strace.log");
    complete(
        Command::new(tracer)
            .current_dir(&work.0)
            .args(["-f", "-qq", "-e", "trace=%network,execve,execveat", "-o"])
            .arg(&trace)
            .arg(SCANNER)
            .arg(&fixture)
            .arg(std::env::current_exe().unwrap())
            .output()
            .unwrap(),
    );
    let trace = fs::read_to_string(trace).unwrap();
    let calls: Vec<_> = trace.lines().collect();
    assert_eq!(calls.len(), 1, "unexpected syscall trace:\n{trace}");
    assert!(
        calls[0].contains("execve(") && calls[0].contains(SCANNER),
        "{trace}"
    );
    assert!(!work.0.join("should-never-exist").exists());
}

#[test]
fn ntt_requires_two_tables_in_read_only_data() {
    let work = Scratch::new();
    let tables = |companion: bool| {
        (0_u32..128)
            .flat_map(|i| {
                let reversed = i.reverse_bits() >> 25;
                let exponent = if companion {
                    2 * reversed + 1
                } else {
                    reversed
                };
                let residue = (0..exponent).fold(1_u16, |x, _| (u32::from(x) * 17 % 3329) as u16);
                residue.to_le_bytes()
            })
            .collect::<Vec<_>>()
    };

    let roots = tables(false);
    let mut marker_pair = roots.clone();
    marker_pair.extend_from_slice(&tables(true));
    // Include a pair whose root table crosses a chunk boundary.
    let mut crossing = vec![0; 256 * 1024 - 37];
    crossing.extend_from_slice(&marker_pair);
    work.write("pair.bin", crossing);
    work.write("roots.bin", roots);
    for (name, section, input) in [
        ("pair", ".rodata", "pair.bin"),
        ("decoy", ".rodata", "roots.bin"),
        ("writable", ".data", "pair.bin"),
    ] {
        let source = format!(".section {section}\n.incbin \"{input}\"\n");
        work.write("table.s", source);
        command(&work.0, "cc", &["-c", "table.s", "-o", name]);
        support::save(
            &format!("ntt/{name}"),
            &fs::read(work.0.join(name)).unwrap(),
        );
    }
    let output = reports(
        &[
            &work.0.join("pair"),
            &work.0.join("decoy"),
            &work.0.join("writable"),
        ],
        &[],
    );
    let hits = |i: usize| {
        findings(&output[i])
            .iter()
            .filter(|hit| hit["signal"] == "ntt_fingerprint")
            .collect::<Vec<_>>()
    };
    assert_eq!(hits(0).len(), 1);
    assert_eq!(
        hits(0)[0]["wording"],
        format!(
            "Found constants consistent with ML-KEM/Kyber in {}. Implementation and runtime use are unknown.",
            work.0.join("pair").display()
        )
    );
    assert!(hits(1).is_empty());
    assert!(hits(2).is_empty());
}
