use std::cell::{Cell, RefCell};
use std::collections::BTreeMap;
use std::ops::Range;

use object::{ReadCache, ReadCacheOps, ReadRef};

pub(super) const CHUNK_BYTES: usize = 256 * 1024;
const MAX_TABLE_BYTES: u64 = 2 * 1024 * 1024;
const MAX_CACHE_BYTES: u64 = 8 * 1024 * 1024;
const MAX_CACHE_RANGES: usize = 32_768;

pub(super) type ReadAt<'a> = dyn Fn(u64, &mut [u8]) -> std::io::Result<()> + 'a;

struct Stream<'a> {
    read_at: &'a ReadAt<'a>,
    position: u64,
    len: u64,
}

impl ReadCacheOps for Stream<'_> {
    fn len(&mut self) -> Result<u64, ()> {
        Ok(self.len)
    }

    fn seek(&mut self, pos: u64) -> Result<u64, ()> {
        self.position = pos;
        Ok(pos)
    }

    fn read(&mut self, buf: &mut [u8]) -> Result<usize, ()> {
        let size = buf
            .len()
            .min(self.len.saturating_sub(self.position) as usize);
        self.read_exact(&mut buf[..size])?;
        Ok(size)
    }

    fn read_exact(&mut self, buf: &mut [u8]) -> Result<(), ()> {
        for block in buf.chunks_mut(CHUNK_BYTES) {
            (self.read_at)(self.position, block).map_err(|_| ())?;
            self.position += block.len() as u64;
        }
        Ok(())
    }
}

pub(super) struct Input<'a> {
    read_at: &'a ReadAt<'a>,
    len: u64,
    cache: ReadCache<Stream<'a>>,
    // The parser borrows cached ranges. Keep their original offsets for reporting.
    locations: RefCell<BTreeMap<usize, (u64, usize)>>,
    cached_bytes: Cell<u64>,
    operations: Cell<usize>,
    limit_reached: Cell<bool>,
}

impl<'a> Input<'a> {
    pub(super) fn new(len: u64, read_at: &'a ReadAt<'a>) -> Self {
        Self {
            read_at,
            len,
            cache: ReadCache::new(Stream {
                read_at,
                position: 0,
                len,
            }),
            locations: RefCell::default(),
            cached_bytes: Cell::new(0),
            operations: Cell::new(0),
            limit_reached: Cell::new(false),
        }
    }

    pub(super) fn view(&self) -> View<'_, 'a> {
        View {
            input: self,
            start: 0,
            size: self.len,
        }
    }

    pub(super) fn limit_reached(&self) -> bool {
        self.limit_reached.get()
    }

    fn check_budget(&self, size: u64) -> Result<(), ()> {
        self.operations.set(self.operations.get() + 1);
        if size > MAX_TABLE_BYTES
            || self.cached_bytes.get() + size > MAX_CACHE_BYTES
            || self.operations.get() > MAX_CACHE_RANGES
        {
            self.limit_reached.set(true);
            return Err(());
        }
        Ok(())
    }

    fn remember(&self, bytes: &[u8], offset: u64) {
        if !bytes.is_empty()
            && self
                .locations
                .borrow_mut()
                .insert(bytes.as_ptr() as usize, (offset, bytes.len()))
                .is_none()
        {
            self.cached_bytes
                .set(self.cached_bytes.get() + bytes.len() as u64);
        }
    }
}

#[derive(Clone, Copy)]
pub(super) struct View<'data, 'reader> {
    input: &'data Input<'reader>,
    start: u64,
    pub(super) size: u64,
}

impl View<'_, '_> {
    pub(super) fn subrange(self, start: u64, size: u64) -> Option<Self> {
        self.contains(start, size).then(|| Self {
            input: self.input,
            start: self.start + start,
            size,
        })
    }

    pub(super) fn contains(self, start: u64, size: u64) -> bool {
        start <= self.size && size <= self.size - start
    }

    pub(super) fn read_into(self, offset: u64, buf: &mut [u8]) -> Result<(), ()> {
        if !self.contains(offset, buf.len() as u64) {
            return Err(());
        }
        let mut offset = self.start + offset;
        for block in buf.chunks_mut(CHUNK_BYTES) {
            (self.input.read_at)(offset, block).map_err(|_| ())?;
            offset += block.len() as u64;
        }
        Ok(())
    }

    pub(super) fn offset_of(self, bytes: &[u8]) -> Option<u64> {
        if bytes.is_empty() {
            return None;
        }
        let address = bytes.as_ptr() as usize;
        let locations = self.input.locations.borrow();
        let (&base, &(offset, size)) = locations.range(..=address).next_back()?;
        let delta = address - base;
        if delta.checked_add(bytes.len())? > size {
            return None;
        }
        (offset + delta as u64).checked_sub(self.start)
    }
}

impl<'a> ReadRef<'a> for View<'a, '_> {
    fn len(self) -> Result<u64, ()> {
        Ok(self.size)
    }

    fn read_bytes_at(self, offset: u64, size: u64) -> Result<&'a [u8], ()> {
        if !self.contains(offset, size) {
            return Err(());
        }
        self.input.check_budget(size)?;
        let offset = self.start + offset;
        let bytes = self.input.cache.read_bytes_at(offset, size)?;
        self.input.remember(bytes, offset);
        Ok(bytes)
    }

    fn read_bytes_at_until(self, range: Range<u64>, delimiter: u8) -> Result<&'a [u8], ()> {
        let size = range.end.checked_sub(range.start).ok_or(())?;
        if !self.contains(range.start, size) {
            return Err(());
        }
        self.input.check_budget(size.min(4096))?;
        let offset = self.start + range.start;
        let bytes = self
            .input
            .cache
            .read_bytes_at_until(offset..offset + size, delimiter)?;
        if bytes.len() as u64 >= size {
            return Err(());
        }
        self.input.remember(bytes, offset);
        Ok(bytes)
    }
}
