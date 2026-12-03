use std::collections::BTreeMap;
use std::io::{self, Cursor};

use plist::stream::{Event, Reader};

pub(super) const MAX_PLIST: usize = 1024 * 1024;
const MAX_EVENTS: usize = 4096;

const KEYS: [&str; 6] = [
    "CFBundleIdentifier",
    "CFBundleExecutable",
    "CFBundleShortVersionString",
    "CFBundleVersion",
    "LSMinimumSystemVersion",
    "MinimumOSVersion",
];

pub(super) fn parse(bytes: &[u8]) -> io::Result<BTreeMap<String, String>> {
    let mut reader = Reader::new(Cursor::new(bytes));
    let invalid = |message| io::Error::new(io::ErrorKind::InvalidData, message);
    if !matches!(
        reader.next().transpose().map_err(io::Error::other)?,
        Some(Event::StartDictionary(_))
    ) {
        return Err(invalid("expected a top-level property list dictionary"));
    }
    let mut values = BTreeMap::new();
    let mut depth = 1usize;
    let mut expect_key = true;
    let mut pending_key = None;
    let mut budget = MAX_PLIST * 4;
    for event in reader.take(MAX_EVENTS) {
        let event = event.map_err(io::Error::other)?;
        if depth == 0 {
            return Err(invalid("unexpected values after property list dictionary"));
        }
        let size = match &event {
            Event::String(text) => text.len(),
            Event::Data(data) => data.len(),
            _ => 0,
        };
        budget = budget
            .checked_sub(size)
            .ok_or_else(|| invalid("property list decoded byte limit reached"))?;
        if depth == 1 {
            match &event {
                Event::EndCollection if expect_key => (),
                Event::String(key) if expect_key => {
                    pending_key = KEYS.into_iter().find(|item| *item == key.as_ref());
                    expect_key = false;
                }
                Event::EndCollection => {
                    return Err(invalid("property list key is missing its value"));
                }
                _ if expect_key => return Err(invalid("invalid property list key")),
                _ => {
                    if let Some(key) = pending_key.take() {
                        let value = match &event {
                            Event::String(value) if value.len() <= 512 => value.to_string(),
                            _ => return Err(invalid("invalid or oversized bundle metadata value")),
                        };
                        if values.insert(key.to_string(), value).is_some() {
                            return Err(invalid("duplicate bundle metadata key"));
                        }
                    }
                    expect_key = true;
                }
            }
        }
        match event {
            Event::StartArray(_) | Event::StartDictionary(_) => depth += 1,
            Event::EndCollection => depth -= 1,
            _ => (),
        }
        if depth > 64 {
            return Err(invalid("property list nesting limit reached"));
        }
    }
    if depth != 0 {
        return Err(invalid("incomplete property list or event limit reached"));
    }
    Ok(values)
}
