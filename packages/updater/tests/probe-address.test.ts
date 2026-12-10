import { expect, test } from "bun:test"
import { dohResolver, isPublicProbeAddress, parseObserveConfig, vetProbeTarget, workerTlsConnect } from "../src/core"

const refused: Record<string, string[]> = {
  unspecified: ["0.0.0.0", "0.1.2.3", "::", "0:0:0:0:0:0:0:0"],
  private: ["10.0.0.1", "10.255.255.255", "172.16.0.1", "172.31.255.255", "192.168.1.1", "fc00::1", "fd12:3456::1"],
  loopback: ["127.0.0.1", "127.255.255.254", "::1"],
  "link-local": ["169.254.169.254", "169.254.0.1", "fe80::1", "febf::1"],
  cgnat: ["100.64.0.1", "100.127.255.255"],
  documentation: ["192.0.2.1", "198.51.100.7", "203.0.113.9", "2001:db8::1", "2001:0db8:ffff::1", "3fff::1"],
  "special-purpose IPv4": ["192.0.0.8", "192.88.99.1", "198.18.0.1", "198.19.255.255"],
  multicast: ["224.0.0.1", "239.255.255.250", "ff02::1", "ff0e::fb"],
  reserved: ["240.0.0.1", "255.255.255.255"],
  "IPv4-mapped and compatible": ["::ffff:8.8.8.8", "::ffff:127.0.0.1", "::ffff:0808:0808", "::8.8.8.8", "64:ff9b::808:808"],
  "6to4": ["2002::1", "2002:c0a8:0101::1", "2002:0808:0808::"],
  teredo: ["2001::1", "2001:0:4136:e378:8000:63bf:3fff:fdd2", "2001:0000::"],
  "benchmarking and ORCHID": ["2001:2::1", "2001:10::1", "2001:20::1"],
  malformed: ["", "1.2.3", "1.2.3.4.5", "256.1.1.1", "01.2.3.4", "1.2.3.4 ", "example.com", "2001:4860::8888%eth0",
    "1::2::3", "2001:4860:4860:0:0:0:0:8888:1", "12345::1", "::ffff:1.2.3"],
}

test("refuses every non-public range before a connection", () => {
  for (const [range, addresses] of Object.entries(refused)) {
    for (const address of addresses) expect([range, address, isPublicProbeAddress(address)]).toEqual([range, address, false])
  }
})

test("accepts public unicast addresses", () => {
  for (const address of ["8.8.8.8", "1.1.1.1", "198.137.150.101", "100.63.255.255", "100.128.0.1", "172.15.0.1",
    "172.32.0.1", "192.169.0.1", "2001:4860:4860::8888", "2606:4700:4700::1111", "2a00:1450:4001:80b::200e", "2001:200::1"]) {
    expect([address, isPublicProbeAddress(address)]).toEqual([address, true])
  }
})

test("connects only to reviewed DNS hostnames on port 443", () => {
  const reviewed = new Set(["api.stripe.com"])
  expect(() => vetProbeTarget("api.stripe.com", 443, reviewed)).not.toThrow()
  expect(() => vetProbeTarget("evil.example.com", 443, reviewed)).toThrow("reviewed")
  for (const [host, port] of [["api.stripe.com", 8443], ["api.stripe.com", 80],
    ["8.8.8.8", 443], ["[2001:4860::8888]", 443], ["localhost", 443], ["API.STRIPE.COM", 443]] as const) {
    // Even a literal or malformed name placed on the reviewed list is refused.
    expect(() => vetProbeTarget(host, port, new Set([...reviewed, host]))).toThrow()
  }
})

function dnsFetch(answers: Record<number, string[]>, calls: string[] = []) {
  return async (input: string | URL | Request, init?: RequestInit) => {
    expect(init?.redirect).toBe("manual")
    const url = new URL(String(input))
    calls.push(url.search)
    const type = Number(url.searchParams.get("type"))
    return Response.json({ Status: 0, Answer: [{ type: 5, data: "cname.example.net." },
      ...(answers[type] ?? []).map((data) => ({ type, data }))] })
  }
}

test("resolves over HTTPS, refuses mixed or private answers, and reuses one address per run", async () => {
  const signal = new AbortController().signal
  const calls: string[] = []
  const resolve = dohResolver(dnsFetch({ 1: ["8.8.8.8", "8.8.4.4"], 28: ["2001:4860:4860::8888"] }, calls))
  expect(await resolve("api.stripe.com", signal)).toBe("8.8.8.8")
  expect(await resolve("api.stripe.com", signal)).toBe("8.8.8.8")
  expect(calls).toHaveLength(2)
  await expect(dohResolver(dnsFetch({ 1: ["8.8.8.8", "10.0.0.1"] }))("a.example.com", signal)).rejects.toThrow("non-public")
  await expect(dohResolver(dnsFetch({ 28: ["2002:0a00:0001::1"] }))("a.example.com", signal)).rejects.toThrow("non-public")
  await expect(dohResolver(dnsFetch({}))("a.example.com", signal)).rejects.toThrow("DNS resolution failed")
  await expect(dohResolver(async () => new Response("no", { status: 503 }))("a.example.com", signal)).rejects.toThrow("DNS resolution failed")
  await expect(dohResolver(async () => Response.json({ Status: 2 }))("a.example.com", signal)).rejects.toThrow("DNS resolution failed")
})

test("the Worker connector never dials an unvetted address", async () => {
  const dialed: string[] = []
  const connect = (address: { hostname: string }) => {
    dialed.push(address.hostname)
    throw new Error("unexpected dial")
  }
  const signal = new AbortController().signal
  const reviewed = new Set(["api.stripe.com"])
  for (const address of ["127.0.0.1", "169.254.169.254", "::ffff:10.0.0.1", "2001::1"]) {
    await expect(workerTlsConnect(connect, async () => address, reviewed)("api.stripe.com", 443, signal)).rejects.toThrow("public address")
  }
  await expect(workerTlsConnect(connect, async () => "8.8.8.8", reviewed)("other.example.com", 443, signal)).rejects.toThrow("reviewed")
  await expect(workerTlsConnect(connect, async () => "8.8.8.8", reviewed)("api.stripe.com", 22, signal)).rejects.toThrow("443")
  expect(dialed).toEqual([])
})

test("parses the reviewed target list strictly", async () => {
  const text = await Bun.file(new URL("../observe-targets.json", import.meta.url)).text()
  expect(parseObserveConfig(text).targets.length).toBeGreaterThan(0)
  const hostile = [
    "[]", "{}", `{"targets":[],"opt_out":[],"extra":1}`,
    `{"targets":[{"host":"10.0.0.1","provider":"x"}],"opt_out":[]}`,
    `{"targets":[{"host":"a.example.com","provider":"x","port":8443}],"opt_out":[]}`,
    `{"targets":[{"host":"a.example.com","provider":"X Y"}],"opt_out":[]}`,
    `{"targets":[{"host":"a.example.com","provider":"x","url":"https://x"}],"opt_out":[]}`,
    `{"targets":[{"host":"a.example.com","provider":"x"},{"host":"a.example.com","provider":"x"}],"opt_out":[]}`,
    `{"targets":[],"opt_out":["*.example.com"]}`,
    JSON.stringify({ targets: Array.from({ length: 501 }, (_, i) => ({ host: `h${i}.example.com`, provider: "x" })), opt_out: [] }),
  ]
  for (const value of hostile) expect(() => parseObserveConfig(value)).toThrow()
})

test("uses a redirect mode the Workers runtime accepts and refuses redirects", async () => {
  const signal = new AbortController().signal
  // workerd throws on redirect: "error"; this stand-in does the same.
  const workerd = async (_: string | URL | Request, init?: RequestInit) => {
    if (init?.redirect === "error") throw new TypeError("Invalid redirect value")
    return Response.json({ Status: 0, Answer: [{ type: 1, data: "8.8.8.8" }] })
  }
  expect(await dohResolver(workerd)("api.stripe.com", signal)).toBe("8.8.8.8")
  const redirecting = async () => new Response(null, { status: 302, headers: { Location: "https://10.0.0.1/" } })
  await expect(dohResolver(redirecting)("api.stripe.com", signal)).rejects.toThrow("DNS resolution failed")
})
