import type { Evidence, SourceError } from "../types"

export interface StoreApp {
  rank: number
  id: string
  name: string
  vendor: string | null
  version: string | null
  /** Matched product metadata, even if it supplied no usable version. */
  versionLookup?: Evidence
  url: string
  homepage?: string
  sourcePosition?: number
  evidence: Evidence[]
}
export type StoreList = { rows: StoreApp[]; sources: Evidence[]; errors: SourceError[] }
