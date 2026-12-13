// VOCE GRATIS SUL TUO COMPUTER (copioni in INGLESE) con Voicebox (open source, MIT) e la voce Kokoro (82M, uso
// commerciale ok, gira su un portatile normale senza scheda video). Niente chiavi, niente costi.
//   node voce-gratis.mjs <copione.txt> <cartella-uscita> [--voce Heart|af_heart|Adam|am_adam…] [--velocita 1.0]
//   node voce-gratis.mjs --voci          elenco delle voci inglesi (donna/uomo, americane/inglesi)
//   node voce-gratis.mjs --prepara       solo: avvia Voicebox, scarica Kokoro (~350 MB, una volta), crea la voce
// Copione: una frase per riga (ogni riga = una battuta). I tag tra [ ] si tolgono (Kokoro li leggerebbe).
// Scrive, nello STESSO formato di vo.mjs (cosi' Remotion/i pacchetti funzionano uguale):
//   <uscita>/vo/S01.wav … (solo la battuta: silenzi tolti, -16 LUFS, 44,1 kHz) + S01.words.json
//   <uscita>/vo.mp3 (tutte le battute in fila, -16 LUFS)  e  <uscita>/vo-timing.json (scene, parole, frame a 30 fps)
// Voce predefinita: profilo "Potrai Teacher" (af_heart, donna, americana). Altra voce: --voce o VOCE_INGLESE in
// ~/.fammi-un-reel/chiavi.env (es. VOCE_INGLESE=am_michael). I tempi delle parole sono stimati sulla durata vera
// di ogni battuta e agganciati alle pause vere (Kokoro non da' i tempi parola per parola).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const BASE = process.env.VOICEBOX_URL || "http://127.0.0.1:17493";
const FPS = 30;
const LUFS = -16;
const PROFILO_BASE = "Potrai Teacher";
const VOCE_BASE = "af_heart";

const argv = process.argv.slice(2);
const opt = (k, d) => {
  const i = argv.indexOf(`--${k}`);
  if (i === -1) return d;
  const v = argv[i + 1];
  argv.splice(i, v && !v.startsWith("--") ? 2 : 1);
  return v && !v.startsWith("--") ? v : true;
};
const soloVoci = opt("voci", false);
const soloPrepara = opt("prepara", false);
let voceScelta = opt("voce", "") || process.env.VOCE_INGLESE || leggiConf("VOCE_INGLESE") || VOCE_BASE;
const velocita = parseFloat(opt("velocita", "1.0")) || 1.0;

function leggiConf(k) {
  try {
    const m = fs.readFileSync(path.join(os.homedir(), ".fammi-un-reel/chiavi.env"), "utf8").match(new RegExp(`^${k}=(.*)$`, "m"));
    return m ? m[1].trim().replace(/^['"]|['"]$/g, "") : "";
  } catch {
    return "";
  }
}
const ferma = (msg) => {
  console.error(msg);
  process.exit(1);
};
const aspetta = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function api(metodo, url, body, timeoutMs = 15000) {
  const r = await fetch(BASE + url, {
    method: metodo,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!r.ok) throw new Error(`${metodo} ${url}: HTTP ${r.status} ${(await r.text()).slice(0, 300)}`);
  return r;
}
async function acceso() {
  try {
    const j = await (await api("GET", "/health", null, 4000)).json();
    return j.status === "healthy" || !!j.status;
  } catch {
    return false;
  }
}

const COME_INSTALLARE = `
Per la voce inglese gratis serve Voicebox, un programma gratuito che crea la voce sul tuo computer.
Installalo una volta sola (5 minuti):
  1. Vai su https://voicebox.sh  (oppure https://github.com/jamiepine/voicebox/releases)
  2. Scarica la versione per il tuo computer:
       Mac con chip Apple (M1, M2, M3, M4…): il file .dmg, aprilo e trascina Voicebox in Applicazioni
       Windows: il file .msi, aprilo e segui l'installazione
  3. Apri Voicebox una volta (su Mac, se chiede conferma: tasto destro sull'icona > Apri).
Poi dimmi «fatto» e rifaccio la voce. Il resto (voce Kokoro, circa 350 MB) lo scarico io la prima volta.`;

/** 1. Voicebox acceso: se no, su Mac lo apro e aspetto; se non c'e', spiego come installarlo e mi fermo. */
async function accendi() {
  if (await acceso()) return;
  let provato = false;
  if (process.platform === "darwin") {
    const r = spawnSync("open", ["-g", "-a", "Voicebox"], { stdio: "ignore" });
    provato = r.status === 0;
    if (!provato) ferma("✗ Voicebox non è installato su questo Mac." + COME_INSTALLARE);
  } else if (process.platform === "win32") {
    const exe = [
      path.join(process.env.LOCALAPPDATA || "", "Programs", "Voicebox", "Voicebox.exe"),
      path.join(process.env.ProgramFiles || "C:\\Program Files", "Voicebox", "Voicebox.exe"),
    ].find((p) => fs.existsSync(p));
    if (exe) {
      spawnSync("cmd", ["/c", "start", "", exe], { stdio: "ignore" });
      provato = true;
    }
  }
  if (!provato) ferma("✗ Voicebox non risponde. Se è installato, aprilo e riprova; se non esiste:" + COME_INSTALLARE);
  process.stdout.write("… apro Voicebox");
  for (let s = 0; s < 120; s += 2) {
    await aspetta(2000);
    if (await acceso()) {
      console.log(" ok");
      return;
    }
    process.stdout.write(".");
  }
  ferma("\n✗ Voicebox si è aperto ma non risponde dopo 2 minuti. Chiudilo, riaprilo e riprova.");
}

/** 2. Voce Kokoro scaricata (una volta, ~350 MB). */
async function kokoro() {
  const stato = async () => (await (await api("GET", "/models/status")).json()).models.find((m) => m.model_name === "kokoro");
  let m = await stato();
  if (!m) ferma("✗ Questa versione di Voicebox non ha la voce Kokoro: aggiorna Voicebox da https://voicebox.sh");
  if (m.downloaded) return;
  if (!m.downloading) await api("POST", "/models/download", { model_name: "kokoro" });
  console.log("↓ scarico la voce Kokoro (circa 350 MB, solo la prima volta)…");
  const inizio = Date.now();
  while (Date.now() - inizio < 30 * 60 * 1000) {
    await aspetta(3000);
    m = await stato();
    if (m.downloaded) {
      console.log("✓ voce Kokoro scaricata");
      return;
    }
    if (!m.downloading && Date.now() - inizio > 20000) await api("POST", "/models/download", { model_name: "kokoro" }).catch(() => {});
    process.stdout.write(".");
  }
  ferma("\n✗ Il download della voce non finisce (connessione lenta?). Riprova più tardi.");
}

/** 3. Profilo della voce scelta (crea se manca). Ritorna il nome del profilo da usare. */
async function profilo(scelta) {
  const voci = (await (await api("GET", "/profiles/presets/kokoro")).json()).voices.filter((v) => v.language === "en");
  const s = String(scelta).trim().toLowerCase().replace(/^potrai\s+/, "");
  const v =
    voci.find((x) => x.voice_id.toLowerCase() === s) ||
    voci.find((x) => x.name.toLowerCase() === s) ||
    (s === "teacher" ? voci.find((x) => x.voice_id === VOCE_BASE) : null);
  if (!v) ferma(`✗ La voce "${scelta}" non esiste fra le voci inglesi. Scegline una (node voce-gratis.mjs --voci):\n` + elenco(voci));
  const profili = await (await api("GET", "/profiles")).json();
  const nome = v.voice_id === VOCE_BASE ? PROFILO_BASE : `Potrai ${v.name}`;
  const esiste = profili.find((p) => p.name === nome);
  if (esiste) {
    if (esiste.preset_voice_id !== v.voice_id) console.log(`! il profilo "${nome}" in Voicebox usa ${esiste.preset_voice_id}: lo lascio com'è`);
    return nome;
  }
  await api("POST", "/profiles", {
    name: nome,
    language: "en",
    voice_type: "preset",
    preset_engine: "kokoro",
    preset_voice_id: v.voice_id,
    default_engine: "kokoro",
  });
  console.log(`✓ voce "${nome}" (${v.gender === "male" ? "uomo" : "donna"}, ${v.voice_id}) creata in Voicebox`);
  return nome;
}
function elenco(voci) {
  const acc = (id) => (id.startsWith("b") ? "inglese UK" : "americana");
  return voci.map((v) => `  ${v.name.padEnd(10)} ${v.voice_id.padEnd(12)} ${v.gender === "male" ? "uomo " : "donna"}  ${acc(v.voice_id)}${v.voice_id === VOCE_BASE ? "  (predefinita)" : ""}`).join("\n");
}

// --- audio ---
const dur = (f) => parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());
function ff(args) {
  return spawnSync("ffmpeg", ["-hide_banner", "-nostats", ...args], { encoding: "utf8", maxBuffer: 64 << 20 });
}
function loudness(f) {
  const r = ff(["-i", f, "-af", `loudnorm=I=${LUFS}:TP=-1.5:print_format=json`, "-f", "null", "-"]);
  const m = r.stderr.match(/"input_i"\s*:\s*"([-\d.inf]+)"/);
  const v = m ? parseFloat(m[1]) : NaN;
  return Number.isFinite(v) ? v : null;
}
/** pause vere dentro la battuta (per agganciare i tempi delle parole) */
function pause(f) {
  const r = ff(["-i", f, "-af", "silencedetect=n=-42dB:d=0.12", "-f", "null", "-"]);
  const out = [];
  let s = null;
  for (const l of r.stderr.split("\n")) {
    const a = l.match(/silence_start: ([\d.]+)/);
    const b = l.match(/silence_end: ([\d.]+)/);
    if (a) s = parseFloat(a[1]);
    if (b && s != null) {
      out.push({ start: s, end: parseFloat(b[1]) });
      s = null;
    }
  }
  return out;
}

/** battuta grezza → solo il parlato (+60 ms prima, +180 ms dopo, come vo.mjs), -16 LUFS, 44,1 kHz mono */
function pulisci(raw, out) {
  const tmp = out.replace(/\.wav$/, ".tmp.wav");
  const tr = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02";
  let r = ff(["-y", "-loglevel", "error", "-i", raw, "-af", `${tr},areverse,${tr},areverse,aresample=44100`, "-ac", "1", tmp]);
  if (r.status !== 0) throw new Error(r.stderr);
  const I = loudness(tmp);
  const gain = I == null ? 0 : Math.max(-20, Math.min(20, LUFS - I));
  r = ff(["-y", "-loglevel", "error", "-i", tmp, "-af", `volume=${gain.toFixed(2)}dB,alimiter=limit=0.89:level=disabled,adelay=60,apad=pad_dur=0.18,afade=t=in:d=0.02`, "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", out]);
  if (r.status !== 0) throw new Error(r.stderr);
  fs.unlinkSync(tmp);
}

/** tempi delle parole: proporzionali alla lunghezza, pause sulla punteggiatura, agganciati alle pause vere */
function tempiParole(text, f) {
  const parole = text.split(/\s+/).filter(Boolean);
  const totale = dur(f);
  const t0 = 0.06;
  const t1 = Math.max(t0 + 0.2, totale - 0.18);
  const peso = (w) => 0.6 + w.replace(/[^\p{L}\p{N}]/gu, "").length;
  const pausa = (w) => (/[.!?…]$/.test(w) ? 3 : /[,;:—–-]$/.test(w) ? 1.6 : 0);
  // gruppi separati dalla punteggiatura; se le pause vere sono tante quante quelle del testo, i gruppi si agganciano
  const gruppi = [[]];
  parole.forEach((w, i) => {
    gruppi[gruppi.length - 1].push(w);
    if (pausa(w) && i < parole.length - 1) gruppi.push([]);
  });
  const vere = pause(f).filter((p) => p.start > t0 + 0.05 && p.end < t1 - 0.05);
  let confini;
  if (vere.length === gruppi.length - 1) {
    confini = [t0, ...vere.flatMap((p) => [p.start, p.end]), t1];
  } else {
    const pesi = gruppi.map((g) => g.reduce((a, w) => a + peso(w), 0));
    const pp = gruppi.slice(0, -1).map((g) => pausa(g[g.length - 1]) * 0.6);
    const scala = (t1 - t0) / (pesi.reduce((a, b) => a + b, 0) + pp.reduce((a, b) => a + b, 0));
    confini = [t0];
    let t = t0;
    gruppi.forEach((g, k) => {
      t += pesi[k] * scala;
      confini.push(t);
      if (k < gruppi.length - 1) {
        t += pp[k] * scala;
        confini.push(t);
      }
    });
    confini[confini.length - 1] = t1;
  }
  const out = [];
  gruppi.forEach((g, k) => {
    const a = confini[2 * k];
    const b = confini[2 * k + 1];
    const tot = g.reduce((s, w) => s + peso(w), 0);
    let t = a;
    for (const w of g) {
      const d = ((b - a) * peso(w)) / tot;
      out.push({ w, start: +t.toFixed(3), end: +(t + d * 0.94).toFixed(3) });
      t += d;
    }
  });
  return out;
}

// --- main ---
await accendi();
await kokoro();
if (soloVoci) {
  const voci = (await (await api("GET", "/profiles/presets/kokoro")).json()).voices.filter((v) => v.language === "en");
  console.log("Voci inglesi gratis (scegli col nome, es. --voce Adam):\n" + elenco(voci));
  process.exit(0);
}
const nomeProfilo = await profilo(voceScelta);
if (soloPrepara) {
  console.log(`PRONTO: voce gratis "${nomeProfilo}"`);
  process.exit(0);
}

const [copione, uscita] = argv.filter((a) => !a.startsWith("--"));
if (!copione || !uscita) ferma("uso: node voce-gratis.mjs <copione.txt> <cartella-uscita> [--voce nome] [--velocita 1.0]");
const righe = fs
  .readFileSync(copione, "utf8")
  .split(/\r?\n/)
  .map((r) => r.replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim())
  .filter(Boolean);
if (!righe.length) ferma("✗ copione vuoto");
const n = righe.length;
const LINES = righe.map((t, i) => ({ id: `S${String(i + 1).padStart(2, "0")}`, text: t, lead: i === 0 ? 0.25 : 0.1, tail: i === n - 1 ? 1.4 : 0.18 }));
const VO = path.join(uscita, "vo");
fs.mkdirSync(VO, { recursive: true });

for (const L of LINES) {
  let r;
  for (let prova = 0; prova < 3; prova++) {
    try {
      r = await api("POST", "/v1/audio/speech", { model: "tts-1", voice: nomeProfilo, input: L.text, response_format: "wav", speed: velocita }, 180000);
      break;
    } catch (e) {
      if (prova === 2) throw e;
      await aspetta(3000);
    }
  }
  const raw = path.join(VO, `${L.id}.raw.wav`);
  fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
  const wav = path.join(VO, `${L.id}.wav`);
  pulisci(raw, wav);
  fs.unlinkSync(raw);
  const words = tempiParole(L.text, wav);
  fs.writeFileSync(path.join(VO, `${L.id}.words.json`), JSON.stringify({ text: L.text, duration: dur(wav), words }, null, 1));
  console.log("generata", L.id, dur(wav).toFixed(2) + "s");
}

// tempi delle scene: identici a vo.mjs (lead + parlato + tail)
let startFrame = 0;
const scenes = [];
const allWords = [];
for (const L of LINES) {
  const ws = JSON.parse(fs.readFileSync(path.join(VO, `${L.id}.words.json`), "utf8")).words;
  const leadF = Math.round(L.lead * FPS);
  const speechEnd = ws.length ? ws[ws.length - 1].end : dur(path.join(VO, `${L.id}.wav`));
  const durationInFrames = leadF + Math.ceil((speechEnd + L.tail) * FPS);
  const voStart = (startFrame + leadF) / FPS;
  const sceneWords = ws.map((w) => ({
    w: w.w,
    start: +(voStart + w.start).toFixed(3),
    end: +(voStart + w.end).toFixed(3),
    rel: +(leadF / FPS + w.start).toFixed(3),
    relEnd: +(leadF / FPS + w.end).toFixed(3),
  }));
  scenes.push({
    id: L.id,
    label: L.text.slice(0, 40),
    text: L.text,
    startFrame,
    durationInFrames,
    voStartInScene: +(leadF / FPS).toFixed(3),
    voEndInScene: +(leadF / FPS + speechEnd).toFixed(3),
    words: sceneWords,
  });
  sceneWords.forEach((w) => allWords.push({ w: w.w, start: w.start, end: w.end, scene: L.id }));
  startFrame += durationInFrames;
}
const totalFrames = startFrame;

const args = ["-y", "-loglevel", "error"];
LINES.forEach((L) => args.push("-i", path.join(VO, `${L.id}.wav`)));
const chains = LINES.map((L, k) => {
  const ms = Math.round((scenes[k].startFrame / FPS + scenes[k].voStartInScene) * 1000);
  return `[${k}]adelay=${ms}|${ms}[a${k}]`;
});
const mix = `${LINES.map((_, k) => `[a${k}]`).join("")}amix=inputs=${LINES.length}:normalize=0,apad=whole_dur=${(totalFrames / FPS).toFixed(3)}[out]`;
const misto = path.join(uscita, "vo.mix.wav");
args.push("-filter_complex", [...chains, mix].join(";"), "-map", "[out]", "-ac", "2", "-ar", "44100", misto);
execFileSync("ffmpeg", args);
// il volume dell'insieme a -16 LUFS (le pause fra le battute lo abbassano un po')
const Im = loudness(misto);
const gm = Im == null ? 0 : Math.max(-6, Math.min(6, LUFS - Im));
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", misto, "-af", `volume=${gm.toFixed(2)}dB,alimiter=limit=0.89:level=disabled`, "-b:a", "192k", path.join(uscita, "vo.mp3")]);
fs.unlinkSync(misto);

fs.writeFileSync(
  path.join(uscita, "vo-timing.json"),
  JSON.stringify({ fps: FPS, totalFrames, totalSeconds: +(totalFrames / FPS).toFixed(3), voice: `voicebox:${nomeProfilo}`, model: "kokoro", estimated: false, words_estimated: true, scenes, words: allWords }, null, 2),
);
const I = loudness(path.join(uscita, "vo.mp3"));
console.log(`totale ${totalFrames} frame = ${(totalFrames / FPS).toFixed(2)}s · ${allWords.length} parole · voce "${nomeProfilo}" · ${I == null ? "?" : I.toFixed(1)} LUFS`);
scenes.forEach((s) => console.log(s.id, s.startFrame, s.durationInFrames, (s.durationInFrames / FPS).toFixed(2) + "s", s.text));
