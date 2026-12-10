export { compareVersions } from "../../../../packages/cli/src/version"

export function isStableVersion(version: string): boolean {
  return /^v?\d+(?:\.\d+)*(?:\+[a-z\d]+(?:[.-][a-z\d]+)*)?$/i.test(version)
}
