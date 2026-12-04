use std::collections::{HashMap, HashSet};

use aho_corasick::{AhoCorasick, AhoCorasickBuilder, AhoCorasickKind};
use serde::Deserialize;

use crate::ntt::{self, ByteOrder};
use crate::{Family, Role, Signal};

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub(crate) struct Rule {
    pub id: String,
    pub algorithm: String,
    pub role: Role,
    pub family: Family,
    pub source: String,
    #[serde(default)]
    names: Vec<String>,
    #[serde(default)]
    symbols: Vec<String>,
    pub oid: Option<String>,
    tls_group_table: Option<Vec<u16>>,
    version_prefix: Option<String>,
    ntt_fingerprint: Option<NttFingerprint>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct RuleFile {
    version: u32,
    rules: Vec<Rule>,
}

#[derive(Deserialize)]
#[serde(rename_all = "snake_case")]
enum NttFingerprint {
    MlKemRoots,
}

#[derive(Clone, Copy, Default)]
pub(crate) struct RegionContext {
    pub read_only_data: bool,
    pub go_tls_table: bool,
}

#[derive(Clone, Copy)]
enum Pattern {
    Name,
    OidText,
    OidDer,
    GroupTable,
    Ntt(ByteOrder),
    Version,
}

pub(crate) struct Rules {
    pub version: u32,
    rules: Vec<Rule>,
    patterns: Vec<(usize, Pattern)>,
    matcher: AhoCorasick,
    symbols: HashMap<Vec<u8>, usize>,
    oids: HashMap<Vec<u8>, usize>,
}

impl Rules {
    pub fn load() -> Result<Self, String> {
        let RuleFile { version, rules } = serde_json::from_str(include_str!("../rules.json"))
            .map_err(|error| error.to_string())?;
        let mut keys = HashSet::new();
        let mut patterns = Vec::new();
        let mut needles = Vec::new();
        let mut symbols = HashMap::new();
        let mut oids = HashMap::new();
        for (index, rule) in rules.iter().enumerate() {
            if rule.id.is_empty()
                || !keys.insert(&rule.id)
                || !rule.source.starts_with("https://")
                || rule.algorithm.is_empty()
            {
                return Err(format!("invalid scanner rule {}", rule.id));
            }
            let mut add = |pattern, bytes: Vec<u8>| {
                patterns.push((index, pattern));
                needles.push(bytes);
            };
            for name in &rule.names {
                if name.is_empty() || !name.is_ascii() {
                    return Err(format!("invalid identifier in {}", rule.id));
                }
                add(Pattern::Name, name.as_bytes().to_vec());
            }
            for symbol in &rule.symbols {
                if symbols.insert(symbol.as_bytes().to_vec(), index).is_some() {
                    return Err(format!("duplicate symbol {symbol}"));
                }
            }
            if let Some(oid) = &rule.oid {
                let der = der_oid(oid).ok_or_else(|| format!("invalid OID {oid}"))?;
                if oids.insert(der.clone(), index).is_some() {
                    return Err(format!("duplicate OID {oid}"));
                }
                add(Pattern::OidDer, der);
                add(Pattern::OidText, oid.as_bytes().to_vec());
            }
            if let Some(groups) = &rule.tls_group_table {
                if groups.len() < 5 {
                    return Err(format!("TLS group table too short in {}", rule.id));
                }
                add(
                    Pattern::GroupTable,
                    groups.iter().flat_map(|id| id.to_le_bytes()).collect(),
                );
                add(
                    Pattern::GroupTable,
                    groups.iter().flat_map(|id| id.to_be_bytes()).collect(),
                );
            }
            if let Some(NttFingerprint::MlKemRoots) = rule.ntt_fingerprint {
                for order in [ByteOrder::Little, ByteOrder::Big] {
                    add(Pattern::Ntt(order), order.ntt_roots().to_vec());
                }
            }
            if let Some(prefix) = &rule.version_prefix {
                add(Pattern::Version, prefix.as_bytes().to_vec());
            }
        }
        let matcher = AhoCorasickBuilder::new()
            .kind(Some(AhoCorasickKind::DFA))
            .build(needles)
            .map_err(|error| error.to_string())?;
        Ok(Self {
            version,
            rules,
            patterns,
            matcher,
            symbols,
            oids,
        })
    }

    pub fn symbol(&self, name: &[u8]) -> Option<&Rule> {
        self.symbols.get(name).map(|&index| &self.rules[index])
    }

    pub fn oid(&self, der: &[u8]) -> Option<&Rule> {
        self.oids.get(der).map(|&index| &self.rules[index])
    }

    pub fn overlap(&self, context: RegionContext) -> (usize, usize) {
        let left = self.matcher.max_pattern_len() + 1;
        if context.read_only_data {
            (left + ntt::OVERLAP_BYTES, ntt::OVERLAP_BYTES)
        } else {
            (left, 32)
        }
    }

    pub fn find<'a, 'data: 'a>(
        &'a self,
        bytes: &'data [u8],
        context: RegionContext,
        ends: std::ops::RangeInclusive<usize>,
    ) -> impl Iterator<Item = (usize, &'a Rule, Signal, String)> + 'a {
        self.matcher
            .find_overlapping_iter(bytes)
            .filter_map(move |hit| {
                if !ends.contains(&hit.end()) {
                    return None;
                }
                let (rule, pattern) = self.patterns[hit.pattern().as_usize()];
                let rule = &self.rules[rule];
                let start = hit.start();
                let end = hit.end();
                let prior = start.checked_sub(1).and_then(|index| bytes.get(index));
                let next = bytes.get(end);
                let bounded = ![prior, next].into_iter().flatten().any(identifier_byte);
                let (signal, matched) = match pattern {
                    Pattern::Name if bounded => (Signal::Identifier, ascii(&bytes[start..end])),
                    Pattern::OidText if bounded => {
                        (Signal::OidIdentifier, ascii(&bytes[start..end]))
                    }
                    Pattern::OidDer => (Signal::OidIdentifier, rule.oid.clone()?),
                    Pattern::GroupTable if context.go_tls_table => (
                        Signal::TlsGroupTable,
                        rule.tls_group_table
                            .as_ref()?
                            .iter()
                            .map(|id| format!("{id} (0x{id:04x})"))
                            .collect::<Vec<_>>()
                            .join(", "),
                    ),
                    Pattern::Ntt(order)
                        if context.read_only_data && order.has_companion(bytes, start, end) =>
                    {
                        (Signal::NttFingerprint, order.detail().to_owned())
                    }
                    Pattern::Version if !prior.is_some_and(identifier_byte) => {
                        (Signal::VersionString, version(bytes, start, end)?)
                    }
                    _ => return None,
                };
                Some((start, rule, signal, matched))
            })
    }
}

fn version(bytes: &[u8], start: usize, end: usize) -> Option<String> {
    let tail = bytes.get(end..)?;
    let len = tail
        .iter()
        .take(32)
        .take_while(|b| identifier_byte(b))
        .count();
    let value = tail.get(..len)?;
    (value.first()?.is_ascii_digit()
        && value
            .windows(2)
            .any(|pair| pair[0] == b'.' && pair[1].is_ascii_digit())
        && !tail.get(len).is_some_and(identifier_byte))
    .then(|| ascii(&bytes[start..end + len]))
}

fn identifier_byte(byte: &u8) -> bool {
    byte.is_ascii_alphanumeric() || b"_.-@+".contains(byte)
}

fn ascii(bytes: &[u8]) -> String {
    String::from_utf8_lossy(bytes).into_owned()
}

pub(crate) fn der_oid(text: &str) -> Option<Vec<u8>> {
    let arcs: Vec<u64> = text
        .split('.')
        .map(str::parse)
        .collect::<Result<_, _>>()
        .ok()?;
    let &[first, second, ref rest @ ..] = arcs.as_slice() else {
        return None;
    };
    if first > 2 || (first < 2 && second >= 40) {
        return None;
    }
    let first_pair = (first * 40).checked_add(second)?;
    let mut encoded = vec![6, 0];
    for mut arc in std::iter::once(first_pair).chain(rest.iter().copied()) {
        let mut digits = vec![(arc & 0x7f) as u8];
        arc >>= 7;
        while arc != 0 {
            digits.push((arc & 0x7f) as u8 | 0x80);
            arc >>= 7;
        }
        encoded.extend(digits.into_iter().rev());
    }
    encoded[1] = u8::try_from(encoded.len() - 2)
        .ok()
        .filter(|length| *length < 128)?;
    Some(encoded)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn exact_identifiers_and_context() {
        let rules = Rules::load().unwrap();
        let text = b"prefix-ML-KEM-768\0ML-KEM-768\0sntrup761x25519-sha512@openssh.com";
        let normal = RegionContext::default();
        let go = RegionContext {
            go_tls_table: true,
            ..normal
        };
        let found: Vec<_> = rules
            .find(text, normal, 1..=text.len())
            .map(|(_, _, _, matched)| matched)
            .collect();
        assert_eq!(found, ["ML-KEM-768", "sntrup761x25519-sha512@openssh.com"]);
        let table = [0xec, 0x11, 29, 0, 23, 0, 24, 0, 25, 0];
        assert_eq!(rules.find(&table[..2], go, 1..=2).count(), 0);
        assert_eq!(rules.find(&table, normal, 1..=table.len()).count(), 0);
        assert_eq!(
            rules.find(&table, go, 1..=table.len()).next().unwrap().2,
            Signal::TlsGroupTable
        );
    }
}
