#!/bin/sh
# Crea il progetto di un reel da un PACCHETTO DI STILE (o, per gli stili su misura, dallo stile della libreria Lemo-Opuscar) + voce.
#   sh nuovo-reel.sh <stile> <nome> <copione.txt> [--voce <voice_id>] [--modello <model_id>] [--voce-da <cartella>] [--lingua en]
# Copione: una frase per riga (ogni riga = una battuta della voce).
# Voce: ElevenLabs con la TUA chiave (ELEVENLABS_API_KEY nell'ambiente o in ~/.fammi-un-reel/chiavi.env, mai stampata).
#   --lingua en: copione in INGLESE -> voce GRATIS sul tuo computer con Voicebox + Kokoro (voce-gratis.mjs), niente chiave.
#     Con --lingua en, --voce e' il nome di una voce inglese (es. Heart, Adam, Michael; elenco: node voce-gratis.mjs --voci).
#   --voce-da <cartella>: usa vo.mp3 + vo-timing.json gia' fatti (per esempio una tua registrazione allineata).
# Uscita: $REEL_DIR/<nome>/  (predefinito ~/Downloads/reel/<nome>/)
set -e
QUI=$(cd "$(dirname "$0")" && pwd); SKILL=$(cd "$QUI/.." && pwd)
CONF="$HOME/.fammi-un-reel"
[ -f "$CONF/percorsi.sh" ] || { echo "Prima l'installazione: sh \"$QUI/setup.sh\""; exit 1; }
. "$CONF/percorsi.sh"
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"
[ $# -ge 3 ] || { echo "uso: nuovo-reel.sh <stile> <nome> <copione.txt> [--voce id] [--modello id] [--voce-da dir] [--lingua en]"; exit 1; }
STILE=$1; NOME=$2; COPIONE=$3; shift 3
VOCE_DA=""; VOCE=""; MODELLO="eleven_multilingual_v2"; LINGUA=""
while [ $# -gt 0 ]; do case "$1" in --voce-da) VOCE_DA=$2; shift 2;; --voce) VOCE=$2; shift 2;; --modello) MODELLO=$2; shift 2;; --lingua) LINGUA=$2; shift 2;; *) shift;; esac; done
case "$STILE" in ''|*[!a-z0-9-]*) echo "nome di stile non valido: $STILE"; exit 1;; esac
PACK="$SKILL/pacchetti/$STILE"
[ -f "$PACK/SCHEDA.md" ] || PACK="$CONF/pacchetti/$STILE"   # pacchetti fatti da te
SU_MISURA=""
if [ ! -f "$PACK/SCHEDA.md" ]; then
  # stile SU MISURA: niente pacchetto, si parte dallo stile della libreria Lemo-Opuscar (STYLE.md + codice dimostrativo)
  [ -f "$LIB/styles/$STILE/STYLE.md" ] || { echo "Lo stile '$STILE' non c'e' ne' fra i pacchetti ne' nella libreria ($LIB/styles). Rilancia setup.sh o controlla il nome nel catalogo."; exit 2; }
  SU_MISURA=1
fi
PROG="$REEL_DIR/$NOME"
[ -e "$PROG" ] && { echo "esiste gia': $PROG"; exit 1; }
if [ -n "$SU_MISURA" ]; then
  # solo il codice dimostrativo di QUESTO stile (circa 1 MB), non tutti i demo; i film dimostrativi non si scaricano
  [ -d "$LIB/styles/$STILE/demo" ] || LEMO_OPUSCAR_HOME="$LIB" sh "$LIB/plugin/skills/lemo-opuscar/scripts/setup.sh" demo "$STILE" >/dev/null
  [ -d "$LIB/styles/$STILE/demo" ] || echo "! codice dimostrativo di $STILE non scaricato (offline?): si lavora col solo STYLE.md"
  mkdir -p "$PROG/audio"; cp "$COPIONE" "$PROG/COPIONE.txt"; echo "$STILE" > "$PROG/STILE.txt"
  cp "$SKILL/pacchetti/risograph/audio/cues.ref.json" "$PROG/audio/cues.esempio.json"   # formato dei suoni per mix.py
else
  mkdir -p "$PROG"; cp -R "$PACK/." "$PROG/"; cp "$COPIONE" "$PROG/COPIONE.txt"
fi

if [ -n "$VOCE_DA" ]; then
  cp "$VOCE_DA/vo.mp3" "$VOCE_DA/vo-timing.json" "$PROG/"
elif [ "$LINGUA" = en ]; then
  # copione inglese: voce gratis sul computer (Voicebox + Kokoro), stessi file e stessi tempi della voce ElevenLabs
  W="$PROG/.voce"; mkdir -p "$W"
  node "$QUI/voce-gratis.mjs" "$COPIONE" "$W" ${VOCE:+--voce "$VOCE"} || { rm -rf "$PROG"; exit 1; }
  cp "$W/vo-timing.json" "$W/vo.mp3" "$PROG/"
else
  # chiave e voce: ambiente, poi chiavi.env (la chiave non viene mai scritta nel progetto)
  [ -f "$CONF/chiavi.env" ] && { set -a; . "$CONF/chiavi.env"; set +a; }
  [ -n "$ELEVENLABS_API_KEY" ] || { echo "✗ manca ELEVENLABS_API_KEY (mettila in $CONF/chiavi.env) oppure usa --voce-da"; rm -rf "$PROG"; exit 1; }
  VOCE=${VOCE:-${VOCE_ID:-JBFqnCBsd6RMkjVDRZzb}}   # predefinita: voce standard di ElevenLabs, disponibile su ogni account
  W="$PROG/.voce"; mkdir -p "$W/src/v"
  python3 - "$COPIONE" "$VOCE" "$MODELLO" "$W/src/v/script.json" <<'PY'
import json, sys
righe = [r.strip() for r in open(sys.argv[1], encoding="utf-8") if r.strip()]
n = len(righe)
json.dump({"voice": sys.argv[2], "model": sys.argv[3], "fps": 30,
           "settings": {"stability": 0.5, "similarity_boost": 0.8},
           "lines": [{"id": f"S{i+1:02d}", "label": t[:40], "text": t, "lead": 0.25 if i == 0 else 0.1,
                      "tail": 1.4 if i == n - 1 else 0.18} for i, t in enumerate(righe)]},
          open(sys.argv[4], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
PY
  (cd "$W" && ELEVENLABS_API_KEY="$ELEVENLABS_API_KEY" node "$QUI/vo.mjs" --slug v)
  cp "$W/src/v/vo-timing.json" "$PROG/"; cp "$W/public/v/vo.mp3" "$PROG/"
fi
echo "progetto: $PROG${SU_MISURA:+ (stile su misura: $LIB/styles/$STILE)}"
python3 -c "import json,sys;d=json.load(open(sys.argv[1]));print('voce: %.1f s, %d frasi, %d parole' % (d['totalSeconds'], len(d['scenes']), len(d['words'])))" "$PROG/vo-timing.json"
