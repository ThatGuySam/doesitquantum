//! ML-KEM constant fingerprints derived from FIPS 203, Algorithms 9 and 10
//! and Appendix A. The encoding is an implementation layout, not a wire value.

const DEGREE: usize = 128;
const MODULUS: u32 = 3329;
const ROOT: u32 = 17;
const TABLE_BYTES: usize = DEGREE * 2;
const NEARBY_BYTES: usize = 2048;
pub(crate) const OVERLAP_BYTES: usize = NEARBY_BYTES + TABLE_BYTES;

#[derive(Clone, Copy)]
pub(crate) enum ByteOrder {
    Little,
    Big,
}

impl ByteOrder {
    pub(crate) fn ntt_roots(self) -> &'static [u8] {
        const LITTLE: [u8; TABLE_BYTES] = table(ByteOrder::Little, false);
        const BIG: [u8; TABLE_BYTES] = table(ByteOrder::Big, false);
        match self {
            Self::Little => &LITTLE,
            Self::Big => &BIG,
        }
    }

    pub(crate) fn has_companion(self, bytes: &[u8], start: usize, end: usize) -> bool {
        const LITTLE: [u8; TABLE_BYTES] = table(ByteOrder::Little, true);
        const BIG: [u8; TABLE_BYTES] = table(ByteOrder::Big, true);
        let companion = match self {
            Self::Little => &LITTLE,
            Self::Big => &BIG,
        };
        let before = &bytes[start.saturating_sub(NEARBY_BYTES)..start];
        let after = &bytes[end..bytes.len().min(end + NEARBY_BYTES)];
        before
            .windows(TABLE_BYTES)
            .chain(after.windows(TABLE_BYTES))
            .any(|window| window == companion)
    }

    pub(crate) fn detail(self) -> &'static str {
        match self {
            Self::Little => {
                "Two full 128-entry tables in read-only data, unsigned 16-bit little-endian residues."
            }
            Self::Big => {
                "Two full 128-entry tables in read-only data, unsigned 16-bit big-endian residues."
            }
        }
    }
}

const fn table(order: ByteOrder, companion: bool) -> [u8; TABLE_BYTES] {
    let mut bytes = [0; TABLE_BYTES];
    let mut i = 0;
    while i < DEGREE as u32 {
        let reversed = i.reverse_bits() >> (u32::BITS - 7);
        let exponent = if companion {
            2 * reversed + 1
        } else {
            reversed
        };
        let residue = power(ROOT, exponent) as u16;
        let encoded = match order {
            ByteOrder::Little => residue.to_le_bytes(),
            ByteOrder::Big => residue.to_be_bytes(),
        };
        bytes[i as usize * 2] = encoded[0];
        bytes[i as usize * 2 + 1] = encoded[1];
        i += 1;
    }
    bytes
}

const fn power(mut base: u32, mut exponent: u32) -> u32 {
    let mut value = 1;
    while exponent != 0 {
        if exponent & 1 != 0 {
            value = value * base % MODULUS;
        }
        base = base * base % MODULUS;
        exponent >>= 1;
    }
    value
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn derives_published_residues_and_requires_both_tables() {
        let order = ByteOrder::Little;
        let roots = order.ntt_roots();
        let companion = table(order, true);
        assert_eq!(roots[..8], [1, 0, 193, 6, 20, 10, 217, 12]);
        assert_eq!(companion[..4], [17, 0, 240, 12]);
        assert!(!order.has_companion(roots, 0, roots.len()));
        let mut pair = roots.to_vec();
        pair.extend_from_slice(&companion);
        assert!(order.has_companion(&pair, 0, roots.len()));
        assert!(!ByteOrder::Big.has_companion(&pair, 0, roots.len()));
        pair[300] ^= 1;
        assert!(!order.has_companion(&pair, 0, roots.len()));
    }
}
