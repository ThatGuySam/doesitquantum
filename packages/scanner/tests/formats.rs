mod support;

// These containers hold synthetic marker bytes and structural tables only.
use diq_scanner::{CoverageState, Family, Scanner, Signal};

fn put(bytes: &mut [u8], offset: usize, value: &[u8]) {
    bytes[offset..offset + value.len()].copy_from_slice(value);
}

fn u16le(bytes: &mut [u8], offset: usize, value: u16) {
    put(bytes, offset, &value.to_le_bytes());
}

fn u32le(bytes: &mut [u8], offset: usize, value: u32) {
    put(bytes, offset, &value.to_le_bytes());
}

fn u64le(bytes: &mut [u8], offset: usize, value: u64) {
    put(bytes, offset, &value.to_le_bytes());
}

fn u32be(bytes: &mut [u8], offset: usize, value: u32) {
    put(bytes, offset, &value.to_be_bytes());
}

const X86_64: u32 = 0x0100_0007;
const ARM64: u32 = 0x0100_000c;
const MACH_DATA: usize = 0x100;

fn mach(cpu: u32, marker: &[u8]) -> Vec<u8> {
    let mut bytes = vec![0; MACH_DATA + marker.len()];
    u32le(&mut bytes, 0, 0xfeedfacf);
    u32le(&mut bytes, 4, cpu);
    u32le(&mut bytes, 8, if cpu == X86_64 { 3 } else { 0 });
    u32le(&mut bytes, 12, 2); // MH_EXECUTE
    u32le(&mut bytes, 16, 3);
    u32le(&mut bytes, 20, 224);

    let segment = 32;
    u32le(&mut bytes, segment, 0x19); // LC_SEGMENT_64
    u32le(&mut bytes, segment + 4, 152);
    put(&mut bytes, segment + 8, b"__TEXT");
    u64le(&mut bytes, segment + 24, 0x1000);
    u64le(&mut bytes, segment + 32, 0x1000);
    u64le(&mut bytes, segment + 40, MACH_DATA as u64);
    u64le(&mut bytes, segment + 48, marker.len() as u64);
    u32le(&mut bytes, segment + 56, 5);
    u32le(&mut bytes, segment + 60, 5);
    u32le(&mut bytes, segment + 64, 1);

    let section = segment + 72;
    put(&mut bytes, section, b"__cstring");
    put(&mut bytes, section + 16, b"__TEXT");
    u64le(&mut bytes, section + 32, 0x1000);
    u64le(&mut bytes, section + 40, marker.len() as u64);
    u32le(&mut bytes, section + 48, MACH_DATA as u32);
    u32le(&mut bytes, section + 64, 2); // S_CSTRING_LITERALS

    let dylib = 184;
    u32le(&mut bytes, dylib, 0x8000_0018); // LC_LOAD_WEAK_DYLIB
    u32le(&mut bytes, dylib + 4, 48);
    u32le(&mut bytes, dylib + 8, 24);
    u32le(&mut bytes, dylib + 16, 0x0003_0201);
    u32le(&mut bytes, dylib + 20, 0x0003_0000);
    put(&mut bytes, dylib + 24, b"@rpath/libfixture.dylib");

    let build = 232;
    u32le(&mut bytes, build, 0x32); // LC_BUILD_VERSION
    u32le(&mut bytes, build + 4, 24);
    u32le(&mut bytes, build + 8, 1);
    u32le(&mut bytes, build + 12, 0x000e_0000);
    u32le(&mut bytes, build + 16, 0x001a_0000);
    put(&mut bytes, MACH_DATA, marker);
    bytes
}

#[test]
fn universal_macho_uses_container_relative_locations_and_reports_bad_slices() {
    let x86 = mach(X86_64, b"ML-KEM-768\0");
    let arm = mach(ARM64, b"ML-DSA-65\0");
    let mut bytes = vec![0; 0x2000 + arm.len()];
    u32be(&mut bytes, 0, 0xcafebabe);
    u32be(&mut bytes, 4, 3);
    for (i, (cpu, offset, length)) in [
        (X86_64, 0x1000, x86.len()),
        (ARM64, 0x2000, arm.len()),
        (ARM64, 0x3000, 100),
    ]
    .into_iter()
    .enumerate()
    {
        let header = 8 + 20 * i;
        u32be(&mut bytes, header, cpu);
        u32be(&mut bytes, header + 4, if cpu == X86_64 { 3 } else { 0 });
        u32be(&mut bytes, header + 8, offset);
        u32be(&mut bytes, header + 12, length as u32);
        u32be(&mut bytes, header + 16, 12);
    }
    put(&mut bytes, 0x1000, &x86);
    put(&mut bytes, 0x2000, &arm);
    support::save("formats/universal.bin", &bytes);
    let report = Scanner::new().unwrap().inspect("opaque".to_owned(), &bytes);
    assert_eq!(report.format, Some("Mach-O universal"));
    for (marker, architecture, offset) in [
        ("ML-KEM-768", "X86_64", 0x1100),
        ("ML-DSA-65", "Aarch64", 0x2100),
    ] {
        let hit = report
            .findings
            .iter()
            .find(|hit| hit.matched == marker)
            .unwrap();
        assert_eq!(hit.location.architecture.as_deref(), Some(architecture));
        assert_eq!(hit.location.offset, Some(offset));
    }
    assert_eq!(
        report
            .findings
            .iter()
            .filter(|hit| hit.signal == Signal::Dependency
                && hit.location.region == "LC_LOAD_WEAK_DYLIB"
                && hit.detail.as_deref().unwrap().contains("3.2.1"))
            .count(),
        2
    );
    assert!(
        report
            .coverage
            .iter()
            .any(|row| row.state == CoverageState::Skipped && row.component.contains("slice 3"))
    );
    assert_eq!(
        report
            .metadata
            .iter()
            .filter(|row| row.key == "LC_BUILD_VERSION")
            .count(),
        2
    );

    let goblin::mach::Mach::Binary(compare) = goblin::mach::Mach::parse(&x86).unwrap() else {
        panic!("expected thin Mach-O");
    };
    assert_eq!(compare.libs, ["self", "@rpath/libfixture.dylib"]);
    let sections: Vec<_> = compare
        .segments
        .sections()
        .flatten()
        .map(|section| section.unwrap().0.name().unwrap().to_owned())
        .collect();
    assert_eq!(sections, ["__cstring"]);
}

#[test]
fn pe_dependency_and_import_keep_delay_load_context() {
    let mut bytes = vec![0; 0x600];
    put(&mut bytes, 0, b"MZ");
    u32le(&mut bytes, 0x3c, 0x80);
    put(&mut bytes, 0x80, b"PE\0\0");
    u16le(&mut bytes, 0x84, 0x8664);
    u16le(&mut bytes, 0x86, 1);
    u16le(&mut bytes, 0x94, 240);
    u16le(&mut bytes, 0x96, 0x22);
    let opt = 0x98;
    u16le(&mut bytes, opt, 0x20b);
    u64le(&mut bytes, opt + 24, 0x0001_4000_0000);
    u32le(&mut bytes, opt + 32, 0x1000);
    u32le(&mut bytes, opt + 36, 0x200);
    u32le(&mut bytes, opt + 56, 0x2000);
    u32le(&mut bytes, opt + 60, 0x200);
    u32le(&mut bytes, opt + 108, 16);
    u32le(&mut bytes, opt + 112 + 8, 0x1000); // normal imports
    u32le(&mut bytes, opt + 112 + 12, 40);
    u32le(&mut bytes, opt + 112 + 13 * 8, 0x1100); // delay imports
    u32le(&mut bytes, opt + 112 + 13 * 8 + 4, 64);

    let section = opt + 240;
    put(&mut bytes, section, b".rdata");
    u32le(&mut bytes, section + 8, 0x400);
    u32le(&mut bytes, section + 12, 0x1000);
    u32le(&mut bytes, section + 16, 0x400);
    u32le(&mut bytes, section + 20, 0x200);
    u32le(&mut bytes, section + 36, 0x4000_0040);

    u32le(&mut bytes, 0x200, 0x1040);
    u32le(&mut bytes, 0x20c, 0x1060);
    u32le(&mut bytes, 0x210, 0x1040);
    u64le(&mut bytes, 0x240, 0x1070);
    put(&mut bytes, 0x260, b"classical.dll");
    put(&mut bytes, 0x272, b"ECDSA_verify");

    u32le(&mut bytes, 0x300, 1);
    u32le(&mut bytes, 0x304, 0x1160);
    u32le(&mut bytes, 0x310, 0x1140);
    u64le(&mut bytes, 0x340, 0x1170);
    put(&mut bytes, 0x360, b"fixture.dll");
    put(&mut bytes, 0x372, b"OQS_KEM_ml_kem_768_decaps");
    put(&mut bytes, 0x3a0, b"ML-DSA-44");
    support::save("formats/delay.exe", &bytes);

    let report = Scanner::new().unwrap().inspect("opaque".to_owned(), &bytes);
    assert_eq!(report.format, Some("PE"));
    assert!(
        report
            .findings
            .iter()
            .any(|hit| hit.signal == Signal::Import && hit.matched == "ECDSA_verify")
    );
    let delay = report
        .findings
        .iter()
        .find(|hit| hit.signal == Signal::Import && hit.matched == "OQS_KEM_ml_kem_768_decaps")
        .unwrap();
    assert!(delay.detail.as_deref().unwrap().contains("delay-load"));
    assert_eq!(delay.location.offset, Some(0x372));
    assert_eq!(
        report
            .findings
            .iter()
            .filter(|hit| hit.signal == Signal::Dependency
                && hit.matched == "fixture.dll"
                && hit.location.region.contains("delay-load"))
            .count(),
        1
    );
    assert!(
        report
            .findings
            .iter()
            .any(|hit| hit.signal == Signal::Identifier && hit.matched == "ML-DSA-44")
    );

    let compare = goblin::pe::PE::parse(&bytes).unwrap();
    assert!(
        compare
            .sections
            .iter()
            .any(|section| section.name().unwrap() == ".rdata")
    );
    assert!(
        compare
            .imports
            .iter()
            .any(|import| import.name == "ECDSA_verify" && import.dll == "classical.dll")
    );
}

#[test]
fn oid_registry_bytes_and_der_algorithm_fields_have_distinct_meanings() {
    // Structurally complete SPKI with synthetic key bytes, plus a truncated copy.
    let key = [
        0x30, 0x11, 0x30, 0x0b, 0x06, 0x09, 0x60, 0x86, 0x48, 1, 0x65, 3, 4, 4, 2, 3, 2, 0, 1,
    ];
    let scanner = Scanner::new().unwrap();
    support::save("formats/key.der", &key);
    support::save("formats/truncated.der", &key[..key.len() - 1]);
    let spki = scanner.inspect("key".to_owned(), &key);
    let hit = &spki.findings[0];
    assert_eq!(hit.signal, Signal::PublicKeyOid);
    assert_eq!(hit.family, Family::PostQuantum);
    assert_eq!(hit.location.offset, Some(4));
    assert_eq!(hit.matched, "2.16.840.1.101.3.4.4.2");

    let truncated = scanner.inspect("truncated".to_owned(), &key[..key.len() - 1]);
    assert!(truncated.findings.is_empty());
    assert_eq!(truncated.coverage[0].state, CoverageState::Skipped);

    let binary = scanner.inspect("opaque".to_owned(), &mach(X86_64, &key[4..15]));
    assert!(
        binary
            .findings
            .iter()
            .any(|hit| hit.signal == Signal::OidIdentifier)
    );
    assert!(
        !binary
            .findings
            .iter()
            .any(|hit| hit.signal == Signal::PublicKeyOid)
    );
}

#[test]
fn certificate_reports_public_key_and_signature_fields_separately() {
    fn element(tag: u8, pieces: &[&[u8]]) -> Vec<u8> {
        let size = pieces.iter().map(|value| value.len()).sum::<usize>();
        assert!(size < 128);
        let mut bytes = vec![tag, size as u8];
        bytes.extend(pieces.iter().flat_map(|piece| piece.iter()).copied());
        bytes
    }

    let ed25519 = [0x30, 5, 6, 3, 0x2b, 0x65, 0x70];
    let x25519 = [0x30, 5, 6, 3, 0x2b, 0x65, 0x6e];
    let bits = [3, 2, 0, 1];
    let key = element(0x30, &[&x25519, &bits]);
    let date = element(0x17, &[b"261203120000Z"]);
    let validity = element(0x30, &[&date, &date]);
    let serial = [2, 1, 1];
    let name = [0x30, 0];
    let fields = element(0x30, &[&serial, &ed25519, &name, &validity, &name, &key]);
    let cert = element(0x30, &[&fields, &ed25519, &bits]);
    support::save("formats/certificate.der", &cert);
    let report = Scanner::new()
        .unwrap()
        .inspect("certificate".to_owned(), &cert);

    assert_eq!(report.format, Some("DER X.509 certificate"));
    assert_eq!(report.findings[0].signal, Signal::PublicKeyOid);
    assert_eq!(report.findings[0].role, diq_scanner::Role::KeyExchange);
    assert_eq!(report.findings[1].signal, Signal::CertificateSignatureOid);
    assert_eq!(report.findings[1].role, diq_scanner::Role::Signature);
}
