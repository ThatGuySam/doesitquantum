"""Build and exercise the reference client against owned OpenSSL loopback fixtures."""

import json
import os
from pathlib import Path
import re
import selectors
import socket
import subprocess
import tempfile
import time
from contextlib import contextmanager

CLI = Path(__file__).resolve().parents[1]


def run(args, *, check=True, timeout=15):
    result = subprocess.run(args, capture_output=True, text=True, timeout=timeout)
    if check and result.returncode:
        raise RuntimeError(f"{args[0]} exited {result.returncode}\n{result.stderr}")
    return result


def make_certificates(work):
    for name in ("ca", "other-ca"):
        run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
             "-subj", f"/CN={name}", "-addext", "basicConstraints=critical,CA:TRUE",
             "-keyout", work / f"{name}.key", "-out", work / f"{name}.pem"])
    run(["openssl", "req", "-new", "-newkey", "rsa:2048", "-nodes",
         "-subj", "/CN=fixture.invalid", "-keyout", work / "server.key",
         "-out", work / "server.csr"])
    extensions = work / "server.ext"
    extensions.write_text("basicConstraints=critical,CA:FALSE\n"
                          "subjectAltName=DNS:fixture.invalid\nextendedKeyUsage=serverAuth\n")
    run(["openssl", "x509", "-req", "-in", work / "server.csr",
         "-CA", work / "ca.pem", "-CAkey", work / "ca.key", "-set_serial", "1",
         "-extfile", extensions, "-days", "1", "-out", work / "server.pem"])


@contextmanager
def tls_server(work, group, http_mode="-www"):
    with subprocess.Popen(
        ["openssl", "s_server", "-accept", "127.0.0.1:0", "-naccept", "1",
         "-tls1_3", "-groups", group, "-ciphersuites", "TLS_AES_128_GCM_SHA256",
         "-sigalgs", "rsa_pss_rsae_sha256", "-no_ticket",
         "-cert", work / "server.pem", "-key", work / "server.key", http_mode],
        stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
    ) as server:
        try:
            # Read the port assigned by the kernel without a readiness connection.
            deadline = time.monotonic() + 5
            output = b""
            match = None
            with selectors.DefaultSelector() as selector:
                selector.register(server.stdout, selectors.EVENT_READ)
                while selector.select(max(0, deadline - time.monotonic())):
                    chunk = os.read(server.stdout.fileno(), 4096)
                    if not chunk:
                        break
                    output += chunk
                    match = re.search(rb"(?:^|\n)ACCEPT 127\.0\.0\.1:(\d+)\r?\n", output)
                    if match:
                        break
                    if len(output) > 8192 or time.monotonic() >= deadline:
                        break
            if not match:
                raise RuntimeError("OpenSSL fixture did not announce its loopback port")
            yield int(match[1])
        finally:
            if server.poll() is None:
                try:
                    server.wait(timeout=1)
                except subprocess.TimeoutExpired:
                    server.kill()
                    server.wait(timeout=2)


def client_args(work, port, offer, ca="ca", name="fixture.invalid"):
    return [work / "observe-https", "127.0.0.1", str(port), name, work / f"{ca}.pem", offer]


def record_attempt(output, args):
    return run(["bash", "-c", 'output=$1; shift; exec "$@" 3>>"$output"',
                "observe-fixture", output, *args], check=False, timeout=8)


def attempt(work, output, group, offer, *, ca="ca", name="fixture.invalid", http_mode="-www"):
    with tls_server(work, group, http_mode) as port:
        return record_attempt(output, client_args(work, port, offer, ca, name))


def main(work):
    run(["gcc", "-std=c17", "-Wall", "-Wextra", "-Wpedantic", "-Werror", "-O2",
         CLI / "native/observe-https.c", "-o", work / "observe-https", "-lssl", "-lcrypto"])
    make_certificates(work)
    output = work / "observations.jsonl"
    cases = [
        ("X25519", "classical", {}, "status-observed", 29),
        ("X25519MLKEM768", "hybrid", {}, "status-observed", 4588),
        ("X25519MLKEM768", "classical", {}, "handshake-failed", None),
        ("X25519", "mixed", {}, "status-observed", 29),
        ("X25519MLKEM768", "hybrid", {"ca": "other-ca"}, "trust-failed", 4588),
        ("X25519", "classical", {"name": "wrong.invalid"}, "hostname-failed", 29),
        ("X25519", "classical", {"http_mode": "-rev"}, "response-status-unavailable", 29),
    ]
    for group, offer, options, outcome, _ in cases:
        result = attempt(work, output, group, offer, **options)
        if outcome == "status-observed":
            assert (result.returncode, result.stdout, result.stderr) == (0, "HTTP 200\n", ""), result
        else:
            assert (result.returncode, result.stdout, result.stderr) == (1, "", f"HTTPS: {outcome}\n"), result

    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as silent:
        silent.bind(("127.0.0.1", 0))
        args = client_args(work, silent.getsockname()[1], "classical")
        refused = record_attempt(output, args)
        assert (refused.returncode, refused.stdout, refused.stderr) == (1, "", "HTTPS: connect-failed\n"), refused
        silent.listen(1)
        start = time.monotonic()
        stalled = record_attempt(output, args)
        assert (stalled.returncode, stalled.stdout, stalled.stderr) == (1, "", "HTTPS: handshake-failed\n"), stalled
        assert 4.5 <= time.monotonic() - start < 8, stalled
    cases.extend([
        (None, None, {}, "connect-failed", None),
        (None, None, {}, "handshake-failed", None),
    ])

    # Export is optional, and an invalid telemetry destination leaves HTTP output and exit intact.
    with tls_server(work, "X25519") as port:
        result = run(client_args(work, port, "classical"))
        assert (result.stdout, result.stderr) == ("HTTP 200\n", ""), result
    with tls_server(work, "X25519") as port:
        result = run(["bash", "-c", 'exec "$@" 3>&1', "observe-fixture",
                      *client_args(work, port, "classical")])
        assert (result.stdout, result.stderr) == ("HTTP 200\n", "Could not write observation to fd 3.\n"), result

    invalid = [
        ("127.0.0.1", "1", "fixture.invalid\r\nInjected: header", work / "ca.pem", "hybrid"),
        ("127.0.0.1", "+1", "fixture.invalid", work / "ca.pem", "hybrid"),
        ("127.0.0.1", "65536", "fixture.invalid", work / "ca.pem", "hybrid"),
        ("localhost", "1", "fixture.invalid", work / "ca.pem", "hybrid"),
        ("127.0.0.1", "1", "fixture.invalid", work / "missing.pem", "hybrid"),
        ("127.0.0.1", "1", "fixture.invalid", work / "ca.pem", "default"),
    ]
    fifo = work / "trust.fifo"
    os.mkfifo(fifo)
    invalid.append(("127.0.0.1", "1", "fixture.invalid", fifo, "hybrid"))
    for arguments in invalid:
        result = run([work / "observe-https", *arguments], check=False)
        assert result.returncode == 2 and not result.stdout, result

    raw = output.read_text()
    for forbidden in ("127.0.0.1", "fixture.invalid", "wrong.invalid", "GET /", ".pem",
                      "HTTP 200", "BEGIN CERTIFICATE", "PRIVATE KEY"):
        assert forbidden not in raw, forbidden
    report = json.loads(run(["bun", CLI / "src/cli.ts", "observe", output, "--json"]).stdout)
    rows = report["observations"]
    assert len(rows) == len(cases) and len({row["run_id"] for row in rows}) == len(cases)
    assert report["summary"]["verified_handshakes"] == 4
    assert report["summary"]["http_statuses_observed"] == 3
    assert report["summary"]["verified_classical_groups"] == 3
    assert report["summary"]["verified_hybrid_groups"] == 1
    assert report["summary"]["preverification_group_selections"] == 2
    assert report["summary"]["unknown_group_types"] == 3
    for row, (_, _, _, outcome, group_id) in zip(rows, cases, strict=True):
        assert (row["outcome"], row["group_id"]) == (outcome, group_id), row
        assert row["group_provenance"] == ("current" if group_id else "unknown"), row
        if row["handshake"] == "verified":
            assert row["verification"] == "passed" and row["resumption"] == "fresh", row
            assert row["signature_scheme_id"] == 0x0804 and row["cipher_suite_id"] == 0x1301, row
            assert row["group_source"] == "openssl-completed-handshake", row
            assert row["http_status"] == (200 if outcome == "status-observed" else None), row
        else:
            assert row["handshake"] == ("not-started" if outcome == "connect-failed" else "failed"), row
            assert row["request"] == "not-started", row
            assert row["signature_scheme_id"] is row["cipher_suite_id"] is row["http_status"] is None, row
            assert row["resumption"] == "unknown", row
            assert row["group_source"] == ("openssl-verify-callback" if group_id else None), row
    print(f"Passed {len(cases)} OpenSSL loopback cases and CLI report checks.")


if __name__ == "__main__":
    scratch = os.environ.get("TMPDIR") or Path.home() / ".cache/agent-scratch"
    with tempfile.TemporaryDirectory(prefix="diq-observer-", dir=scratch) as directory:
        main(Path(directory))
