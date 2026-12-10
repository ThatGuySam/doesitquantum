import type { PackageEcosystem } from "../map"
import { cratesLatest } from "./crates"
import { goLatest } from "./go"
import { npmLatest } from "./npm"
import { pypiLatest } from "./pypi"
import type { ReleaseSource } from "./release"
import { rubygemsLatest } from "./rubygems"

export const registryLatest = {
  crates: cratesLatest, go: goLatest, npm: npmLatest, pypi: pypiLatest, rubygems: rubygemsLatest,
} satisfies Record<PackageEcosystem, ReleaseSource>
