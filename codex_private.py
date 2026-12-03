"""Konumos: one ephemeral Codex task, using the user's existing CLI sign-in."""
import os
import shutil
import subprocess
import sys
import tempfile


def codex_args(executable):
    return [executable, "exec", "--ephemeral", "--ignore-user-config",
            "--skip-git-repo-check", "--sandbox", "read-only", "--color", "never", "-"]


def main():
    exe = shutil.which("codex.exe" if os.name == "nt" else "codex")
    if not exe:
        print("Codex CLI bulunamadı. Resmî Codex CLI kurulumu ve mevcut hesap girişi gerekli.")
        return 1
    print("Konumos · Codex geçici görev\nSoruyu yapıştırın. Sonraki satıra tek başına /gonder yazın. /cik iptal eder.")
    lines = []
    for line in sys.stdin:
        instruction = line.rstrip("\r\n")
        if instruction == "/cik":
            return 0
        if instruction == "/gonder":
            break
        lines.append(line)
    else:
        return 0
    prompt = "".join(lines).strip()
    if not prompt:
        print("Boş soru gönderilmedi.")
        return 1
    # The prompt goes through stdin, outside command-line history and process arguments.
    with tempfile.TemporaryDirectory(prefix="konumos-") as workspace:
        try:
            result = subprocess.run(codex_args(exe), input=prompt, cwd=workspace,
                                    encoding="utf-8", errors="replace", stdout=subprocess.PIPE,
                                    stderr=subprocess.DEVNULL, timeout=240, check=False)
        except (OSError, subprocess.TimeoutExpired):
            print("Codex başlatılamadı veya süre doldu. Kurulumu ve bağlantıyı kontrol edin.")
            return 1
    if result.returncode or not result.stdout.strip():
        print("Yanıt alınamadı. Codex oturumunu, sürümünü ve bağlantıyı kontrol edin. Normal moda geçilmedi.")
        return 1
    print("\nCodex yanıtı\n")
    print(result.stdout.strip())
    return 0


if __name__ == "__main__":
    for stream in (sys.stdin, sys.stdout):
        if not stream.isatty():
            stream.reconfigure(encoding="utf-8", errors="replace")
    raise SystemExit(main())
