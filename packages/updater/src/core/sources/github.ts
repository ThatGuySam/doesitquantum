import type { HttpClient } from "../http"
import type { SourceError } from "../types"
import { compareVersions } from "../version"
import { record, type Release } from "./release"

const NAME = /^[a-z0-9_][a-z0-9._-]*$/i

export function githubRepo(url: URL): string | null {
  const match = url.hostname === "github.com"
    ? /^\/([^/]+)\/([^/]+)\/releases(?:\.atom|\/(?:latest|tag\/[^/]+))?\/?$/.exec(url.pathname)
    : url.hostname === "api.github.com"
      ? /^\/repos\/([^/]+)\/([^/]+)\/releases(?:\/(?:latest|tags\/[^/]+|\d+))?\/?$/.exec(url.pathname)
      : null
  const [, owner, repo] = match ?? []
  return owner && repo && NAME.test(owner) && NAME.test(repo) ? `${owner}/${repo}` : null
}

const RELEASE_TAG = /^(?<prefix>[a-z][a-z0-9]*[-_])?v?(?<number>\d+(?:[._]\d+)+)(?<suffix>-stable)?$/i

function tagParts(tag: string) {
  return RELEASE_TAG.exec(tag)?.groups
}

export function githubVersionNumber(version: string): string {
  return tagParts(version)?.number?.replaceAll("_", ".") ?? version
}

function newestTag(tags: readonly string[], current: string | null): Release {
  const family = tagParts(current ?? "")
  const prefix = family?.prefix?.toLowerCase()
  const suffix = family?.suffix?.toLowerCase()
  const stable = tags.filter((tag) => {
    const parts = tagParts(tag)
    return parts && parts.prefix?.toLowerCase() === prefix && parts.suffix?.toLowerCase() === suffix
  })
  const version = stable.reduce<string | null>((best, tag) => best === null ||
    (compareVersions(githubVersionNumber(tag), githubVersionNumber(best)) ?? 0) > 0 ? tag : best, null)
  return version ? { version } : { version: null, skipped: "no stable release" }
}

function atomTags(body: string): string[] {
  const feed = body.replace(/^\s*<\?xml[^?]*\?>\s*/, "").trim()
  if (!/^<feed(?:\s[^>]+)?>[\s\S]*<\/feed>$/.test(feed)) throw new Error("Expected a GitHub Atom feed")
  const entries = [...feed.matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/g)]
  return entries.flatMap(([, content = ""]) => {
    const title = /<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/.exec(content)?.[1] ?? ""
    if (/\b(?:nightly|canary|alpha|beta|dev(?:eloper)? channel|preview|pre[- ]?release|release candidate|rc\d*)\b/i.test(title)) return []
    const tag = /<id>tag:github\.com,2008:Repository\/\d+\/([^<]+)<\/id>/.exec(content)?.[1]
    if (!tag) throw new Error("GitHub Atom entry is missing a release tag")
    return [decodeURIComponent(tag)]
  })
}

function apiTags(body: string): string[] {
  const releases: unknown = JSON.parse(body)
  if (!Array.isArray(releases)) throw new Error("Expected a GitHub releases response")
  return releases.map(record).flatMap(({ draft, prerelease, tag_name }) =>
    draft === false && prerelease === false && typeof tag_name === "string" ? [tag_name] : [])
}

export async function githubLatest(client: HttpClient, repo: string, current: string | null, token?: string) {
  const errors: SourceError[] = []
  const atom = await client.get(`https://github.com/${repo}/releases.atom`,
    (body) => newestTag(atomTags(body), current), "application/atom+xml")
  if (!token || ("value" in atom && !atom.value.skipped)) return { observation: atom, errors }
  if ("error" in atom) errors.push(atom.error)
  const observation = await client.get(`https://api.github.com/repos/${repo}/releases?per_page=30`,
    (body) => newestTag(apiTags(body), current), "application/vnd.github+json", { Authorization: `Bearer ${token}` })
  return { observation, errors }
}
