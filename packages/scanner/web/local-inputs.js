const MAX_PATHS = 4096;
const MAX_DEPTH = 32;
const encoder = new TextEncoder();

function compareNames(a, b) {
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return left.length - right.length;
}

function comparePaths(a, b) {
  const left = a.path.split("/");
  const right = b.path.split("/");
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    const order = compareNames(left[i], right[i]);
    if (order) return order;
  }
  return left.length - right.length;
}

function unavailable(path, region, detail) {
  return { path, skip: { region, detail } };
}

function pathLimit(path) {
  return unavailable(path, "remaining scan paths", "scan path limit reached");
}

export function listPicked(files) {
  const paths = new Map();
  const entries = [];
  pick: for (let index = 0; index < files.length; index++) {
    const file = files[index];
    const path = file.webkitRelativePath || file.name;
    if (index >= MAX_PATHS) {
      entries.push(pathLimit(path));
      break;
    }
    const parts = path.split("/");
    for (let depth = 0; depth < Math.min(parts.length - 1, MAX_DEPTH + 2); depth++) {
      const directory = parts.slice(0, depth + 1).join("/");
      if (paths.has(directory)) continue;
      if (paths.size + entries.length >= MAX_PATHS) {
        entries.push(pathLimit(directory));
        break pick;
      }
      paths.set(directory, { path: directory, directory: true });
    }
    if (paths.size + entries.length >= MAX_PATHS) {
      entries.push(pathLimit(path));
      break;
    }
    if (parts.length <= MAX_DEPTH + 1) entries.push({ path, file });
  }
  return [...paths.values(), ...entries].sort(comparePaths).map(entry =>
    entry.path.split("/").length > MAX_DEPTH + 1
      ? unavailable(entry.path, "input path", "directory depth limit reached")
      : entry);
}

export function droppedRoots(transfer) {
  const items = [...transfer.items].filter(item => item.kind === "file");
  if (!items.length) return [...transfer.files];
  // Entry objects must be obtained synchronously within the drop event.
  return items.map(item => item.webkitGetAsEntry?.() || item.getAsFile()).filter(Boolean);
}

export async function readDropped(roots, signal) {
  const entries = [];
  let seen = 0;

  async function visit(entry, path, depth) {
    signal.throwIfAborted();
    if (seen === MAX_PATHS) {
      entries.push(pathLimit(path));
      seen++;
      return;
    }
    if (seen > MAX_PATHS) return;
    seen++;
    if (depth > MAX_DEPTH) {
      entries.push(unavailable(path, "input path", "directory depth limit reached"));
      return;
    }
    try {
      if (entry.isDirectory) {
        const reader = entry.createReader();
        const children = [];
        // Chromium returns directory entries in batches.
        while (children.length <= MAX_PATHS - seen) {
          signal.throwIfAborted();
          const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
          if (!batch.length) break;
          children.push(...batch.slice(0, MAX_PATHS - seen + 1 - children.length));
        }
        entries.push({ path, directory: true, empty: children.length === 0 });
        children.sort((a, b) => compareNames(a.name, b.name));
        for (const child of children) {
          await visit(child, `${path}/${child.name}`, depth + 1);
          if (seen > MAX_PATHS) break;
        }
      } else {
        const file = entry.isFile
          ? await new Promise((resolve, reject) => entry.file(resolve, reject))
          : entry;
        entries.push({ path, file });
      }
    } catch (error) {
      signal.throwIfAborted();
      entries.push(unavailable(path, "input path", `Could not read selected entry (${error.name}).`));
    }
  }

  for (const root of roots) {
    await visit(root, root.name, 0);
    if (seen > MAX_PATHS) break;
  }
  return entries;
}
