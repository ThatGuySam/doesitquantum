/// Export the exact native fixture bytes for the browser parity check.
pub fn save(path: &str, bytes: &[u8]) {
    let Some(root) = std::env::var_os("SCANNER_PARITY_FIXTURES") else {
        return;
    };
    let path = std::path::PathBuf::from(root).join(path);
    std::fs::create_dir_all(path.parent().unwrap()).unwrap();
    std::fs::write(path, bytes).unwrap();
}
