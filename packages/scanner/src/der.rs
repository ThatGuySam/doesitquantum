// Narrow DER structure reader for standalone SPKI and certificate algorithm fields.
// It does not verify signatures, validate keys, or establish certificate trust.
use crate::Signal;

#[derive(Clone, Copy)]
struct Element<'a> {
    tag: u8,
    encoded: &'a [u8],
    value: &'a [u8],
}

fn take<'a>(bytes: &mut &'a [u8]) -> Option<Element<'a>> {
    let tag = *bytes.first()?;
    let length = *bytes.get(1)?;
    let (header, size) = if length < 128 {
        (2, usize::from(length))
    } else {
        let count = usize::from(length & 127);
        let header = 2 + count;
        let digits = bytes.get(2..header)?;
        if count > size_of::<usize>() || *digits.first()? == 0 {
            return None;
        }
        let size = digits
            .iter()
            .fold(0usize, |n, digit| (n << 8) | usize::from(*digit));
        if size < 128 {
            return None;
        }
        (header, size)
    };
    let (encoded, tail) = bytes.split_at_checked(header.checked_add(size)?)?;
    *bytes = tail;
    Some(Element {
        tag,
        encoded,
        value: &encoded[header..],
    })
}

fn expect<'a>(bytes: &mut &'a [u8], tag: u8) -> Option<Element<'a>> {
    take(bytes).filter(|item| item.tag == tag)
}

fn algorithm(mut bytes: &[u8]) -> Option<&[u8]> {
    let oid = expect(&mut bytes, 6)?;
    if !bytes.is_empty() {
        take(&mut bytes)?;
    }
    bytes.is_empty().then_some(oid.encoded)
}

fn bit_string(bytes: &mut &[u8]) -> Option<()> {
    let bit_string = expect(bytes, 3)?.value;
    let (&unused, data) = bit_string.split_first()?;
    (!data.is_empty() && unused < 8 && data.last()? & ((1 << unused) - 1) == 0).then_some(())
}

fn spki(mut bytes: &[u8]) -> Option<&[u8]> {
    let oid = algorithm(expect(&mut bytes, 0x30)?.value)?;
    bit_string(&mut bytes)?;
    bytes.is_empty().then_some(oid)
}

fn certificate(mut bytes: &[u8]) -> Option<(&[u8], &[u8])> {
    let mut tbs = expect(&mut bytes, 0x30)?.value;
    let signature = expect(&mut bytes, 0x30)?.value;
    let signature_oid = algorithm(signature)?;
    bit_string(&mut bytes)?;
    if !bytes.is_empty() {
        return None;
    }
    if tbs.first() == Some(&0xa0) {
        let mut version = expect(&mut tbs, 0xa0)?.value;
        if !matches!(expect(&mut version, 2)?.value, [0..=2]) || !version.is_empty() {
            return None;
        }
    }
    if expect(&mut tbs, 2)?.value.is_empty() || expect(&mut tbs, 0x30)?.value != signature {
        return None;
    }
    expect(&mut tbs, 0x30)?; // issuer
    let mut validity = expect(&mut tbs, 0x30)?.value;
    for _ in 0..2 {
        if !matches!(take(&mut validity)?.tag, 0x17 | 0x18) {
            return None;
        }
    }
    if !validity.is_empty() {
        return None;
    }
    expect(&mut tbs, 0x30)?; // subject
    let public_key = spki(expect(&mut tbs, 0x30)?.value)?;
    while !tbs.is_empty() {
        if !matches!(take(&mut tbs)?.tag, 0x81 | 0x82 | 0xa3) {
            return None;
        }
    }
    Some((public_key, signature_oid))
}

pub(crate) type Fields<'a> = (&'static str, Vec<(Signal, &'a [u8])>);

pub(crate) fn fields(mut bytes: &[u8]) -> Option<Fields<'_>> {
    let sequence = expect(&mut bytes, 0x30)?;
    if !bytes.is_empty() {
        return None;
    }
    if let Some(oid) = spki(sequence.value) {
        return Some((
            "DER SubjectPublicKeyInfo",
            vec![(Signal::PublicKeyOid, oid)],
        ));
    }
    let (key, signature) = certificate(sequence.value)?;
    Some((
        "DER X.509 certificate",
        vec![
            (Signal::PublicKeyOid, key),
            (Signal::CertificateSignatureOid, signature),
        ],
    ))
}
