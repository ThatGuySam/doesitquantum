#!/usr/bin/env python3
"""Build and run source-owned workloads, then score static scanner signals."""

import argparse
from collections import Counter
from hashlib import file_digest
import json
import os
from pathlib import Path
import shlex
import subprocess
import tempfile


HERE = Path(__file__).resolve().parent
PQ_FAMILIES = {"post_quantum", "hybrid"}
FIXED_PROFILE_FLAGS = {"debug": ("-O0", "-g"), "release-stripped": ("-O2", "-g0", "-s")}


def command(*argv, cwd=None, env=None):
    return subprocess.run(argv, cwd=cwd, env=env, text=True, capture_output=True, check=True, timeout=90).stdout.strip()


def digest(path):
    with open(path, "rb") as stream:
        return file_digest(stream, "sha256").hexdigest()


def version(executable):
    return command(executable, "--version").splitlines()[0]


def literal_context(path):
    data = path.read_bytes()
    marker = b"ML-KEM-768"
    matches = []
    start = 0
    while len(matches) < 8 and (offset := data.find(marker, start)) != -1:
        start = offset + len(marker)
        matches.append({"offset": offset, "before": data[max(0, offset - 1):offset].hex(),
                        "after": data[start:start + 1].hex()})
    return matches


def copied_tables(work):
    # FIPS 203 algorithms 9 and 10. This fixture copies arithmetic constants
    # into a table without including or calling a crypto implementation.
    reversed_bits = [int(f"{index:07b}"[::-1], 2) for index in range(128)]
    residues = [pow(17, exponent, 3329) for exponent in reversed_bits]
    residues += [pow(17, 2 * exponent + 1, 3329) for exponent in reversed_bits]
    (work / "tables.h").write_text(
        "static const unsigned short tables[256] = {" + ", ".join(map(str, residues)) + "};\n"
    )
    return str(residues[1])


def evaluate(scanner, work, args):
    reports = {}
    cases = []
    commands = []
    runtime_env = {key: value for key, value in os.environ.items()
                   if not key.startswith(("LD_", "OPENSSL_", "NODE_"))}
    runtime_env["OPENSSL_CONF"] = "/dev/null"
    kflags = shlex.split(command("pkg-config", "--cflags", "openssl"))
    klibs = shlex.split(command("pkg-config", "--libs", "libcrypto"))

    def build(*argv, env=None):
        commands.append([str(arg).replace(str(work), "$WORK").replace(str(HERE), "$EVAL") for arg in argv])
        command(*argv, cwd=work, env=env)

    def scan(path):
        file_hash = digest(path)
        if file_hash not in reports:
            target = path.name if path.parent == work else path
            result = json.loads(command(scanner, "--json", "--", target, cwd=work))
            file, = result["files"]
            pq_findings = [hit for hit in file["findings"] if hit["family"] in PQ_FAMILIES]
            signals = Counter(hit["signal"] for hit in pq_findings)
            reports[file_hash] = {
                "bytes": path.stat().st_size,
                "rules_version": result["rules_version"],
                "format": file["format"],
                "size_limited": any(row["state"] == "skipped" and "byte limit" in row["detail"]
                                    for row in file["coverage"]),
                "coverage": file["coverage"],
                "pq_signals": dict(sorted(signals.items())),
                "pq_findings": pq_findings,
                "conclusion": file["conclusion"],
            }
        return file_hash

    def exercise(toolchain, profile, fixture, path, argv, operation, expected):
        output = command(*argv, cwd=work, env=runtime_env)
        if output != expected:
            raise ValueError(f"{toolchain}/{profile}/{fixture}: got {output!r}, expected {expected!r}")
        case = {
            "toolchain": toolchain,
            "profile": profile,
            "fixture": fixture,
            "artifact_sha256": scan(path),
            "runtime_operation": operation,
            "verified_output": output,
        }
        if fixture == "named":
            case["ml_kem_literal_context"] = literal_context(path)
        cases.append(case)

    c_variants = (
        ("empty", (), ""),
        ("marker-only", ("-DMARKER_ONLY",), "ML-KEM-768"),
        ("symbol-only", ("-DSYMBOL_ONLY", "-Wl,--export-dynamic"), ""),
        ("copied-tables", ("-DTABLES_ONLY",), copied_tables(work)),
        ("configured", ("-DRUN_KEM",), None),
        ("named", ("-DRUN_KEM", "-DNAMED_KEM"), "1088"),
    )
    algorithms = (("X25519", "x25519-dhkem", "32"), ("ML-KEM-768", "ml-kem-768", "1088"))

    for profile, flags in FIXED_PROFILE_FLAGS.items():
        bridge = work / f"kem-{profile}.o"
        build(args.cc, "-std=c17", "-Wall", "-Wextra", "-Werror", *flags[:2], *kflags,
              "-c", HERE / "kem.c", "-o", bridge)
        for fixture, defines, expected in c_variants:
            path = work / f"c-{profile}-{fixture}"
            link = (bridge, *klibs) if "-DRUN_KEM" in defines else ()
            build(args.cc, "-std=c17", "-Wall", "-Wextra", "-Werror", *flags, "-I", work,
                  *defines, HERE / "fixture.c", *link, "-o", path)
            if fixture == "configured":
                for argument, operation, length in algorithms:
                    exercise("c", profile, fixture, path, (path, argument), operation, length)
            else:
                operation = "ml-kem-768" if fixture == "named" else "none"
                exercise("c", profile, fixture, path, (path,), operation, expected)

        if args.rustc:
            rust_flags = ("-C", "debuginfo=2") if profile == "debug" else ("-O", "-C", "strip=symbols", "-C", "lto=thin")
            for fixture, cfg, expected in (
                ("empty", (), ""),
                ("marker-only", ("--cfg", "marker_only"), "ML-KEM-768"),
                ("configured", ("--cfg", "run_kem"), None),
                ("named", ("--cfg", "run_kem", "--cfg", "named_kem"), "1088"),
            ):
                path = work / f"rust-{profile}-{fixture}"
                link = ("-C", f"link-arg={bridge}", "-l", "dylib=crypto") if "run_kem" in cfg else ()
                build(args.rustc, "--edition=2024", *rust_flags, *cfg, HERE / "fixture.rs", *link, "-o", path)
                if fixture == "configured":
                    for argument, operation, length in algorithms:
                        exercise("rust", profile, fixture, path, (path, argument), operation, length)
                else:
                    operation = "ml-kem-768" if fixture == "named" else "none"
                    exercise("rust", profile, fixture, path, (path,), operation, expected)

    node_runtime = None
    if args.node:
        node_runtime = json.loads(command(args.node, "-p",
            "JSON.stringify([process.execPath,process.version,process.versions.openssl])", env=runtime_env))
        executable = Path(node_runtime[0])
        for argument, operation, output in (("none", "none", ""), ("x25519", "x25519-dhkem", "32"),
                                             ("ml-kem-768", "ml-kem-768", "1088")):
            exercise("node", "installed-runtime", "configured", executable,
                     (executable, HERE / "fixture.cjs", argument), operation, output)
        if args.node_sea:
            executable = work / "node-sea"
            config = work / "sea.json"
            config.write_text(json.dumps({"main": str(HERE / "fixture.cjs"), "output": str(executable)}))
            build(args.node, "--build-sea", config, env=runtime_env)
            exercise("node", "single-executable", "configured", executable,
                     (executable, "none"), "none", "")
            exercise("node", "single-executable", "configured", executable,
                     (executable, "ml-kem-768"), "ml-kem-768", "1088")

    return {
        "schema_version": 1,
        "tools": {
            "scanner_sha256": digest(scanner),
            "cc": version(args.cc),
            "rustc": version(args.rustc) if args.rustc else None,
            "openssl_build_version": command("pkg-config", "--modversion", "openssl"),
            "node": None if node_runtime is None else {"version": node_runtime[1], "openssl": node_runtime[2]},
        },
        "fixture_sources": {name: digest(HERE / name) for name in ("fixture.c", "fixture.rs", "fixture.cjs", "kem.c", "run.py")},
        "build_commands": commands,
        "cases": cases,
        "artifacts": reports,
        "runtime_proxy_metrics": score(cases, reports),
    }


def score(cases, reports):
    counts = Counter({key: 0 for key in ("tp", "fp", "tn", "fn", "unscored_positive", "unscored_negative")})
    for case in cases:
        report = reports[case["artifact_sha256"]]
        positive = case["runtime_operation"] == "ml-kem-768"
        if report["size_limited"] or report["format"] is None:
            counts["unscored_positive" if positive else "unscored_negative"] += 1
            continue
        hit = bool(report["pq_signals"])
        counts[("tp" if hit else "fn") if positive else ("fp" if hit else "tn")] += 1
    return {
        "claim_under_test": "Treat any PQ or hybrid static signal as a prediction of ML-KEM use in this invocation.",
        "scope": "Designed, correlated workloads. This proxy is not a runtime verdict from the scanner or a population estimate.",
        "counts": dict(counts),
        "false_positive_rate": counts["fp"] / (counts["fp"] + counts["tn"]),
        "false_negative_rate": counts["fn"] / (counts["fn"] + counts["tp"]),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scanner", required=True, type=Path, help="built native scanner executable")
    parser.add_argument("--cc", default="cc", help="C compiler on PATH or absolute path")
    parser.add_argument("--rustc", help="optional Rust compiler on PATH or absolute path")
    parser.add_argument("--node", help="optional Node runtime with ML-KEM on PATH or absolute path")
    parser.add_argument("--node-sea", action="store_true", help="also test a source-owned Node single executable")
    args = parser.parse_args()
    if args.node_sea and not args.node:
        parser.error("--node-sea requires --node")
    with tempfile.TemporaryDirectory(prefix="diq-eval-") as directory:
        result = evaluate(args.scanner.resolve(strict=True), Path(directory), args)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
