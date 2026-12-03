#![forbid(unsafe_code)]

use serde::Serialize;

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

use serde::Deserialize;

#[derive(Clone, Copy, Debug, Deserialize, Eq, PartialEq, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Signal {
    Identifier,
    OidIdentifier,
    PublicKeyOid,
    CertificateSignatureOid,
    TlsGroupTable,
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

#[derive(Debug, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum CoverageState {
    Parsed,
    Absent,
    Skipped,
}

#[derive(Debug, Default, Serialize)]
pub struct FileReport {
    pub path: String,
    pub format: Option<&'static str>,
    pub findings: Vec<Finding>,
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

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn empty_coverage_keeps_support_unknown() {
        assert_eq!(FileReport::default().conclusion(), Some(NO_PQ_EVIDENCE));
    }
}
