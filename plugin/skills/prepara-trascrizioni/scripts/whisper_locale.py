#!/usr/bin/env python3
"""fammi-un-reel: Whisper SUL COMPUTER del clipper, per trascrivere i video del Feed di Potrai.

Funziona su Mac, Windows e Linux con Python 3.9+. Tutto quello che installa va in UNA cartella sola
(~/.fammi-un-reel/whisper: ambiente Python separato), mai nel Python del sistema.
  Mac con chip Apple (M1, M2, ...)  -> mlx-whisper (veloce)
  altri computer                    -> faster-whisper (scheda video NVIDIA se c'e', altrimenti processore)
Modello: large-v3-turbo (ottimo per l'italiano); small se il computer e' debole.

Comandi:
  controlla                      cosa c'e' e cosa manca (JSON). Non installa niente.
  installa [--modello M]         crea l'ambiente e installa motore + yt-dlp (con pip, nell'ambiente). Solo dopo il si'.
  prova                          file audio di prova (voce del computer) -> trascrizione. Controlla che tutto vada.
  trascrivi FILE                 trascrive un file audio/video (JSON: testo, durata_s, motore)
  lotto ELENCO.json USCITA.json  per ogni video {id, link}: scarica SOLO l'audio, trascrive, cancella l'audio.
                                 Pausa di qualche secondo fra un video e l'altro, massimo 20, si ferma al primo
                                 errore di scaricamento (blocco o accesso). Non usa mai i cookie del browser.
"""
import json
import os
import platform
import random
import shutil
import subprocess
import sys
import tempfile
import time

# FAMMI_WHISPER_CASA: un'altra cartella (solo per le prove)
CASA = os.environ.get("FAMMI_WHISPER_CASA") or os.path.join(os.path.expanduser("~"), ".fammi-un-reel")
AMB = os.path.join(CASA, "whisper")
CONF = os.path.join(CASA, "whisper.json")
WIN = os.name == "nt"
PY_AMB = os.path.join(AMB, "Scripts", "python.exe") if WIN else os.path.join(AMB, "bin", "python")
MAX_LOTTO = 20
MLX = {"large-v3-turbo": "mlx-community/whisper-large-v3-turbo", "small": "mlx-community/whisper-small-mlx", "base": "mlx-community/whisper-base-mlx"}

# su Mac Homebrew non e' sempre nel PATH di Claude Code
if not WIN:
    os.environ["PATH"] = os.pathsep.join(["/opt/homebrew/bin", "/usr/local/bin", os.environ.get("PATH", "")])


def esci(dati, codice=0):
    print(json.dumps(dati, ensure_ascii=False, indent=1))
    sys.exit(codice)


def apple_silicon():
    return sys.platform == "darwin" and platform.machine() == "arm64"


def ram_gb():
    try:
        if sys.platform == "darwin":
            return round(int(subprocess.check_output(["sysctl", "-n", "hw.memsize"])) / 2**30)
        if WIN:
            import ctypes

            class M(ctypes.Structure):
                _fields_ = [("l", ctypes.c_ulong), ("c", ctypes.c_ulong), ("t", ctypes.c_ulonglong), ("a", ctypes.c_ulonglong)] + [(f"x{i}", ctypes.c_ulonglong) for i in range(5)]

            m = M()
            m.l = ctypes.sizeof(M)
            ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
            return round(m.t / 2**30)
        with open("/proc/meminfo") as f:
            return round(int(f.readline().split()[1]) / 2**20)
    except Exception:
        return None


def nvidia():
    return shutil.which("nvidia-smi") is not None


def consiglio():
    """motore e modello adatti a questo computer"""
    ram = ram_gb() or 0
    if apple_silicon():
        return "mlx-whisper", ("large-v3-turbo" if ram >= 8 else "small")
    if nvidia():
        return "faster-whisper", "large-v3-turbo"
    cpu = os.cpu_count() or 2
    return "faster-whisper", ("large-v3-turbo" if ram >= 16 and cpu >= 8 else "small")


def leggi_conf():
    try:
        with open(CONF) as f:
            return json.load(f)
    except Exception:
        return {}


def nell_ambiente(mod):
    if not os.path.exists(PY_AMB):
        return False
    return subprocess.run([PY_AMB, "-c", f"import {mod}"], capture_output=True).returncode == 0


def comandi_sistema(mancano):
    """come installare i programmi di sistema che mancano (li lancia Claude, dopo il si' della persona)"""
    c = []
    if sys.platform == "darwin":
        if not shutil.which("brew") and ("ffmpeg" in mancano or "python" in mancano):
            c.append('/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"')
        pk = [p for p in ("ffmpeg", "python") if p in mancano]
        if pk:
            c.append("brew install " + " ".join("python@3.12" if p == "python" else p for p in pk))
    elif WIN:
        if "ffmpeg" in mancano:
            c.append("winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements")
        if "python" in mancano:
            c.append("winget install --id Python.Python.3.12 -e --accept-source-agreements --accept-package-agreements")
    else:
        if "ffmpeg" in mancano:
            c.append("sudo apt install -y ffmpeg")
        if "python" in mancano:
            c.append("sudo apt install -y python3 python3-venv")
    return c


def controlla():
    motore_c, modello_c = consiglio()
    conf = leggi_conf()
    motore = conf.get("motore", motore_c)
    mancano = []
    if sys.version_info < (3, 9):
        mancano.append("python")
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        mancano.append("ffmpeg")
    amb = os.path.exists(PY_AMB)
    modulo = "mlx_whisper" if motore == "mlx-whisper" else "faster_whisper"
    motore_ok = amb and nell_ambiente(modulo)
    ytdlp_ok = amb and nell_ambiente("yt_dlp")
    if not motore_ok:
        mancano.append(motore)
    if not ytdlp_ok:
        mancano.append("yt-dlp")
    esci({
        "sistema": f"{platform.system()} {platform.machine()}",
        "ram_gb": ram_gb(),
        "scheda_nvidia": nvidia(),
        "python": platform.python_version(),
        "ambiente": AMB if amb else None,
        "motore": motore,
        "modello": conf.get("modello", modello_c),
        "modello_consigliato": modello_c,
        "provato": bool(conf.get("provato_at")),
        "pronto": not mancano and bool(conf.get("provato_at")),
        "mancano": mancano,
        "comandi_sistema": comandi_sistema(mancano),
        "spazio": "circa 3 GB col modello large-v3-turbo (programmi 1,5 GB + modello 1,5 GB), circa 2 GB con small",
    })


def installa(modello=None):
    motore, modello_c = consiglio()
    modello = modello or modello_c
    if modello not in MLX:
        esci({"ok": False, "errore": f"modello sconosciuto: {modello} (large-v3-turbo, small, base)"}, 1)
    if not os.path.exists(PY_AMB):
        os.makedirs(CASA, exist_ok=True)
        uv = shutil.which("uv")
        r = subprocess.run([uv, "venv", "--python", ">=3.10,<3.14", AMB] if uv else [sys.executable, "-m", "venv", AMB])
        if r.returncode != 0 and uv:
            r = subprocess.run([sys.executable, "-m", "venv", AMB])
        if r.returncode != 0:
            esci({"ok": False, "errore": "non riesco a creare l'ambiente Python"}, 1)
    pacchetti = ["yt-dlp", "mlx-whisper" if motore == "mlx-whisper" else "faster-whisper"]
    uv = shutil.which("uv")
    cmd = [uv, "pip", "install", "--python", PY_AMB, "-U", *pacchetti] if uv else [PY_AMB, "-m", "pip", "install", "-q", "-U", *pacchetti]
    if subprocess.run(cmd).returncode != 0:
        esci({"ok": False, "errore": "installazione dei pacchetti non riuscita (vedi sopra)"}, 1)
    with open(CONF, "w") as f:
        json.dump({"motore": motore, "modello": modello}, f)
    esci({"ok": True, "motore": motore, "modello": modello, "ambiente": AMB, "nota": "il modello si scarica alla prima trascrizione (comando prova)"})


def nell_amb_o_esci():
    """trascrivere e scaricare si fa col Python dell'ambiente"""
    if os.path.abspath(sys.executable) != os.path.abspath(PY_AMB):
        if not os.path.exists(PY_AMB):
            esci({"ok": False, "errore": "Whisper non e' installato: prima il comando installa"}, 2)
        sys.exit(subprocess.call([PY_AMB, os.path.abspath(__file__), *sys.argv[1:]]))


def durata(file):
    try:
        out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], text=True)
        return max(1, round(float(out.strip())))
    except Exception:
        return None


_modello_fw = None


def _trascrivi(file):
    conf = leggi_conf()
    motore, modello = conf.get("motore") or consiglio()[0], conf.get("modello") or consiglio()[1]
    t0 = time.time()
    if motore == "mlx-whisper":
        import mlx_whisper

        r = mlx_whisper.transcribe(file, path_or_hf_repo=MLX[modello], condition_on_previous_text=False, verbose=None)
        testo, lingua = (r.get("text") or "").strip(), r.get("language")
        fine = (r.get("segments") or [{}])[-1].get("end") if r.get("segments") else None
    else:
        global _modello_fw
        from faster_whisper import WhisperModel

        if _modello_fw is None:
            gpu = nvidia()
            _modello_fw = WhisperModel(modello, device="cuda" if gpu else "cpu", compute_type="float16" if gpu else "int8")
        segs, info = _modello_fw.transcribe(file, vad_filter=True, condition_on_previous_text=False)
        testo, lingua, fine = " ".join(s.text.strip() for s in segs).strip(), info.language, info.duration
    return {"testo": testo, "lingua": lingua, "durata_s": durata(file) or (round(fine) if fine else None), "motore": f"{motore} {modello}", "secondi_lavoro": round(time.time() - t0, 1)}


def prova():
    cart = tempfile.mkdtemp(prefix="fammi-un-reel-prova-")
    frase = "Ciao, questa è una prova di trascrizione. Se leggi questa frase, Whisper funziona sul tuo computer."
    try:
        if sys.platform == "darwin":
            f = os.path.join(cart, "prova.aiff")
            subprocess.run(["say", "-v", "Alice", "-o", f, frase], check=False)
            if not os.path.exists(f):
                subprocess.run(["say", "-o", f, frase], check=True)
        elif WIN:
            f = os.path.join(cart, "prova.wav")
            ps = f"Add-Type -AssemblyName System.Speech; $s=New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SetOutputToWaveFile('{f}'); $s.Speak('{frase}'); $s.Dispose()"
            subprocess.run(["powershell", "-NoProfile", "-Command", ps], check=True)
        else:
            f = os.path.join(cart, "prova.wav")
            subprocess.run(["espeak", "-v", "it", "-w", f, frase], check=True)
        r = _trascrivi(f)
        ok = len(r["testo"]) > 10
        if ok:
            conf = leggi_conf()
            conf["provato_at"] = time.strftime("%Y-%m-%d %H:%M")
            with open(CONF, "w") as fh:
                json.dump(conf, fh)
        esci({"ok": ok, "frase_detta": frase, **r})
    except Exception as e:
        esci({"ok": False, "errore": str(e)[:500]}, 1)
    finally:
        shutil.rmtree(cart, ignore_errors=True)


def scarica_audio(link, cart):
    """SOLO l'audio, dal link pubblico, senza cookie e senza accesso. (ok, file|errore)"""
    modello = os.path.join(cart, "audio.%(ext)s")
    cmd = [sys.executable, "-m", "yt_dlp", "-f", "bestaudio", "--no-playlist", "--no-warnings", "--quiet", "--no-progress",
           "--no-cookies-from-browser", "--socket-timeout", "30", "--retries", "1", "--max-filesize", "200M", "-o", modello, link]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
    file = next((os.path.join(cart, x) for x in os.listdir(cart) if x.startswith("audio.")), None)
    if r.returncode != 0 or not file:
        return False, (r.stderr or r.stdout or "scaricamento non riuscito").strip().splitlines()[-1][:300]
    return True, file


def lotto(elenco, uscita):
    with open(elenco) as f:
        video = json.load(f)
    if isinstance(video, dict):
        video = video.get("video", [])
    video = [v for v in video if v.get("id") and str(v.get("link", "")).startswith("https://")][:MAX_LOTTO]
    risultati, fermato = [], None
    for n, v in enumerate(video):
        if n:
            time.sleep(random.uniform(6, 12))  # piano: come una persona che apre i video uno alla volta
        cart = tempfile.mkdtemp(prefix="fammi-un-reel-audio-")
        try:
            ok, x = scarica_audio(v["link"], cart)
            if not ok and "format is not available" in x:
                # il video non ha una traccia solo audio: si salta (niente video intero)
                risultati.append({"id": v["id"], "errore": "nessuna traccia solo audio"})
                continue
            if not ok:
                # al primo blocco o errore di accesso ci si ferma: niente insistere con Instagram
                fermato = {"id": v["id"], "errore": x}
                break
            r = _trascrivi(x)
            risultati.append({"id": v["id"], **r})
        except Exception as e:
            risultati.append({"id": v["id"], "errore": str(e)[:300]})
        finally:
            shutil.rmtree(cart, ignore_errors=True)  # l'audio si cancella sempre
        with open(uscita, "w") as f:
            json.dump({"risultati": risultati, "fermato": fermato}, f, ensure_ascii=False)
    with open(uscita, "w") as f:
        json.dump({"risultati": risultati, "fermato": fermato}, f, ensure_ascii=False)
    esci({"fatti": len([r for r in risultati if r.get("testo")]), "senza_parlato": len([r for r in risultati if "testo" in r and not r["testo"]]),
          "errori": len([r for r in risultati if r.get("errore")]), "fermato": fermato, "uscita": uscita})


if __name__ == "__main__":
    a = sys.argv[1:]
    cmd = a[0] if a else "controlla"
    if cmd == "controlla":
        controlla()
    elif cmd == "installa":
        installa(a[a.index("--modello") + 1] if "--modello" in a else None)
    elif cmd in ("prova", "trascrivi", "lotto"):
        nell_amb_o_esci()
        if cmd == "prova":
            prova()
        elif cmd == "trascrivi" and len(a) > 1:
            esci(_trascrivi(a[1]))
        elif cmd == "lotto" and len(a) > 2:
            lotto(a[1], a[2])
        else:
            esci({"errore": "uso: trascrivi FILE | lotto ELENCO.json USCITA.json"}, 1)
    else:
        esci({"errore": __doc__}, 1)
