import { expect, test } from "bun:test"
import { readObservations, type TlsObservation } from "../src/core/observations"
import { cadenceDue, evaluateTlsHistory } from "../src/core/tls-state"

const fixtures = new URL("./fixtures/tls/", import.meta.url)
const positive = readObservations(await Bun.file(new URL("storage.googleapis.com.jsonl", fixtures)).text())
const negative = readObservations(await Bun.file(new URL("api.stripe.com.jsonl", fixtures)).text())
const day = (number: number) => `2026-12-${String(number).padStart(2, "0")}`

// Replay the recorded profiles at synthetic dates and locations for schedule tests.
function run(number: number, rows = positive, vantage = "cf-worker:ORD"): TlsObservation[] {
  return rows.map((row) => ({
    ...row, host: positive[0]!.host, sni: positive[0]!.sni, vantage,
    observed_at: day(number) + row.observed_at.slice(10),
  }))
}
function days(numbers: number[], rows = positive, vantage?: string) {
  return numbers.flatMap((number) => run(number, rows, vantage))
}
const week = [1, 2, 3, 5, 7, 8, 10]

test("requires seven Worker UTC dates in ten days, even with tiki corroboration", () => {
  const history = [...days(week), ...run(8, positive, "tiki")]
  expect(evaluateTlsHistory(history, day(9))?.preference).toBe("unconfirmed")
  const state = evaluateTlsHistory(history, day(10))
  expect(state).toMatchObject({ cadence: "weekly", preference: "hybrid-confirmed", confirmed_since: day(1),
    vantages: ["cf-worker:ORD", "tiki"] })
  expect(cadenceDue(state, day(16))).toBe(false)
  expect(cadenceDue(state, day(17))).toBe(true)
  expect(evaluateTlsHistory(days([1, 2, 3, 4, 5, 6, 11]), day(11))?.preference).toBe("unconfirmed")
  expect(evaluateTlsHistory(days(week, positive, "tiki"), day(10))?.preference).toBe("unconfirmed")
})

test("ignores a transient connection failure and treats a wire failure as inconclusive", () => {
  const history = days(week)
  const failed = (stage: "connect" | "hello"): TlsObservation[] => run(9).map((row) => ({
    ...row, outcome: "timeout", tls_version: null, failure_stage: stage,
  }))
  expect(evaluateTlsHistory([...history, ...failed("connect")], day(10))?.cadence).toBe("weekly")
  expect(evaluateTlsHistory([...history, ...failed("hello")], day(10))?.cadence).toBe("daily")
})

test("flags the first classical UTC day and restores daily cadence on the second despite flapping", () => {
  const history = [...days(week), ...run(17, negative), ...run(24)]
  expect(evaluateTlsHistory(history, day(24))).toMatchObject({
    preference: "hybrid-confirmed", cadence: "weekly", classical_since: day(17),
  })
  const mixedDay = [...run(31), ...run(31, negative, "tiki")]
  expect(evaluateTlsHistory([...history, ...mixedDay], day(31))).toMatchObject({
    preference: "needs-info", cadence: "daily", confirmed_since: null, cadence_restored: day(31),
  })
  expect(evaluateTlsHistory([...history, ...run(17, negative, "tiki")], day(24))?.cadence).toBe("weekly")
})

test("requires a same-address classical control and hybrid-only refusal for the bounded negative", () => {
  const history = days(week, negative)
  expect(evaluateTlsHistory(history, day(10))).toMatchObject({ preference: "classical-observed", cadence: "daily" })
  expect(evaluateTlsHistory([...history, ...run(9)], day(10))?.preference).toBe("unconfirmed")
  expect(evaluateTlsHistory(days(week, negative.map((row) =>
    row.probe === "pq-only" ? { ...row, ip: null } : row)), day(10))?.preference).toBe("unconfirmed")
})

test("routes explicit Worker-only connection blocks locally and keeps ambiguous DNS failures inconclusive", () => {
  const records: TlsObservation[] = run(10).map((row) => ({
    ...row, ip: null, outcome: "refused", tls_version: null, failure_stage: "connect", failure_code: "worker-blocked",
  }))
  expect(evaluateTlsHistory(records, day(10))?.runner).toBe("local-runner")
  expect(evaluateTlsHistory(records.map((row) => ({ ...row, failure_stage: "resolve", failure_code: "dns-failed" })),
    day(10))?.runner).toBe("worker")
  const refused = [8, 9, 10].flatMap((number) => records.map((row) => ({
    ...row, failure_code: undefined, observed_at: day(number) + row.observed_at.slice(10),
  })))
  expect(evaluateTlsHistory(refused, day(10))?.runner).toBe("worker")
  expect(evaluateTlsHistory([...refused, ...run(10, positive, "tiki")], day(10))?.runner).toBe("local-runner")
})
