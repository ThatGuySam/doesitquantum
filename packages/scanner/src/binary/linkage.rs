use object::endian::LittleEndian as LE;
use object::read::elf::{Dyn, ElfFile, FileHeader, ProgramHeader};
use object::read::macho::{LoadCommandVariant, MachHeader, MachOFile};
use object::read::pe::{ImageNtHeaders, Import, PeFile};
use object::{File, Object, elf, macho, pe};

use super::{MAX_TABLE_ENTRIES, Scan, Scope, hex, label, offset_of};
use crate::{CoverageState, Signal};

const ELF_SOURCE: &str = "https://gabi.xinuos.com/elf/08-dynamic.html";
const MACH_SOURCE: &str =
    "https://github.com/apple-oss-distributions/xnu/blob/main/EXTERNAL_HEADERS/mach-o/loader.h";
const PE_SOURCE: &str =
    "https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#import-directory-table";

impl Scan<'_> {
    pub(super) fn linkage(&mut self, scope: &Scope, bytes: &[u8], file: &File<'_>) {
        match file {
            File::Elf32(elf) => self.elf(scope, elf),
            File::Elf64(elf) => self.elf(scope, elf),
            File::MachO32(mach) => self.mach(scope, mach),
            File::MachO64(mach) => self.mach(scope, mach),
            File::Pe32(pe) => self.pe(scope, pe),
            File::Pe64(pe) => self.pe(scope, pe),
            _ => self.coverage(
                scope,
                "linked libraries",
                None,
                CoverageState::Absent,
                "no native loader declarations",
            ),
        }
        if matches!(file, File::Pe32(_) | File::Pe64(_)) {
            self.table(
                scope,
                "PE import descriptors",
                file.import_libraries(),
                |scan, library| {
                    let name = library.name();
                    scan.dependency(
                        scope,
                        "PE import descriptors",
                        offset_of(bytes, name),
                        name,
                        None,
                        PE_SOURCE,
                    );
                },
            );
        }
    }

    fn elf<Elf: FileHeader>(&mut self, scope: &Scope, file: &ElfFile<'_, Elf>) {
        let bytes = file.data();
        let table = match file.elf_dynamic_table() {
            Ok(table) => table,
            Err(error) => {
                self.skip(scope, "ELF dynamic entries", error);
                return;
            }
        };
        if table.is_empty() {
            self.elf_segments(scope, file);
            return;
        }
        for (index, entry) in table.iter().enumerate() {
            if index == MAX_TABLE_ENTRIES {
                self.skip(
                    scope,
                    "ELF dynamic entries",
                    "dynamic table entry limit reached",
                );
                return;
            }
            if matches!(entry.tag, elf::DT_NEEDED | elf::DT_SONAME) {
                match table.string(entry) {
                    Ok(name) => self.elf_name(scope, bytes, entry.tag, name),
                    Err(error) => self.skip(scope, "ELF dynamic string table", error),
                }
            }
        }
        self.coverage(
            scope,
            "ELF dynamic entries",
            None,
            CoverageState::Parsed,
            "DT_NEEDED and DT_SONAME",
        );
    }

    fn elf_segments<Elf: FileHeader>(&mut self, scope: &Scope, file: &ElfFile<'_, Elf>) {
        let region = "ELF PT_DYNAMIC";
        let endian = file.endian();
        let bytes = file.data();
        let headers = file.elf_program_headers();
        let Some(segment) = headers
            .iter()
            .find(|header| header.p_type(endian) == elf::PT_DYNAMIC)
        else {
            self.coverage(
                scope,
                region,
                None,
                CoverageState::Absent,
                "no dynamic segment",
            );
            return;
        };
        let entries = match segment.dynamic(endian, bytes) {
            Ok(Some(entries)) => entries,
            Ok(None) => return,
            Err(error) => {
                self.skip(scope, region, error);
                return;
            }
        };
        let Some(end) = entries
            .iter()
            .take(MAX_TABLE_ENTRIES)
            .position(|entry| entry.d_tag(endian) == elf::DT_NULL)
        else {
            self.skip(
                scope,
                region,
                "missing terminator or dynamic table entry limit reached",
            );
            return;
        };
        let entries = &entries[..end];
        let value = |tag| {
            entries
                .iter()
                .find(|entry| entry.d_tag(endian) == tag)
                .map(|entry| entry.d_val(endian).into())
        };
        let strings = value(elf::DT_STRTAB)
            .zip(value(elf::DT_STRSZ))
            .and_then(|(addr, size)| {
                headers
                    .iter()
                    .filter(|header| header.p_type(endian) == elf::PT_LOAD)
                    .find_map(|header| header.data_range(endian, bytes, addr, size).ok().flatten())
            });
        for entry in entries {
            let tag = entry.d_tag(endian);
            if !matches!(tag, elf::DT_NEEDED | elf::DT_SONAME) {
                continue;
            }
            let offset: u64 = entry.d_val(endian).into();
            let name = strings
                .and_then(|strings| strings.get(usize::try_from(offset).ok()?..))
                .and_then(|tail| tail.split_inclusive(|&byte| byte == 0).next())
                .and_then(|name| name.strip_suffix(&[0]));
            match name {
                Some(name) => self.elf_name(scope, bytes, tag, name),
                None => {
                    self.skip(scope, region, "invalid dynamic string reference");
                    return;
                }
            }
        }
        self.coverage(
            scope,
            region,
            None,
            CoverageState::Parsed,
            "DT_NEEDED and DT_SONAME from program headers",
        );
    }

    fn elf_name(&mut self, scope: &Scope, bytes: &[u8], tag: elf::DynamicTag, name: &[u8]) {
        let offset = offset_of(bytes, name);
        if tag == elf::DT_NEEDED {
            self.dependency(scope, "ELF DT_NEEDED", offset, name, None, ELF_SOURCE);
        } else {
            self.metadata(scope, "ELF DT_SONAME", offset, "ELF SONAME", label(name));
        }
    }

    fn mach<Mach: MachHeader>(&mut self, scope: &Scope, file: &MachOFile<'_, Mach>) {
        let endian = file.endian();
        let mut commands = match file.macho_load_commands() {
            Ok(commands) => commands,
            Err(error) => {
                self.skip(scope, "Mach-O load commands", error);
                return;
            }
        };
        let mut count = 0;
        for result in (&mut commands).take(MAX_TABLE_ENTRIES) {
            count += 1;
            let command = match result {
                Ok(command) => command,
                Err(error) => {
                    self.skip(scope, "Mach-O load commands", error);
                    return;
                }
            };
            let offset = Some(command.offset());
            let region = "Mach-O load commands";
            match command.variant() {
                Ok(LoadCommandVariant::Dylib(dylib) | LoadCommandVariant::IdDylib(dylib)) => {
                    let name = match command.string(endian, dylib.dylib.name) {
                        Ok(name) => name,
                        Err(error) => {
                            self.skip(scope, region, error);
                            continue;
                        }
                    };
                    let current = dylib.dylib.current_version.get(endian);
                    let compatibility = dylib.dylib.compatibility_version.get(endian);
                    let version =
                        format!("current version {current}, compatibility version {compatibility}");
                    let name_offset = offset_of(file.data(), name);
                    if command.cmd() == macho::LC_ID_DYLIB {
                        self.metadata(
                            scope,
                            "Mach-O LC_ID_DYLIB",
                            name_offset,
                            "dylib identity",
                            format!("{} ({version})", label(name)),
                        );
                    } else {
                        let kind = match command.cmd() {
                            macho::LC_LOAD_WEAK_DYLIB => "LC_LOAD_WEAK_DYLIB",
                            macho::LC_REEXPORT_DYLIB => "LC_REEXPORT_DYLIB",
                            macho::LC_LOAD_UPWARD_DYLIB => "LC_LOAD_UPWARD_DYLIB",
                            macho::LC_LAZY_LOAD_DYLIB => "LC_LAZY_LOAD_DYLIB",
                            _ => "LC_LOAD_DYLIB",
                        };
                        self.dependency(scope, kind, name_offset, name, Some(version), MACH_SOURCE);
                    }
                }
                Ok(LoadCommandVariant::BuildVersion(build, _)) => {
                    self.metadata(
                        scope,
                        region,
                        offset,
                        "LC_BUILD_VERSION",
                        format!(
                            "platform {}, minimum {}, SDK {}",
                            build.platform.get(endian),
                            build.minos.get(endian),
                            build.sdk.get(endian)
                        ),
                    );
                }
                Ok(LoadCommandVariant::VersionMin(build)) => {
                    let platform = match command.cmd() {
                        macho::LC_VERSION_MIN_MACOSX => "macOS",
                        macho::LC_VERSION_MIN_IPHONEOS => "iOS",
                        macho::LC_VERSION_MIN_TVOS => "tvOS",
                        _ => "watchOS",
                    };
                    self.metadata(
                        scope,
                        region,
                        offset,
                        "deployment target",
                        format!(
                            "{platform} {} (SDK {})",
                            build.version.get(endian),
                            build.sdk.get(endian)
                        ),
                    );
                }
                Ok(LoadCommandVariant::Uuid(uuid)) => {
                    self.metadata(scope, region, offset, "Mach-O UUID", hex(&uuid.uuid))
                }
                Ok(_) if command.cmd() == macho::LC_CODE_SIGNATURE => self.metadata(
                    scope,
                    region,
                    offset,
                    "code signature",
                    "LC_CODE_SIGNATURE present; signature and signer trust unverified".to_owned(),
                ),
                Err(error) => self.skip(scope, region, error),
                _ => (),
            }
        }
        if !matches!(commands.next(), Ok(None)) {
            self.skip(scope, "Mach-O load commands", "load command limit reached");
        } else {
            self.coverage(
                scope,
                "Mach-O load commands",
                None,
                CoverageState::Parsed,
                format!("{count} commands inspected"),
            );
        }
    }

    fn pe<Pe: ImageNtHeaders>(&mut self, scope: &Scope, file: &PeFile<'_, Pe>) {
        let region = "PE delay-load imports";
        match self.pe_delay(scope, file) {
            Ok(0) => self.coverage(
                scope,
                region,
                None,
                CoverageState::Absent,
                "no delay-load descriptors",
            ),
            Ok(count) => self.coverage(
                scope,
                region,
                None,
                CoverageState::Parsed,
                format!("{count} entries inspected"),
            ),
            Err(error) => self.skip(scope, region, error),
        }
    }

    fn pe_delay<Pe: ImageNtHeaders>(
        &mut self,
        scope: &Scope,
        file: &PeFile<'_, Pe>,
    ) -> Result<usize, String> {
        let region = "PE delay-load imports";
        let result = || -> object::Result<_> {
            file.delay_load_import_table()?
                .map(|table| Ok((table.clone(), table.descriptors()?)))
                .transpose()
        };
        let Some((table, mut descriptors)) = result().map_err(|error| error.to_string())? else {
            return Ok(0);
        };
        let mut count = 0;
        while let Some(descriptor) = descriptors.next().map_err(|error| error.to_string())? {
            count += 1;
            if count > MAX_TABLE_ENTRIES {
                return Err("table entry limit reached".into());
            }
            if descriptor.attributes.get(LE) != pe::IMAGE_DELAYLOAD_RVA_BASED {
                return Err(
                    "unsupported legacy or unknown delay-load descriptor attributes".into(),
                );
            }
            let library = table
                .name(descriptor.dll_name_rva.get(LE))
                .map_err(|error| error.to_string())?;
            self.dependency(scope, region, offset_of(file.data(), library), library, None,
                "https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#delay-load-import-tables");
            let mut thunks = table
                .thunks(descriptor.import_name_table_rva.get(LE))
                .map_err(|error| error.to_string())?;
            while let Some(thunk) = thunks.next::<Pe>().map_err(|error| error.to_string())? {
                count += 1;
                if count > MAX_TABLE_ENTRIES {
                    return Err("table entry limit reached".into());
                }
                if let Import::Name(_, name) = table
                    .import::<Pe>(thunk)
                    .map_err(|error| error.to_string())?
                {
                    self.symbol(
                        scope.location(region, offset_of(file.data(), name)),
                        scope,
                        false,
                        name,
                        Signal::Import,
                        Some(format!("from {}", label(library))),
                    );
                }
            }
        }
        Ok(count)
    }
}
