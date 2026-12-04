use serde::Serialize;

use crate::{CoverageState, FileReport, Scanner};

#[derive(Serialize)]
pub struct Report {
    pub schema_version: u32,
    pub scanner_version: &'static str,
    pub rules_version: u32,
    pub files: Vec<FileOutput>,
}

#[derive(Serialize)]
pub struct FileOutput {
    #[serde(flatten)]
    pub file: FileReport,
    pub conclusion: Option<&'static str>,
    pub partial: Vec<String>,
}

impl Report {
    pub fn new(scanner: &Scanner, files: Vec<FileReport>) -> Self {
        Self {
            schema_version: 1,
            scanner_version: env!("CARGO_PKG_VERSION"),
            rules_version: scanner.rule_version(),
            files: files.into_iter().map(FileOutput::from).collect(),
        }
    }
}

impl From<FileReport> for FileOutput {
    fn from(file: FileReport) -> Self {
        let conclusion = match file.format {
            Some("symlink" | "macOS app bundle") => None,
            _ => file.conclusion(),
        };
        let partial = file
            .coverage
            .iter()
            .filter(|row| row.state == CoverageState::Skipped)
            .map(|row| {
                format!(
                    "Scan incomplete. {} ({}) could not be inspected. Support is unknown.",
                    row.component, row.region
                )
            })
            .collect();
        Self {
            file,
            conclusion,
            partial,
        }
    }
}
