import type { Capability, Entry, Status } from "./types"

type Basis = "vendor" | "observed" | "both" | "others" | "unverified" | "none" | "inferred-from-dependency"

const cloudPublishers: Record<string, string[]> = {
  "Amazon Web Services": ["amazon.com", "aws.amazon.com"],
  Cloudflare: ["cloudflare.com", "cloudflare.net"],
  "Google Cloud": ["google.com", "googleapis.com", "cloud.google.com"],
  "Microsoft Azure": ["microsoft.com", "azure.com", "azure.github.io", "windows.net", "visualstudio.com"],
  Akamai: ["akamai.com"],
  DigitalOcean: ["digitalocean.com"],
  Fastly: ["fastly.com"],
  "Fly.io": ["fly.io"],
  GitHub: ["github.com", "github.blog", "githubusercontent.com", "npmjs.org"],
  "Internet Security Research Group": ["letsencrypt.org"],
  Netlify: ["netlify.com"],
  Stripe: ["stripe.com"],
  Vercel: ["vercel.com"],
}

function isProviderSource(source: URL, roots: string[], vendor: string): boolean {
  // Repository hosts are shared. Their owner path, not the host alone, identifies the maintainer.
  if (source.hostname === "github.com" || source.hostname === "raw.githubusercontent.com") {
    const owner = source.pathname.split("/")[1]?.toLowerCase()
    const allowed = {
      "Amazon Web Services": ["aws", "awsdocs"],
      "Google Cloud": ["google", "googleapis", "googlecloudplatform"],
      "Microsoft Azure": ["azure", "microsoft"],
      GitHub: ["github", "npm"],
    }[vendor] ?? [vendor.toLowerCase()]
    return owner !== undefined && allowed.includes(owner)
  }
  return roots.some((root) => source.hostname === root || source.hostname.endsWith(`.${root}`))
}

export function assessCapability(
  entry: Entry,
  capability: Capability,
  vendor = entry.vendor ?? entry.name,
): { status: Status; basis: Basis; evidence: string } {
  if (capability.status === "not-pq" && capability.inference) {
    return { status: capability.status, basis: capability.inference.basis,
      evidence: `Inferred from ${capability.inference.supplier}` }
  }
  const observed = capability.sources.filter(({ title }) => /^observed\b/i.test(title))
  const written = capability.sources.filter((source) => !observed.includes(source))
  const roots = entry.ecosystem === "cloud" ? cloudPublishers[vendor] : undefined
  const vendorReported = roots
    ? written.some(({ url }) => isProviderSource(new URL(url), roots, vendor))
    : entry.confidence === "primary" && written.length > 0
  const observedDate = observed.map(({ accessed }) => accessed).toSorted().at(-1)
  const observation = `Observed ${observedDate ?? entry.last_verified}`

  let basis: Basis = "none"
  let evidence = "No evidence for this capability"
  if (capability.sources.length > 0 && entry.confidence === "unverified") {
    basis = "unverified"
    evidence = "Unverified source"
  } else if (vendorReported && observedDate) {
    basis = "both"
    evidence = `Reported by ${vendor} and observed ${observedDate}`
  } else if (vendorReported) {
    basis = "vendor"
    evidence = `Reported by ${vendor}`
  } else if (observedDate) {
    basis = "observed"
    evidence = observation
  } else if (written.length > 0) {
    basis = "others"
    evidence = "Reported by others"
  }

  let { status } = capability
  if (status === "unknown") {
    if (basis === "unverified" || observedDate) status = "needs-info"
    else {
      basis = "none"
      evidence = "No evidence for this capability"
    }
  } else if (status !== "not-applicable") {
    if (basis === "none") status = "unknown"
    else if (basis === "others" || basis === "unverified") status = "needs-info"
  }
  return { status, basis, evidence }
}
