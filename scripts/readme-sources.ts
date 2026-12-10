import type { Capability, Entry } from "./schema"

type Source = Pick<Capability["sources"][number], "url" | "title" | "published">

// Published evidence also cites dependencies and independent reviewers. Keep
// explicit publisher domains where the hostname alone identifies the publisher.
const publisherDomains = new Map(Object.entries({
  "1password": ["1password.com"],
  abelian: ["pqabelian.io"],
  "aere network": ["aere.network"],
  "age project": ["age-encryption.org"],
  akamai: ["akamai.com"],
  algorand: ["algorand.co"],
  almalinux: ["almalinux.org"],
  "alpine linux": ["alpinelinux.org"],
  "amazon web services": ["aws.amazon.com"],
  "apache software foundation": ["apache.org"],
  apple: ["apple.com"],
  aptos: ["aptos.dev"],
  "arch linux": ["archlinux.org"],
  "bitcoin core": ["bitcoincore.org"],
  "bitcoin.com": ["bitcoin.com"],
  "bitget wallet": ["web3.bitget.com"],
  bitwarden: ["bitwarden.com"],
  "blockchain.com": ["blockchain.com"],
  "bnb smart chain": ["bnbchain.org"],
  botan: ["botan.randombit.net"],
  bun: ["bun.com"],
  canonical: ["ubuntu.com"],
  cellframe: ["cellframe.net"],
  cloudflare: ["cloudflare.com"],
  coinbase: ["coinbase.com"],
  consensys: ["metamask.io", "metamask.com"],
  "curl project": ["curl.se"],
  debian: ["debian.org"],
  digitalocean: ["digitalocean.com"],
  "dovecot project": ["dovecot.org"],
  encode: ["python-httpx.org"],
  ente: ["ente.com"],
  "envoy project": ["envoyproxy.io"],
  "erlang/otp": ["erlang.org"],
  ethereum: ["ethereum.org"],
  expressvpn: ["expressvpn.com"],
  fastly: ["fastly.com"],
  "fedora project": ["fedoraproject.org"],
  "fly.io": ["fly.io"],
  "git project": ["git-scm.com"],
  github: ["github.blog", "docs.github.com", "token.actions.githubusercontent.com"],
  "gnupg project": ["gnupg.org"],
  "go project": ["go.dev", "go.googlesource.com"],
  google: ["chromium.org", "google.com", "blog.google", "googleblog.com"],
  "google / aosp": ["source.android.com", "android.googlesource.com"],
  "google cloud": ["cloud.google.com", "publicpolicy.google"],
  "haproxy technologies": ["haproxy.com"],
  ietf: ["ietf.org", "rfc-editor.org", "iana.org"],
  "internet security research group": ["letsencrypt.org"],
  ivpn: ["ivpn.net"],
  jedisct1: ["libsodium.org"],
  jpadilla: ["pyjwt.readthedocs.io"],
  ledger: ["ledger.com"],
  libsodium: ["libsodium.org"],
  "libsodium project": ["libsodium.org"],
  libssh: ["libssh.org"],
  "lighttpd project": ["lighttpd.net"],
  "liquid network": ["blockstream.com"],
  meta: ["whatsapp.com"],
  microsoft: ["microsoft.com"],
  "microsoft azure": ["microsoft.com", "azure.com"],
  mochimo: ["mochimo.org"],
  mozilla: ["mozilla.org"],
  mullvad: ["mullvad.net"],
  "near protocol": ["near.org"],
  "nervos ckb": ["nervos.org"],
  netlify: ["netlify.com"],
  nginx: ["nginx.org"],
  "node.js": ["nodejs.org"],
  omarchy: ["omarchy.org"],
  openbsd: ["openbsd.org", "openssh.org"],
  openjdk: ["openjdk.org"],
  "openssl project": ["openssl.org", "openssl-library.org"],
  openvpn: ["openvpn.net"],
  phantom: ["phantom.com"],
  "php project": ["php.net"],
  "postfix project": ["postfix.org"],
  purplei2p: ["i2pd.website"],
  pyca: ["cryptography.io", "pynacl.readthedocs.io", "pyopenssl.org"],
  "python software foundation": ["python.org"],
  "quantum resistant ledger (qrl)": ["theqrl.org"],
  quantus: ["quantus.com"],
  "red hat": ["redhat.com", "redhat.io"],
  "rocky linux": ["rockylinux.org"],
  rosenpass: ["rosenpass.eu"],
  secria: ["secria.me"],
  signal: ["signal.org"],
  "simplex chat": ["simplex.chat"],
  solana: ["solana.com"],
  "ssh communications security": ["ssh.com"],
  stellar: ["stellar.org"],
  stripe: ["stripe.com"],
  "strongswan project": ["strongswan.org"],
  sui: ["sui.io"],
  surfshark: ["surfshark.com"],
  tailscale: ["tailscale.com"],
  tangem: ["tangem.com"],
  termius: ["termius.com"],
  "the invisible internet project": ["i2p.net"],
  tidecoin: ["tidecoin.org"],
  trezor: ["trezor.io"],
  tron: ["tron.network"],
  tuta: ["tuta.com"],
  vercel: ["vercel.com"],
  w3c: ["w3.org"],
  winscp: ["winscp.net"],
  wireguard: ["wireguard.com", "lists.zx2c4.com"],
  wolfssl: ["wolfssl.com"],
  "xrp ledger": ["xrpl.org"],
  yubico: ["yubico.com"],
}))

const publisherOwners = new Map(Object.entries({
  "amazon web services": ["aws", "awsdocs"],
  anza: ["anza-xyz"],
  "apache software foundation": ["apache"],
  apple: ["apple-oss-distributions"],
  aptos: ["aptos-foundation", "aptos-labs"],
  "bitcoin core": ["bitcoin", "bitcoin-core"],
  "brave software": ["brave"],
  bun: ["oven-sh"],
  "caddy project": ["caddyserver"],
  "curl project": ["curl"],
  "does it quantum": ["thatguysam"],
  "dovecot project": ["dovecot"],
  "dropbear project": ["mkj"],
  "envoy project": ["envoyproxy"],
  "erlang/otp": ["erlang"],
  github: ["github", "npm"],
  "gnutls project": ["gnutls"],
  "go project": ["golang"],
  "google / aosp": ["aosp-mirror"],
  "google cloud": ["google", "googleapis", "googlecloudplatform"],
  ledger: ["ledgerhq"],
  "legion of the bouncy castle": ["bcgit"],
  libsecp256k1: ["bitcoin-core"],
  "libsodium project": ["jedisct1"],
  "microsoft azure": ["azure", "microsoft"],
  minima: ["minima-global"],
  mozilla: ["mozilla", "mozilla-firefox"],
  "near protocol": ["near"],
  "node.js": ["nodejs"],
  openbsd: ["openssh", "openbsd"],
  "open quantum safe": ["open-quantum-safe"],
  "openssl project": ["openssl"],
  "php project": ["php"],
  "python software foundation": ["python"],
  "ruby project": ["ruby"],
  sui: ["mystenlabs"],
  "trust wallet": ["trustwallet"],
}))

function isPublisherUrl(url: URL, publisher: string, hosts: ReadonlySet<string>): boolean {
  const { hostname, pathname } = url
  const owners = publisherOwners.get(publisher) ?? [publisher]
  const segments = pathname.toLowerCase().split("/")
  const ownsRepository = (owner: string) =>
    owners.includes(owner) || hosts.has(`${hostname}/${owner}`)
  // Shared services identify their publisher by repository owner or site name.
  if (["github.com", "raw.githubusercontent.com", "gitlab.com"].includes(hostname)) {
    const [, owner, repo] = segments
    return Boolean(owner && repo && ownsRepository(owner))
  }
  if (hostname === "api.github.com") {
    const [, resource, owner, repo] = segments
    return Boolean(resource === "repos" && owner && repo && ownsRepository(owner))
  }
  if (hostname.endsWith(".github.io")) {
    return hosts.has(hostname) || owners.some((owner) => hostname === `${owner}.github.io`)
  }
  if (hostname === "api.launchpad.net") {
    return publisher === "canonical" && segments[2] === "ubuntu"
  }
  return hosts.has(hostname) || (publisherDomains.get(publisher) ?? []).some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  )
}

function publicationDate({ published }: Source): string {
  return published && /^\d{4}(?:-\d{2}){0,2}$/.test(published) ? published : ""
}

function newestFirst(a: Source, b: Source): number {
  return publicationDate(b).localeCompare(publicationDate(a))
}

function shortTitle(title: string): string {
  const heading = title.trim().replace(/\s+/g, " ").split(/ (?:\||·) /)[0] || "Official source"
  if (heading.length <= 64) return heading
  const end = heading.lastIndexOf(" ", 63)
  return `${heading.slice(0, end >= 42 ? end : 63).trimEnd()}…`
}

function sourceUrl(value: string) {
  try {
    return new URL(value)
  } catch {
    return undefined
  }
}

export function officialSources(entry: Entry, parent?: Entry) {
  const publisher = (entry.vendor ?? parent?.vendor ?? parent?.name ?? entry.name).trim().toLowerCase()
  const hosts = new Set(entry.statement_hosts?.map((host) => host.toLowerCase()))
  if (entry.kind === "algorithm") {
    for (const host of ["csrc.nist.gov", "nvlpubs.nist.gov", "www.rfc-editor.org", "datatracker.ietf.org"]) {
      hosts.add(host)
    }
  }
  const statementHosts = new Set(hosts)
  for (const href of [entry.docs_url, entry.console_url]) {
    const url = href && sourceUrl(href)
    if (url) statementHosts.add(url.hostname)
  }
  const fallback = [...entry.key_exchange.sources, ...entry.signatures.sources]
  const links = new Map<string, Source>()
  for (const { sources, allowed } of [
    { sources: entry.statements ?? [], allowed: statementHosts },
    { sources: fallback, allowed: hosts },
  ]) {
    for (const source of sources.toSorted(newestFirst)) {
      const url = sourceUrl(source.url)
      if (!url || url.protocol !== "https:" || url.username || url.password || /^observed\b/i.test(source.title)) {
        continue
      }
      if (!isPublisherUrl(url, publisher, allowed)) continue

      const href = url.href
      url.hash = ""
      if (links.has(url.href)) continue
      links.set(url.href, { ...source, url: href, title: shortTitle(source.title) })
      if (links.size === 2) return [...links.values()].toSorted(newestFirst)
    }
  }
  return [...links.values()]
}
