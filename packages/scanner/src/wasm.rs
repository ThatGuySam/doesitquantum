//! Browser ABI. The worker owns the File and supplies byte ranges on demand.
use std::cell::RefCell;
use std::io;

use crate::{Coverage, CoverageState, FileOutput, FileReport, Report, Scanner};

const MAX_PATH_BYTES: usize = 4096;
const MAX_TOTAL_BYTES: u64 = 256 * 1024 * 1024;

#[link(wasm_import_module = "scanner_host")]
unsafe extern "C" {
    fn read_at(offset: u32, destination: *mut u8, length: usize) -> i32;
    fn read_path(destination: *mut u8, length: usize) -> i32;
    fn bundle_executable_exists(name: *const u8, length: usize) -> i32;
}

struct Session {
    scanner: Scanner,
    output: Vec<u8>,
    bytes: u64,
}

thread_local! {
    static SESSION: RefCell<Option<Session>> = const { RefCell::new(None) };
}

#[unsafe(no_mangle)]
extern "C" fn scanner_init() -> i32 {
    let Ok(scanner) = Scanner::new() else {
        return 0;
    };
    let Ok(output) = serde_json::to_vec(&Report::new(&scanner, Vec::new())) else {
        return 0;
    };
    SESSION.set(Some(Session {
        scanner,
        output,
        bytes: 0,
    }));
    1
}

#[unsafe(no_mangle)]
extern "C" fn scanner_file(size: u64, path_len: usize) -> i32 {
    let Some(path) = path_label(path_len) else {
        return 0;
    };
    with_session(|session| {
        let available = MAX_TOTAL_BYTES.saturating_sub(session.bytes);
        let bound = (crate::MAX_FILE_BYTES as u64).min(available);
        let file = if size > bound {
            let detail = if available == bound && available < crate::MAX_FILE_BYTES as u64 {
                "scan byte limit reached"
            } else {
                "file byte limit reached"
            };
            skipped(path, "file bytes", detail)
        } else {
            session.bytes += size;
            session.scanner.inspect_reader(path, size, file_read)
        };
        session.write(file)
    })
}

#[unsafe(no_mangle)]
extern "C" fn scanner_bundle(size: i64, path_len: usize) -> i32 {
    let Some(path) = path_label(path_len) else {
        return 0;
    };
    with_session(|session| {
        let available = MAX_TOTAL_BYTES.saturating_sub(session.bytes);
        let bytes = read_plist(size, available);
        if let Ok(bytes) = &bytes {
            session.bytes += bytes.len() as u64;
        }
        let file = crate::bundle::inspect(path, bytes, |name| {
            // The worker may read this UTF-8 span during the call to check its
            // inventory for a matching selected regular file.
            unsafe { bundle_executable_exists(name.as_ptr(), name.len()) == 1 }
        });
        session.write(file)
    })
}

fn read_plist(size: i64, available: u64) -> io::Result<Vec<u8>> {
    if size < 0 {
        return Err(io::Error::other("missing or inaccessible Info.plist"));
    }
    let size = size as u64;
    let max = crate::bundle::MAX_PLIST as u64;
    if size > max.min(available) {
        return Err(io::Error::other(if available < max {
            "scan byte limit reached"
        } else {
            "file byte limit reached"
        }));
    }
    let mut bytes = vec![0; size as usize];
    let mut offset = 0;
    for block in bytes.chunks_mut(256 * 1024) {
        file_read(offset, block)?;
        offset += block.len() as u64;
    }
    Ok(bytes)
}

fn file_read(offset: u64, buffer: &mut [u8]) -> io::Result<()> {
    let offset = u32::try_from(offset).map_err(io::Error::other)?;
    // The call is synchronous. The worker writes exactly this span in this
    // instance's memory and returns success only after filling it.
    let ok = unsafe { read_at(offset, buffer.as_mut_ptr(), buffer.len()) };
    if ok == 1 {
        Ok(())
    } else {
        Err(io::Error::other("local file read failed"))
    }
}

fn path_label(len: usize) -> Option<String> {
    if len == 0 || len > MAX_PATH_BYTES {
        return None;
    }
    let mut path = vec![0; len];
    // Like read_at, read_path may only write the supplied span.
    let ok = unsafe { read_path(path.as_mut_ptr(), path.len()) };
    (ok == 1).then(|| String::from_utf8(path).ok()).flatten()
}

fn with_session(f: impl FnOnce(&mut Session) -> i32) -> i32 {
    SESSION.with_borrow_mut(|state| state.as_mut().map_or(0, f))
}

impl Session {
    fn write(&mut self, file: FileReport) -> i32 {
        self.output.clear();
        i32::from(serde_json::to_writer(&mut self.output, &FileOutput::from(file)).is_ok())
    }
}

fn skipped(path: String, region: &str, detail: &str) -> FileReport {
    let coverage = vec![Coverage {
        component: path.clone(),
        architecture: None,
        region: region.to_owned(),
        offset: None,
        length: None,
        state: CoverageState::Skipped,
        detail: detail.to_owned(),
    }];
    FileReport {
        path,
        coverage,
        ..FileReport::default()
    }
}

#[unsafe(no_mangle)]
extern "C" fn scanner_output_ptr() -> *const u8 {
    SESSION.with_borrow(|state| {
        state
            .as_ref()
            .map_or(std::ptr::null(), |session| session.output.as_ptr())
    })
}

#[unsafe(no_mangle)]
extern "C" fn scanner_output_len() -> usize {
    SESSION.with_borrow(|state| state.as_ref().map_or(0, |session| session.output.len()))
}
