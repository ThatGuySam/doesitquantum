use object::read::elf::{Dyn, ElfFile, FileHeader, ProgramHeader};
use object::read::macho::{LoadCommandVariant, MachHeader, MachOFile};
use object::{File, ImportLibraryFlags, Object, ReadRef, elf, macho};

use super::{MAX_TABLE_ENTRIES, ObjectFile, Scan, Scope, View, hex, label};
use crate::CoverageState;

const ELF_SOURCE: &str = "https://gabi.xinuos.com/elf/08-dynamic.html";
const MACH_SOURCE: &str =
    "https://github.com/apple-oss-distributions/xnu/blob/main/EXTERNAL_HEADERS/mach-o/loader.h";
const PE_SOURCE: &str =
    "https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#import-directory-table";

impl Scan<'_> {
    pub(super) fn linkage(
        &mut self,
        scope: &Scope,
        bytes: View<'_, '_>,
        file: &ObjectFile<'_, '_>,
    ) {
        match file {
            File::Elf32(elf) => self.elf(scope, elf),
            File::Elf64(elf) => self.elf(scope, elf),
            File::MachO32(mach) => self.mach(scope, mach),
            File::MachO64(mach) => self.mach(scope, mach),
            File::Pe32(_) | File::Pe64(_) => self.pe(scope, bytes, file),
            _ => self.coverage(
                scope,
                "linked libraries",
                None,
                CoverageState::Absent,
                "no native loader declarations",
            ),
        }
    }

    fn pe(&mut self, scope: &Scope, bytes: View<'_, '_>, file: &ObjectFile<'_, '_>) {
        self.table(scope, "PE import and delay-load descriptors", file.import_libraries(), |scan, library| {
            let (region, source) = if matches!(library.flags(), ImportLibraryFlags::Pe { delay: true }) {
                ("PE delay-load descriptor", "https://learn.microsoft.com/en-us/windows/win32/debug/pe-format#delay-load-import-tables")
            } else {
                ("PE import descriptor", PE_SOURCE)
            };
            let name = library.name();
            scan.dependency(scope, region, bytes.offset_of(name), name, None, source);
        });
    }

    fn elf<'data, Elf: FileHeader>(
        &mut self,
        scope: &Scope,
        file: &ElfFile<'data, Elf, View<'data, '_>>,
    ) {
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

    fn elf_segments<'data, Elf: FileHeader>(
        &mut self,
        scope: &Scope,
        file: &ElfFile<'data, Elf, View<'data, '_>>,
    ) {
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
                    .find_map(|header| {
                        let delta = addr.checked_sub(header.p_vaddr(endian).into())?;
                        let (offset, span) = header.file_range(endian);
                        if size > span.checked_sub(delta)? {
                            return None;
                        }
                        bytes.read_bytes_at(offset.checked_add(delta)?, size).ok()
                    })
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

    fn elf_name(&mut self, scope: &Scope, bytes: View<'_, '_>, tag: elf::DynamicTag, name: &[u8]) {
        let offset = bytes.offset_of(name);
        if tag == elf::DT_NEEDED {
            self.dependency(scope, "ELF DT_NEEDED", offset, name, None, ELF_SOURCE);
        } else {
            self.metadata(scope, "ELF DT_SONAME", offset, "ELF SONAME", label(name));
        }
    }

    fn mach<'data, Mach: MachHeader>(
        &mut self,
        scope: &Scope,
        file: &MachOFile<'data, Mach, View<'data, '_>>,
    ) {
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
                    let name_offset = file.data().offset_of(name);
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
}
