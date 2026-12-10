import type { PackageEcosystem } from "../map"
import { cratesDependencies, cratesLatest } from "./crates"
import { goDependencies, goLatest } from "./go"
import { npmDependencies, npmLatest } from "./npm"
import { pypiDependencies, pypiLatest } from "./pypi"
import type { DependencySource } from "./metadata"
import type { ReleaseSource } from "./release"
import { rubygemsDependencies, rubygemsLatest } from "./rubygems"

export const registryLatest = {
  crates: cratesLatest, go: goLatest, npm: npmLatest, pypi: pypiLatest, rubygems: rubygemsLatest,
} satisfies Record<PackageEcosystem, ReleaseSource>

export const registryDependencies = {
  crates: cratesDependencies, go: goDependencies, npm: npmDependencies, pypi: pypiDependencies, rubygems: rubygemsDependencies,
} satisfies Record<PackageEcosystem, DependencySource>
