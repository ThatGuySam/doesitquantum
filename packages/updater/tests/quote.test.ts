import { expect, test } from "bun:test"
import { HttpClient } from "../src/core/http"
import { checkSourceQuote, normalizeQuoteText } from "../src/core/quote"
import excerpts from "./fixtures/quote-excerpts.json"

const quotes = {
  openssh: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0",
  openssl: "Currently supported groups for TLSv1.3 are P-256, P-384, P-521, X25519, X448",
  ethereum: "Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.",
  libsodium: "`crypto_sign` uses Ed25519. It is a [classical signature scheme](https://libsodium.gitbook.io/doc/classical_cryptography.md), not a post-quantum signature scheme.",
  botan: "“by default for clients and servers”",
  aws: "For database communication – Opt in : Customers must upgrade to at least MySQL version 8.4.8, and update clients as appropriate.",
}

function client(reply: (url: URL, accept: string) => Response) {
  return new HttpClient({
    fetch: async (input, init) => reply(new URL(String(input)), new Headers(init?.headers).get("Accept")!),
    now: () => Date.parse("2026-12-10T03:00:00Z"),
    wait: async () => {},
  })
}

for (const [key, excerpt] of Object.entries(excerpts)) {
  test(`replays the recorded ${key} quote mismatch`, async () => {
    const quote = quotes[key as keyof typeof quotes].replace(/^“|”$/g, "")
    const result = await checkSourceQuote(client(() => new Response(excerpt.body,
      { headers: { "Content-Type": "text/html" } })), excerpt.url, quote)
    expect(result.kind).toBe("found")
    expect(result.evidence[0]?.quote_missing).toBeUndefined()
  })
}

test("normalizes named entities, unicode and Markdown, preserving in-word underscores", () => {
  expect(normalizeQuoteText("<style>hidden</style><script>hidden</script>\n> ## **Ｘ** &#x2013; (&ThinSpace;<b>‘crypto_sign’</b> ) | [A](https://example.com/foo_(bar)) !"))
    .toBe("x - ('crypto_sign') a!")
  expect(normalizeQuoteText("“by default for clients and servers”"))
    .toBe(normalizeQuoteText('"by default for clients and servers"'))
})

test("checks the official Markdown route before HTML and distinguishes inaccessible sources", async () => {
  const url = "https://developers.cloudflare.com/ssl/post-quantum-cryptography/"
  const requests: string[] = []
  const result = await checkSourceQuote(client((target, accept) => {
    requests.push(`${target.pathname} ${accept}`)
    return new Response("# The [cited text](https://example.com/)", { headers: { "Content-Type": "text/markdown" } })
  }), url, "The cited text")
  expect(result.kind).toBe("found")
  expect(requests).toEqual(["/ssl/post-quantum-cryptography/index.md text/markdown"])

  const missing = await checkSourceQuote(client((_target, accept) => accept === "text/markdown"
    ? new Response("Different text") : new Response("<p>Changed text</p>")), "https://example.com/docs", "cited text")
  expect(missing.kind).toBe("quote-missing")
  expect(missing.evidence).toHaveLength(2)
  expect(missing.evidence[0]?.quote_missing).toEqual({ quote: "cited text", html: true, markdown: true })
  const oneVariant = await checkSourceQuote(client(() => new Response("<p>Changed text</p>")),
    "https://example.com/docs", "cited text")
  expect(oneVariant.evidence.every(({ quote_missing }) => !quote_missing)).toBe(true)
  for (const status of [403, 404, 429, 503]) {
    const unavailable = await checkSourceQuote(client(() => new Response(null, { status })), url, "cited text")
    expect(unavailable.kind).toBe("source-unreachable")
  }
  const pdf = await checkSourceQuote(client(() => new Response("%PDF-1.7")), "https://example.com/docs", "cited text")
  expect(pdf.kind).toBe("could-not-check")
})
