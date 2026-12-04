#![deny(unsafe_code)]

use serde::{Deserialize, Serialize};

mod binary;
pub mod bundle;
mod der;
mod ntt;
mod report;
mod rules;

#[cfg(target_arch = "wasm32")]
#[allow(unsafe_code)]
mod wasm;

pub use report::{FileOutput, Report};

pub const NO_PQ_EVIDENCE: &str =
    "No post-quantum evidence found in the files inspected. Support is unknown.";

#[derive(Clone, Copy, Debug, Deserialize, Eq, PartialEq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Role {
    KeyExchange,
    Signature,
    Unspecified,
}

#[derive(Clone, Copy, Debug, Deserialize, Eq, PartialEq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Family {
    Classical,
    PostQuantum,
    Hybrid,
    Unspecified,
}

#[derive(Clone, Copy, Debug, Deserialize, Eq, PartialEq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Signal {
    Identifier,
    OidIdentifier,
    PublicKeyOid,
    CertificateSignatureOid,
    TlsGroupTable,
    NttFingerprint,
    Import,
    Export,
    InternalSymbol,
    Dependency,
    VersionString,
}

#[derive(Debug, Serialize)]
pub struct Location {
    pub component: String,
    pub architecture: Option<String>,
    pub region: String,
    /// Byte offset from the start of the submitted file, when available.
    pub offset: Option<u64>,
}

#[derive(Debug, Serialize)]
pub struct Finding {
    pub signal: Signal,
    pub role: Role,
    pub family: Family,
    pub algorithm: String,
    pub matched: String,
    pub location: Location,
    pub rule: String,
    pub source: String,
    pub wording: String,
    pub detail: Option<String>,
}

#[derive(Debug, Serialize)]
pub struct Coverage {
    pub component: String,
    pub architecture: Option<String>,
    pub region: String,
    pub offset: Option<u64>,
    pub length: Option<u64>,
    pub state: CoverageState,
    pub detail: String,
}

#[derive(Debug, Eq, PartialEq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum CoverageState {
    Parsed,
    Absent,
    Skipped,
}

#[derive(Debug, Serialize)]
pub struct Metadata {
    pub key: String,
    pub value: String,
    pub location: Location,
}

#[derive(Debug, Default, Serialize)]
pub struct FileReport {
    pub path: String,
    pub format: Option<&'static str>,
    pub findings: Vec<Finding>,
    pub metadata: Vec<Metadata>,
    pub coverage: Vec<Coverage>,
}

impl FileReport {
    pub fn conclusion(&self) -> Option<&'static str> {
        (!self
            .findings
            .iter()
            .any(|finding| matches!(finding.family, Family::PostQuantum | Family::Hybrid)))
        .then_some(NO_PQ_EVIDENCE)
    }
}

/// Parser and source-linked rules shared by the native file scanner.
pub struct Scanner(rules::Rules);

/// Maximum size of a single native input buffer.
pub const MAX_FILE_BYTES: usize = binary::MAX_FILE;

impl Scanner {
    pub fn new() -> Result<Self, String> {
        rules::Rules::load().map(Self)
    }

    pub fn rule_version(&self) -> u32 {
        self.0.version
    }

    /// Inspect one bounded byte buffer. The label is only used for reporting.
    pub fn inspect(&self, label: String, bytes: &[u8]) -> FileReport {
        self.inspect_reader(label, bytes.len() as u64, |offset, out| {
            let offset = offset as usize;
            out.copy_from_slice(&bytes[offset..offset + out.len()]);
            Ok(())
        })
    }
    /// Inspect a bounded input without retaining its file-backed section data.
    /// The reader must fill the supplied span or return an error.
    pub fn inspect_reader(
        &self,
        label: String,
        size: u64,
        read_at: impl Fn(u64, &mut [u8]) -> std::io::Result<()>,
    ) -> FileReport {
        binary::inspect(&self.0, label, size, &read_at)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn empty_coverage_keeps_support_unknown() {
        assert_eq!(FileReport::default().conclusion(), Some(NO_PQ_EVIDENCE));
    }
}
