/** Pulls the leading dotted number out of a version or range: "^4.17.0" -> [4, 17, 0]. */
function versionParts(text: string): number[] | null {
  const match = /(\d+(?:\.\d+)*)/.exec(text)
  if (match === null || match[1] === undefined) return null
  return match[1].split(".").map((part) => Number.parseInt(part, 10))
}

/** Negative when a < b, zero when equal, positive when a > b. Null when either is unreadable. */
export function compareVersions(a: string, b: string): number | null {
  const left = versionParts(a)
  const right = versionParts(b)
  if (left === null || right === null) return null
  const length = Math.max(left.length, right.length)
  for (let index = 0; index < length; index += 1) {
    const difference = (left[index] ?? 0) - (right[index] ?? 0)
    if (difference !== 0) return difference
  }
  return 0
}
