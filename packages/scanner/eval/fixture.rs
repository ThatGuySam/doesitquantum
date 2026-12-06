#[cfg(run_kem)]
fn main() {
    use std::ffi::{CString, c_char};

    unsafe extern "C" {
        fn fixture_roundtrip(algorithm: *const c_char) -> usize;
    }

    let argument = if cfg!(named_kem) {
        String::from("ML-KEM-768")
    } else {
        std::env::args().nth(1).expect("algorithm argument")
    };
    let algorithm = CString::new(argument).expect("algorithm contains no NUL");
    let length = unsafe { fixture_roundtrip(algorithm.as_ptr()) };
    assert!(length > 0, "key encapsulation round trip failed");
    println!("{length}");
}

#[cfg(not(run_kem))]
fn main() {
    if cfg!(marker_only) {
        println!("ML-KEM-768");
    }
}
