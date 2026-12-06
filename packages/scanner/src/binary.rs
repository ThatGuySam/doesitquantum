use object::read::archive::ArchiveFile;
use object::read::macho::{FatArch, MachOFatFile32, MachOFatFile64};
use object::{
    BinaryFormat, File, FileKind, NameOrOrdinal, Object, ObjectSection, ObjectSegment,
    ObjectSymbol, ReadRef, SectionKind, SymbolKind,
};

use crate::rules::{RegionContext, Rule, Rules};
use crate::{
    Coverage, CoverageState, Family, FileReport, Finding, Location, Metadata, Role, Signal,
};

mod input;
mod linkage;

use input::{CHUNK_BYTES, Input, ReadAt, View};

pub(crate) const MAX_FILE: usize = 64 * 1024 * 1024;
const MAX_REGIONS: usize = 2_048;
const MAX_FINDINGS: usize = 512;
const MAX_TABLE_ENTRIES: usize = 65_536;
const MAX_MEMBERS: usize = 256;
const MAX_CONTAINER_DEPTH: usize = 3;
const MAX_DER_BYTES: u64 = 1024 * 1024;
const MAX_LABEL: usize = 512;

type ObjectFile<'data, 'reader> = File<'data, View<'data, 'reader>>;

struct Scope {
    name: String,
    architecture: Option<String>,
    base: u64,
}

impl Scope {
    fn child(&self, label: &str, offset: u64) -> Self {
        Self {
            name: format!("{} [{label}]", self.name),
            architecture: None,
            base: self.base.saturating_add(offset),
        }
    }

    fn location(&self, region: &str, offset: Option<u64>) -> Location {
        Location {
            component: self.name.clone(),
            architecture: self.architecture.clone(),
            region: region.to_owned(),
            offset: offset.and_then(|offset| self.base.checked_add(offset)),
        }
    }
}

struct Scan<'a> {
    rules: &'a Rules,
    report: FileReport,
    remaining_scan_bytes: usize,
    remaining_artifacts: usize,
}

pub(crate) fn inspect(rules: &Rules, label: String, size: u64, read_at: &ReadAt<'_>) -> FileReport {
    let read_failed = std::cell::Cell::new(false);
    let reader = |offset, buffer: &mut [u8]| {
        let result = read_at(offset, buffer);
        if result.is_err() {
            read_failed.set(true);
        }
        result
    };
    let input = Input::new(size, &reader);
    let mut scan = Scan {
        rules,
        report: FileReport {
            path: label.clone(),
            ..FileReport::default()
        },
        remaining_scan_bytes: size.min(MAX_FILE as u64) as usize * 2,
        remaining_artifacts: MAX_MEMBERS + 1,
    };
    let scope = Scope {
        name: label,
        architecture: None,
        base: 0,
    };
    if size > MAX_FILE as u64 {
        scan.skip(&scope, "file", "file byte limit reached");
    } else {
        scan.artifact(&scope, input.view(), 0);
        if input.limit_reached() {
            scan.skip(&scope, "object tables", "parser cache limit reached");
        }
        if read_failed.get() {
            scan.skip(&scope, "file bytes", "input read was incomplete");
        }
    }
    scan.report
}

impl Scan<'_> {
    fn coverage(
        &mut self,
        scope: &Scope,
        region: &str,
        range: Option<(u64, u64)>,
        state: CoverageState,
        detail: impl Into<String>,
    ) {
        if self.report.coverage.len() > MAX_REGIONS {
            return;
        }
        let (region, range, state, detail) = if self.report.coverage.len() == MAX_REGIONS {
            (
                "remaining regions",
                None,
                CoverageState::Skipped,
                "coverage record limit reached".to_owned(),
            )
        } else {
            (region, range, state, detail.into())
        };
        let location = scope.location(region, range.map(|(offset, _)| offset));
        self.report.coverage.push(Coverage {
            component: location.component,
            architecture: location.architecture,
            region: location.region,
            offset: location.offset,
            length: range.map(|(_, length)| length),
            state,
            detail,
        });
    }

    fn skip(&mut self, scope: &Scope, region: &str, reason: impl ToString) {
        self.coverage(
            scope,
            region,
            None,
            CoverageState::Skipped,
            reason.to_string(),
        );
    }

    fn metadata(
        &mut self,
        scope: &Scope,
        region: &str,
        offset: Option<u64>,
        key: &str,
        value: String,
    ) {
        if self.report.metadata.len() >= MAX_REGIONS {
            self.skip(scope, region, "metadata record limit reached");
            return;
        }
        self.report.metadata.push(Metadata {
            key: key.to_owned(),
            value,
            location: scope.location(region, offset),
        });
    }

    fn add(&mut self, finding: Finding, scope: &Scope) {
        if self.report.findings.len() < MAX_FINDINGS {
            self.report.findings.push(finding);
        } else if !self
            .report
            .coverage
            .iter()
            .any(|row| row.region == "remaining findings")
        {
            self.skip(scope, "remaining findings", "finding limit reached");
        }
    }

    fn hit(
        &mut self,
        location: Location,
        scope: &Scope,
        rule: &Rule,
        signal: Signal,
        matched: String,
        detail: Option<String>,
    ) {
        let component = &scope.name;
        let wording = match signal {
            Signal::Identifier => format!(
                "Found the name {matched} in {component}. Implementation and use are unknown."
            ),
            Signal::OidIdentifier => format!(
                "Found the OID {matched} in {component}. Object role, implementation and use are unknown."
            ),
            Signal::PublicKeyOid => format!(
                "Found {matched} in a public-key algorithm field in {component}. Runtime use is unknown."
            ),
            Signal::CertificateSignatureOid => format!(
                "Found {matched} in a certificate signature algorithm field in {component}. Runtime use is unknown."
            ),
            Signal::TlsGroupTable => format!(
                "Found a table consistent with {} in {component}. Implementation and use are unknown.",
                rule.algorithm
            ),
            Signal::NttFingerprint => format!(
                "Found constants consistent with {} in {component}. Implementation and runtime use are unknown.",
                rule.algorithm
            ),
            Signal::Import => {
                format!("Found the import {matched} in {component}. Runtime use is unknown.")
            }
            Signal::Export => {
                format!("Found the export {matched} in {component}. Runtime use is unknown.")
            }
            Signal::InternalSymbol => {
                format!("Found the symbol {matched} in {component}. Runtime use is unknown.")
            }
            Signal::VersionString => format!(
                "Found the version string {matched} in {component}. Build configuration and runtime use are unknown."
            ),
            Signal::Dependency => unreachable!(),
        };
        self.add(
            Finding {
                signal,
                role: rule.role,
                family: rule.family,
                algorithm: rule.algorithm.clone(),
                matched,
                location,
                rule: format!("{}@{}", rule.id, self.rules.version),
                source: rule.source.clone(),
                wording,
                detail,
            },
            scope,
        );
    }

    fn dependency(
        &mut self,
        scope: &Scope,
        region: &str,
        offset: Option<u64>,
        name: &[u8],
        detail: Option<String>,
        source: &str,
    ) {
        let name = label(name);
        self.add(
            Finding {
                signal: Signal::Dependency,
                role: Role::Unspecified,
                family: Family::Unspecified,
                algorithm: name.clone(),
                matched: name.clone(),
                location: scope.location(region, offset),
                rule: format!("declared-dependency@{}", self.rules.version),
                source: source.to_owned(),
                wording: format!(
                    "{} references {name}. Use of its post-quantum algorithms is unknown.",
                    scope.name
                ),
                detail,
            },
            scope,
        );
    }

    fn artifact(&mut self, scope: &Scope, bytes: View<'_, '_>, depth: usize) {
        if depth > MAX_CONTAINER_DEPTH {
            self.skip(
                scope,
                "container",
                "archive/universal nesting limit reached",
            );
            return;
        }
        if self.remaining_artifacts == 0 {
            self.skip(
                scope,
                "container",
                "total archive member and slice limit reached",
            );
            return;
        }
        self.remaining_artifacts -= 1;
        let kind = FileKind::parse(bytes);
        let prefix = bytes
            .read_bytes_at(0, bytes.size.min(4))
            .unwrap_or_default();
        let format = match kind {
            Ok(FileKind::Elf32 | FileKind::Elf64) => "ELF",
            Ok(FileKind::MachO32 | FileKind::MachO64) => "Mach-O",
            Ok(FileKind::MachOFat32 | FileKind::MachOFat64) => "Mach-O universal",
            Ok(FileKind::Pe32 | FileKind::Pe64) => "PE",
            Ok(FileKind::Coff | FileKind::CoffBig) => "COFF",
            Ok(FileKind::Archive) => "ar",
            _ if prefix.starts_with(b"\x7fELF") => "ELF",
            _ if prefix.starts_with(b"MZ") => "PE",
            _ => {
                if prefix.first() == Some(&0x30) && bytes.size > MAX_DER_BYTES {
                    self.skip(scope, "DER", "DER byte limit reached");
                    return;
                }
                let der = (prefix.first() == Some(&0x30))
                    .then(|| bytes.read_bytes_at(0, bytes.size).ok())
                    .flatten()
                    .and_then(crate::der::fields);
                if let Some((format, fields)) = der {
                    if depth == 0 {
                        self.report.format = Some(format);
                    }
                    self.coverage(
                        scope,
                        "DER",
                        Some((0, bytes.size)),
                        CoverageState::Parsed,
                        "algorithm fields parsed; certificate trust and key validity unverified",
                    );
                    for (signal, oid) in fields {
                        if let Some(rule) = self.rules.oid(oid) {
                            self.hit(
                                scope.location(format, bytes.offset_of(oid)),
                                scope,
                                rule,
                                signal,
                                rule.oid.clone().unwrap_or_default(),
                                None,
                            );
                        }
                    }
                } else {
                    self.skip(
                        scope,
                        "file",
                        "unsupported format or unrecognized/truncated header",
                    );
                }
                return;
            }
        };
        if depth == 0 {
            self.report.format = Some(format);
        }
        match kind {
            Ok(FileKind::Archive) => self.archive(scope, bytes, depth),
            Ok(FileKind::MachOFat32) => match MachOFatFile32::parse(bytes) {
                Ok(fat) => self.universal(scope, bytes, fat.arches(), depth),
                Err(error) => self.skip(scope, "universal header", error),
            },
            Ok(FileKind::MachOFat64) => match MachOFatFile64::parse(bytes) {
                Ok(fat) => self.universal(scope, bytes, fat.arches(), depth),
                Err(error) => self.skip(scope, "universal header", error),
            },
            _ => match File::parse(bytes) {
                Ok(file) => {
                    let mut scope = Scope {
                        name: scope.name.clone(),
                        architecture: None,
                        base: scope.base,
                    };
                    scope.architecture = Some(format!("{:?}", file.architecture()));
                    self.object(&scope, bytes, &file, format);
                }
                Err(error) => self.skip(scope, "object header", error),
            },
        }
    }

    fn archive(&mut self, scope: &Scope, bytes: View<'_, '_>, depth: usize) {
        match ArchiveFile::parse(bytes) {
            Ok(archive) if archive.is_thin() => self.skip(
                scope,
                "archive members",
                "thin archive references external files",
            ),
            Ok(archive) => {
                self.coverage(
                    scope,
                    "archive members",
                    None,
                    CoverageState::Parsed,
                    "ar member headers",
                );
                for (index, result) in archive.members().enumerate() {
                    if index >= MAX_MEMBERS || self.remaining_artifacts == 0 {
                        self.skip(scope, "remaining archive members", "member limit reached");
                        break;
                    }
                    let member = match result {
                        Ok(member) => member,
                        Err(error) => {
                            self.skip(scope, "remaining archive members", error);
                            break;
                        }
                    };
                    let child = scope.child(
                        &format!("member {} {}", index + 1, label(member.name())),
                        member.file_range().0,
                    );
                    let (offset, size) = member.file_range();
                    match bytes.subrange(offset, size) {
                        Some(data) => self.artifact(&child, data, depth + 1),
                        None => self.skip(
                            &child,
                            "archive member",
                            "Invalid archive member size or offset",
                        ),
                    }
                }
            }
            Err(error) => self.skip(scope, "archive header", error),
        }
    }

    fn universal(
        &mut self,
        scope: &Scope,
        bytes: View<'_, '_>,
        arches: &[impl FatArch],
        depth: usize,
    ) {
        self.coverage(
            scope,
            "universal header",
            None,
            CoverageState::Parsed,
            format!("{} Mach-O slices", arches.len()),
        );
        for (index, arch) in arches.iter().take(MAX_MEMBERS).enumerate() {
            if self.remaining_artifacts == 0 {
                self.skip(
                    scope,
                    "remaining Mach-O slices",
                    "total archive member and slice limit reached",
                );
                return;
            }
            let offset = arch.offset().into();
            let mut child = scope.child(
                &format!("slice {} {:?}", index + 1, arch.architecture()),
                offset,
            );
            child.architecture = Some(format!("{:?}", arch.architecture()));
            match bytes.subrange(offset, arch.size().into()) {
                Some(data)
                    if matches!(
                        FileKind::parse(data),
                        Ok(FileKind::MachO32 | FileKind::MachO64)
                    ) =>
                {
                    self.artifact(&child, data, depth + 1);
                }
                Some(_) => self.skip(
                    &child,
                    "Mach-O slice",
                    "invalid or unsupported Mach-O header",
                ),
                None => self.skip(&child, "Mach-O slice", "Invalid fat arch offset or size"),
            }
        }
        if arches.len() > MAX_MEMBERS {
            self.skip(scope, "remaining Mach-O slices", "slice limit reached");
        }
    }

    fn object(
        &mut self,
        scope: &Scope,
        bytes: View<'_, '_>,
        file: &ObjectFile<'_, '_>,
        format: &str,
    ) {
        self.coverage(scope, "object header", None, CoverageState::Parsed, format);
        self.linkage(scope, bytes, file);
        self.symbols(scope, bytes, file);
        if file.format() == BinaryFormat::Elf {
            match file.build_id() {
                Ok(Some(id)) => self.metadata(
                    scope,
                    "ELF notes",
                    bytes.offset_of(id),
                    "GNU build ID",
                    hex(id),
                ),
                Ok(None) => (),
                Err(error) => self.skip(scope, "ELF notes", error),
            }
        }
        let go_tls = [".go.buildinfo", "__go_buildinfo"].into_iter().any(|name| {
            file.section_by_name(name)
                .and_then(|section| section.file_range())
                .is_some_and(|(offset, size)| {
                    let mut header = [0; 14];
                    size >= header.len() as u64
                        && bytes.read_into(offset, &mut header).is_ok()
                        && header == *b"\xff Go buildinf:"
                })
        });
        let mut sections = file.sections();
        for section in sections.by_ref().take(MAX_REGIONS) {
            let name = section
                .name_bytes()
                .map_or_else(|_| format!("section #{}", section.index().0), label);
            let name = match section.segment_name_bytes() {
                Ok(Some(segment)) => format!("{}/{name}", label(segment)),
                _ => name,
            };
            let range = section.file_range();
            let kind = section.kind();
            if !matches!(
                kind,
                SectionKind::Data
                    | SectionKind::ReadOnlyData
                    | SectionKind::ReadOnlyString
                    | SectionKind::Text
            ) || name.starts_with(".zdebug")
            {
                self.coverage(scope, &name, range, CoverageState::Skipped, "outside identifier scan scope (for example, debug, relocation, or no file contents)");
                continue;
            }
            match (range, section.compressed_file_range()) {
                (Some((offset, size)), Ok(compression))
                    if compression.format == object::CompressionFormat::None =>
                {
                    self.region(
                        scope,
                        &name,
                        (offset, size),
                        bytes,
                        RegionContext {
                            read_only_data: kind == SectionKind::ReadOnlyData,
                            go_tls_table: go_tls && kind == SectionKind::ReadOnlyData,
                        },
                    );
                }
                (None, _) => self.coverage(
                    scope,
                    &name,
                    None,
                    CoverageState::Absent,
                    "no bytes in file",
                ),
                (_, Ok(compression)) if compression.format != object::CompressionFormat::None => {
                    self.skip(scope, &name, "compressed section")
                }
                (_, Err(error)) => self.skip(scope, &name, error),
                _ => self.skip(scope, &name, "unrecognized section encoding"),
            }
        }
        if sections.next().is_some() {
            self.skip(scope, "remaining sections", "section limit reached");
        }
        if file.sections().next().is_none() {
            self.skip(scope, "section table", "no sections available");
            for (index, segment) in file.segments().take(MAX_REGIONS).enumerate() {
                let name = format!("load segment #{}", index + 1);
                let (offset, size) = segment.file_range();
                self.region(
                    scope,
                    &name,
                    (offset, size),
                    bytes,
                    RegionContext::default(),
                );
            }
        }
    }

    fn region(
        &mut self,
        scope: &Scope,
        name: &str,
        (offset, size): (u64, u64),
        bytes: View<'_, '_>,
        context: RegionContext,
    ) {
        if !bytes.contains(offset, size) {
            self.skip(scope, name, "file-backed region is out of bounds");
            return;
        }
        if size > self.remaining_scan_bytes as u64 {
            self.coverage(
                scope,
                name,
                Some((offset, size)),
                CoverageState::Skipped,
                "byte inspection limit reached",
            );
            return;
        }
        self.remaining_scan_bytes -= size as usize;
        self.coverage(
            scope,
            name,
            Some((offset, size)),
            CoverageState::Parsed,
            "scanned file-backed bytes for supported identifiers",
        );
        let (left, right) = self.rules.overlap(context);
        let mut data = Vec::new();
        for position in (0..size as usize).step_by(CHUNK_BYTES) {
            let start = position.saturating_sub(left);
            let end = (position + CHUNK_BYTES).min(size as usize);
            let read_end = (end + right).min(size as usize);
            data.resize(read_end - start, 0);
            if bytes.read_into(offset + start as u64, &mut data).is_err() {
                self.skip(scope, name, "region read was incomplete");
                break;
            }
            // Assign matches by their end offset to preserve the matcher's ordering.
            let ends = position + 1 - start..=end - start;
            for (index, rule, signal, matched) in self.rules.find(&data, context, ends) {
                let location = scope.location(name, Some(offset + (start + index) as u64));
                self.hit(location, scope, rule, signal, matched, None);
                if self.report.findings.len() >= MAX_FINDINGS {
                    self.skip(
                        scope,
                        name,
                        "finding limit reached while scanning this region",
                    );
                    return;
                }
            }
        }
    }

    fn symbols(&mut self, scope: &Scope, bytes: View<'_, '_>, file: &ObjectFile<'_, '_>) {
        let macho = file.format() == BinaryFormat::MachO;
        let mut imported = std::collections::HashSet::new();
        let mut exported = std::collections::HashSet::new();
        self.table(scope, "imports", file.imports(), |scan, import| {
            if let NameOrOrdinal::Name(name) = import.name() {
                let library = (!import.library().is_empty())
                    .then(|| format!("from {}", label(import.library())));
                let abi = match import.flags() {
                    object::ImportFlags::Pe { delay: true } => {
                        Some("PE delay-load import".to_owned())
                    }
                    object::ImportFlags::Elf {
                        version: Some(version),
                        ..
                    } => Some(format!("ELF ABI {}", label(version))),
                    _ => None,
                };
                let detail = describe([
                    library,
                    abi,
                    import.is_weak().then(|| "weak reference".to_owned()),
                ]);
                if scan.symbol(
                    scope.location("imports", bytes.offset_of(name)),
                    scope,
                    macho,
                    name,
                    Signal::Import,
                    detail,
                ) {
                    imported.insert(name);
                }
            }
        });
        self.table(scope, "exports", file.exports(), |scan, export| {
            if let NameOrOrdinal::Name(name) = export.name() {
                let detail = match export.target() {
                    object::ExportTarget::Address { address } => {
                        Some(format!("virtual address 0x{address:x}"))
                    }
                    _ => Some("forwarded or re-exported declaration".to_owned()),
                };
                let abi = match export.flags() {
                    object::ExportFlags::Elf {
                        version: Some(version),
                        ..
                    } => Some(format!("ELF ABI {}", label(version))),
                    _ => None,
                };
                let detail = describe([detail, abi]);
                if scan.symbol(
                    scope.location("exports", bytes.offset_of(name)),
                    scope,
                    macho,
                    name,
                    Signal::Export,
                    detail,
                ) {
                    exported.insert(name.to_vec());
                }
            }
        });
        self.table(
            scope,
            "ordinary symbol table",
            Ok(file.symbols().map(Ok)),
            |scan, symbol| {
                if matches!(symbol.kind(), SymbolKind::Text | SymbolKind::Unknown)
                    && let Ok(name) = symbol.name_bytes()
                    && !imported.contains(name)
                    && !exported.contains(name)
                {
                    let signal = if symbol.is_undefined() {
                        Signal::Import
                    } else {
                        Signal::InternalSymbol
                    };
                    let location = scope.location("ordinary symbol table", bytes.offset_of(name));
                    scan.symbol(location, scope, macho, name, signal, None);
                }
            },
        );
    }

    fn symbol(
        &mut self,
        location: Location,
        scope: &Scope,
        macho: bool,
        name: &[u8],
        signal: Signal,
        detail: Option<String>,
    ) -> bool {
        let normalized = if macho {
            name.strip_prefix(b"_").unwrap_or(name)
        } else {
            name
        };
        let Some(rule) = self.rules.symbol(normalized) else {
            return false;
        };
        self.hit(location, scope, rule, signal, label(name), detail);
        true
    }

    fn table<T, I>(
        &mut self,
        scope: &Scope,
        name: &str,
        entries: object::Result<I>,
        mut record: impl FnMut(&mut Self, T),
    ) where
        I: Iterator<Item = object::Result<T>>,
    {
        let iter = match entries {
            Ok(iter) => iter,
            Err(error) => {
                self.skip(scope, name, error);
                return;
            }
        };
        let mut count = 0;
        for result in iter {
            if count == MAX_TABLE_ENTRIES {
                self.skip(scope, name, "table entry limit reached");
                return;
            }
            match result {
                Ok(entry) => {
                    count += 1;
                    record(self, entry);
                }
                Err(error) => {
                    self.skip(scope, name, error);
                    return;
                }
            }
        }
        let state = if count == 0 {
            CoverageState::Absent
        } else {
            CoverageState::Parsed
        };
        self.coverage(
            scope,
            name,
            None,
            state,
            format!("{count} entries inspected"),
        );
    }
}

fn label(bytes: &[u8]) -> String {
    let mut text = String::from_utf8_lossy(&bytes[..bytes.len().min(MAX_LABEL)]).into_owned();
    if bytes.len() > MAX_LABEL {
        text.push('…');
    }
    text
}

fn hex(bytes: &[u8]) -> String {
    bytes
        .iter()
        .take(MAX_LABEL)
        .map(|byte| format!("{byte:02x}"))
        .collect()
}

fn describe<const N: usize>(fields: [Option<String>; N]) -> Option<String> {
    let parts: Vec<_> = fields.into_iter().flatten().collect();
    (!parts.is_empty()).then(|| parts.join(", "))
}
