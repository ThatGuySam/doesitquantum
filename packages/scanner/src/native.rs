use std::ffi::{OsStr, OsString};
use std::io::{self, BufWriter, Read, Write};
use std::path::{Component, Path, PathBuf};
use std::process::ExitCode;

use cap_fs_ext::{DirExt, FollowSymlinks, OpenOptionsFollowExt};
use cap_std::ambient_authority;
use cap_std::fs::{Dir, OpenOptions};
use diq_scanner::{
    Coverage, CoverageState, FileReport, Location, MAX_FILE_BYTES, Metadata, Scanner,
};
use serde::Serialize;

mod bundle;

const MAX_TREE_DEPTH: usize = 32;
const MAX_ENTRIES: usize = 4096;
const MAX_TOTAL_BYTES: usize = 256 * 1024 * 1024;
const MAX_REPORT_RECORDS: usize = 16_384;
const USAGE: &str = "Usage: diq-scanner [--json] [--follow-symlinks] [--] PATH ...";

#[derive(Default)]
struct Options {
    json: bool,
    follow_symlinks: bool,
    paths: Vec<PathBuf>,
}

pub(super) fn run() -> ExitCode {
    match execute() {
        Ok(()) => ExitCode::SUCCESS,
        Err(error) if error.kind() == io::ErrorKind::BrokenPipe => ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("diq-scanner: {}\n{USAGE}", safe_text(&error.to_string()));
            ExitCode::from(2)
        }
    }
}

fn execute() -> io::Result<()> {
    let Some(options) = options(std::env::args_os().skip(1))? else {
        return Ok(());
    };
    let scanner = Scanner::new().map_err(io::Error::other)?;
    let mut inventory = Inventory::new(&scanner, options.follow_symlinks);
    for path in options.paths {
        if inventory.limit(&path) {
            break;
        }
        inventory.root(&path, &path, 0);
    }
    let report = inventory.finish();
    let mut output = BufWriter::new(io::stdout().lock());
    if options.json {
        serde_json::to_writer_pretty(&mut output, &report)?;
        writeln!(output)?;
    } else {
        report.write_text(&mut output)?;
    }
    output.flush()
}

fn options(args: impl Iterator<Item = OsString>) -> io::Result<Option<Options>> {
    let mut options = Options::default();
    let mut positional = false;
    for arg in args {
        match arg.to_str().filter(|_| !positional) {
            Some("--") => positional = true,
            Some("--json") => options.json = true,
            Some("--follow-symlinks") => options.follow_symlinks = true,
            Some("--help" | "-h") => {
                println!("{USAGE}");
                return Ok(None);
            }
            Some("--version" | "-V") => {
                println!("diq-scanner {}", env!("CARGO_PKG_VERSION"));
                return Ok(None);
            }
            Some(flag) if flag.starts_with('-') => {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidInput,
                    format!("unrecognized option {flag}"),
                ));
            }
            _ => options.paths.push(arg.into()),
        }
    }
    if options.paths.is_empty() {
        return Err(io::Error::new(
            io::ErrorKind::InvalidInput,
            "supply at least one file or directory",
        ));
    }
    Ok(Some(options))
}

struct Inventory<'a> {
    scanner: &'a Scanner,
    follow_symlinks: bool,
    entries: usize,
    bytes: usize,
    records: usize,
    limit_reported: bool,
    reports: Vec<FileReport>,
}

impl<'a> Inventory<'a> {
    fn new(scanner: &'a Scanner, follow_symlinks: bool) -> Self {
        Self {
            scanner,
            follow_symlinks,
            entries: 0,
            bytes: 0,
            records: 0,
            limit_reported: false,
            reports: Vec::new(),
        }
    }

    fn limit(&mut self, path: &Path) -> bool {
        let reason = if self.entries >= MAX_ENTRIES {
            "scan path limit reached"
        } else if self.records >= MAX_REPORT_RECORDS {
            "scan report limit reached"
        } else {
            return false;
        };
        if !self.limit_reported {
            self.skip(path, "remaining scan paths", reason);
            self.limit_reported = true;
        }
        true
    }

    fn root(&mut self, actual: &Path, display: &Path, depth: usize) {
        if depth > MAX_TREE_DEPTH {
            self.skip(
                display,
                "input path",
                "directory and symlink depth limit reached",
            );
            return;
        }
        if let Some(name) = actual.file_name() {
            let parent = actual
                .parent()
                .filter(|path| !path.as_os_str().is_empty())
                .unwrap_or(Path::new("."));
            match Dir::open_ambient_dir(parent, ambient_authority()) {
                Ok(dir) => self.visit(&dir, name, actual, display, depth),
                Err(error) => self.skip(display, "input path", error),
            }
        } else {
            match Dir::open_ambient_dir(actual, ambient_authority()) {
                Ok(dir) => self.directory(&dir, actual, display, depth),
                Err(error) => self.skip(display, "input path", error),
            }
        }
    }

    fn visit(&mut self, dir: &Dir, name: &OsStr, actual: &Path, display: &Path, depth: usize) {
        if self.limit(display) {
            return;
        }
        self.entries += 1;
        if depth > MAX_TREE_DEPTH {
            self.skip(
                display,
                "input path",
                "directory and symlink depth limit reached",
            );
            return;
        }
        let metadata = match dir.symlink_metadata(name) {
            Ok(metadata) => metadata,
            Err(error) => {
                self.skip(display, "input path", error);
                return;
            }
        };
        let kind = metadata.file_type();
        if kind.is_symlink() {
            if self.follow_symlinks {
                match actual.canonicalize() {
                    Ok(target) => {
                        let mut report = new_report(display, Some("symlink"));
                        report.metadata.push(metadata_row(
                            display,
                            "symlink",
                            "resolved path",
                            path_label(&target),
                        ));
                        coverage(
                            &mut report,
                            "symlink",
                            CoverageState::Parsed,
                            "symlink followed by request",
                        );
                        self.push(report);
                        self.root(&target, display, depth + 1);
                    }
                    Err(error) => self.skip(display, "symlink", error),
                }
            } else {
                self.skip(
                    display,
                    "symlink",
                    "symlink skipped (use --follow-symlinks to allow target access)",
                );
            }
        } else if kind.is_dir() {
            match dir.open_dir_nofollow(name) {
                Ok(child) => self.directory(&child, actual, display, depth),
                Err(error) => self.skip(display, "directory", error),
            }
        } else if kind.is_file() {
            match self.read(dir, Path::new(name), MAX_FILE_BYTES) {
                Ok(bytes) => self.push(self.scanner.inspect(path_label(display), &bytes)),
                Err(error) => self.skip(display, "file bytes", error),
            }
        } else {
            self.skip(
                display,
                "input path",
                "only regular files and directories can be inspected",
            );
        }
    }

    fn directory(&mut self, dir: &Dir, actual: &Path, display: &Path, depth: usize) {
        if display
            .extension()
            .is_some_and(|ext| ext.eq_ignore_ascii_case("app"))
        {
            self.bundle(dir, display);
        }
        let mut names = Vec::new();
        let max = MAX_ENTRIES.saturating_sub(self.entries);
        let entries = match dir.entries() {
            Ok(entries) => entries,
            Err(error) => {
                self.skip(display, "directory entries", error);
                return;
            }
        };
        let mut exhausted = false;
        for (index, entry) in entries.enumerate() {
            if index >= max {
                exhausted = true;
                break;
            }
            match entry {
                Ok(entry) => names.push(entry.file_name()),
                Err(error) => self.skip(display, "directory entry", error),
            }
        }
        if names.is_empty() && !exhausted {
            let mut report = new_report(display, Some("directory"));
            coverage(
                &mut report,
                "directory entries",
                CoverageState::Absent,
                "no accessible entries",
            );
            self.push(report);
        }
        names.sort_unstable();
        for name in names {
            let child = display.join(&name);
            if self.limit(&child) {
                break;
            }
            self.visit(dir, &name, &actual.join(&name), &child, depth + 1);
        }
        if exhausted && !self.limit_reported {
            self.skip(
                display,
                "remaining directory entries",
                "scan path limit reached",
            );
            self.limit_reported = true;
        }
    }

    fn bundle(&mut self, dir: &Dir, display: &Path) {
        let plist_path = "Contents/Info.plist";
        let mut report = new_report(display, Some("macOS app bundle"));
        let result = dir.open_dir_nofollow("Contents").and_then(|contents| {
            let bytes = self.read(&contents, Path::new("Info.plist"), bundle::MAX_PLIST)?;
            bundle::parse(&bytes)
        });
        match result {
            Ok(fields) => {
                coverage(
                    &mut report,
                    plist_path,
                    CoverageState::Parsed,
                    "bundle identity and executable declarations",
                );
                for (key, value) in &fields {
                    report
                        .metadata
                        .push(metadata_row(display, plist_path, key, value.clone()));
                }
                let executable = fields
                    .get("CFBundleExecutable")
                    .filter(|name| single_filename(name));
                if let Some(name) = executable {
                    let path = Path::new("Contents/MacOS").join(name);
                    report.metadata.push(metadata_row(
                        display,
                        plist_path,
                        "declared main executable",
                        path_label(&path),
                    ));
                    let declared_file = dir
                        .open_dir_nofollow("Contents")
                        .and_then(|contents| contents.open_dir_nofollow("MacOS"))
                        .and_then(|macos| macos.symlink_metadata(name));
                    if !declared_file.is_ok_and(|entry| {
                        entry.is_file() || (entry.is_symlink() && self.follow_symlinks)
                    }) {
                        coverage(
                            &mut report,
                            "declared main executable",
                            CoverageState::Skipped,
                            "missing or outside the regular-file traversal policy",
                        );
                    }
                } else {
                    coverage(
                        &mut report,
                        "declared main executable",
                        CoverageState::Skipped,
                        "missing or invalid CFBundleExecutable",
                    );
                }
            }
            Err(error) => coverage(
                &mut report,
                plist_path,
                CoverageState::Skipped,
                error.to_string(),
            ),
        }
        self.push(report);
    }

    fn read(&mut self, dir: &Dir, path: &Path, limit: usize) -> io::Result<Vec<u8>> {
        let available = MAX_TOTAL_BYTES.saturating_sub(self.bytes);
        let bound = limit.min(available);
        let limit_error = || {
            io::Error::other(if available < limit {
                "scan byte limit reached"
            } else {
                "file byte limit reached"
            })
        };
        let mut options = OpenOptions::new();
        options.read(true).follow(FollowSymlinks::No);
        #[cfg(unix)]
        {
            use cap_std::fs::OpenOptionsExt;
            use rustix::fs::OFlags;
            options.custom_flags((OFlags::NONBLOCK | OFlags::NOCTTY).bits() as i32);
        }
        if !dir.symlink_metadata(path)?.is_file() {
            return Err(io::Error::other("input is not a regular file"));
        }
        let file = dir.open_with(path, &options)?;
        let metadata = file.metadata()?;
        if !metadata.is_file() {
            return Err(io::Error::other("input changed or is not a regular file"));
        }
        if metadata.len() > bound as u64 {
            return Err(limit_error());
        }
        let mut bytes = Vec::with_capacity(metadata.len() as usize);
        let result = file.take(bound as u64 + 1).read_to_end(&mut bytes);
        self.bytes += bytes.len();
        result?;
        if bytes.len() > bound {
            return Err(limit_error());
        }
        Ok(bytes)
    }

    fn skip(&mut self, path: &Path, region: &str, reason: impl ToString) {
        let mut report = new_report(path, None);
        coverage(
            &mut report,
            region,
            CoverageState::Skipped,
            reason.to_string(),
        );
        self.push(report);
    }

    fn push(&mut self, report: FileReport) {
        self.records += 1 + report.findings.len() + report.coverage.len() + report.metadata.len();
        self.reports.push(report);
    }

    fn finish(self) -> Report {
        Report {
            schema_version: 1,
            scanner_version: env!("CARGO_PKG_VERSION"),
            rules_version: self.scanner.rule_version(),
            files: self.reports.into_iter().map(|file| {
                let conclusion = if file.format == Some("symlink") || file.format == Some("macOS app bundle") {
                    None
                } else {
                    file.conclusion()
                };
                let partial = file.coverage.iter().filter(|row| row.state == CoverageState::Skipped)
                    .map(|row| format!("Scan incomplete. {} ({}) could not be inspected. Support is unknown.", row.component, row.region)).collect();
                FileOutput { file, conclusion, partial }
            }).collect(),
        }
    }
}

fn new_report(path: &Path, format: Option<&'static str>) -> FileReport {
    FileReport {
        path: path_label(path),
        format,
        ..FileReport::default()
    }
}

fn coverage(
    report: &mut FileReport,
    region: &str,
    state: CoverageState,
    detail: impl Into<String>,
) {
    report.coverage.push(Coverage {
        component: report.path.clone(),
        architecture: None,
        region: region.to_owned(),
        offset: None,
        length: None,
        state,
        detail: detail.into(),
    });
}

fn metadata_row(path: &Path, region: &str, key: &str, value: String) -> Metadata {
    Metadata {
        key: key.to_owned(),
        value,
        location: Location {
            component: path_label(path),
            architecture: None,
            region: region.to_owned(),
            offset: None,
        },
    }
}

fn single_filename(name: &str) -> bool {
    !name.contains(['/', '\\', '\0', ':'])
        && matches!(
            Path::new(name).components().collect::<Vec<_>>().as_slice(),
            [Component::Normal(_)]
        )
}

fn path_label(path: &Path) -> String {
    path.to_string_lossy().into_owned()
}

fn safe_text(text: &str) -> String {
    let mut result = String::new();
    for character in text.chars() {
        if character.is_control()
            || matches!(character, '\u{061c}' | '\u{200e}'..='\u{200f}' | '\u{2028}'..='\u{202e}' | '\u{2066}'..='\u{2069}')
        {
            result.extend(character.escape_default());
        } else {
            result.push(character);
        }
    }
    result
}

#[derive(Serialize)]
struct Report {
    schema_version: u32,
    scanner_version: &'static str,
    rules_version: u32,
    files: Vec<FileOutput>,
}

#[derive(Serialize)]
struct FileOutput {
    #[serde(flatten)]
    file: FileReport,
    conclusion: Option<&'static str>,
    partial: Vec<String>,
}

impl Report {
    fn write_text(&self, out: &mut impl Write) -> io::Result<()> {
        writeln!(
            out,
            "Does It Quantum file scanner {} (rules v{})",
            self.scanner_version, self.rules_version
        )?;
        for entry in &self.files {
            let file = &entry.file;
            writeln!(
                out,
                "\n{} [{}]",
                safe_text(&file.path),
                file.format.unwrap_or("unidentified")
            )?;
            for item in &file.metadata {
                writeln!(
                    out,
                    "  {} = {} ({})",
                    safe_text(&item.key),
                    safe_text(&item.value),
                    location(&item.location)
                )?;
            }
            for item in &file.findings {
                writeln!(
                    out,
                    "  {:?} / {:?} / {:?} — {}",
                    item.role,
                    item.family,
                    item.signal,
                    safe_text(&item.wording)
                )?;
                writeln!(
                    out,
                    "    {} · {} · {}",
                    location(&item.location),
                    item.rule,
                    item.source
                )?;
                if let Some(detail) = &item.detail {
                    writeln!(out, "    {}", safe_text(detail))?;
                }
            }
            writeln!(out, "  Coverage")?;
            for row in &file.coverage {
                let span = row
                    .offset
                    .map(|offset| format!(" at 0x{offset:x}"))
                    .unwrap_or_default();
                let length = row
                    .length
                    .map(|length| format!(", {length} bytes"))
                    .unwrap_or_default();
                writeln!(
                    out,
                    "    {:?} {} / {}{}{}{}",
                    row.state,
                    safe_text(&row.component),
                    safe_text(&row.region),
                    span,
                    length,
                    safe_text(&format!(" — {}", row.detail))
                )?;
            }
            for note in &entry.partial {
                writeln!(out, "  {}", safe_text(note))?;
            }
            if let Some(conclusion) = entry.conclusion {
                writeln!(out, "  {conclusion}")?;
            }
        }
        Ok(())
    }
}

fn location(location: &Location) -> String {
    let arch = location
        .architecture
        .as_ref()
        .map(|arch| format!(" {arch}"))
        .unwrap_or_default();
    let offset = location
        .offset
        .map(|offset| format!(" at 0x{offset:x}"))
        .unwrap_or_default();
    safe_text(&format!(
        "{}{arch} / {}{offset}",
        location.component, location.region
    ))
}
