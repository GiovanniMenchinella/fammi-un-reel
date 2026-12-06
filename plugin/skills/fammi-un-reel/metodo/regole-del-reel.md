# Regole del reel (valgono per tutto il lavoro e per ogni agente)

Formato 1080×1920, durata = voce (`totalSeconds` di `<PROG>/vo-timing.json`). Lingua del copione, forma "tu". Tutto
disegnato in codice.

**Divieti:** niente marchi, persone reali, aziende; niente numeri o dati non detti nella voce; niente emoji;
interfacce di programmi mai inventate (solo registrazioni vere).

**Zone sicure:** composizione CENTRATA su x=540, margini simmetrici 80-90 px. Libere solo: fascia alta ~250 px,
fascia bassa ~450 px (y>1470), angolo in basso a destra delle icone (x>900, y>950). Solo gli elementi nella metà
bassa schivano quell'angolo. Titoli e soggetti restano centrati: mai spostare tutto a sinistra.

**Movimento:** mai un quadro fermo. Camera sempre in lieve movimento (spinta o scorrimento), parallasse dove lo stile
lo permette, personaggi che respirano e gesticolano sulle parole, elementi che entrano scaglionati sulle parole.
- `swiss-motion` (stile piatto): tratto fermo più lungo ≤ 1,3 s.
- `risograph` e `ink-wash` (stili illustrati): movimento medio fra 4,4 e 9,8 (fascia dei film fatti a mano).
- Stili su misura: se lo stile è piatto o grafico (lo dice STYLE.md) tratto fermo più lungo ≤ 1,3 s; se è
  illustrato, dipinto, materico o 3D movimento medio fra 4,4 e 9,8.
Nessun fotogramma fermo lungo: mai più di 3 fotogrammi uguali di fila.

**Inquadrature:** alterna primi piani, mezze figure, dettagli; campo largo solo dove serve. Mai la stessa
inquadratura due volte di fila. Nessun elemento decorativo in ogni scena.

**Testo:** leggibile sul telefono, parola chiave grande, mai sotto 44 px. Sottotitoli ≥ 1,8 s a schermo. Il
protagonista occupa ≥ 60% della larghezza utile. Nessun quadro quasi vuoto.

**Suono:** suoni veri CC0 con opus-sound-layer (mai sintetizzati), una famiglia sonora per film, cue dai tempi del
film, musica ~10 dB sotto la voce, un momento forte con silenzio prima, −14 LUFS.

**Qualità (motionmaxxing):** la regia legge `motionmaxxing/references/judgment.md` e `slop.md` per l'idea e i
divieti, la revisione usa i suoi controlli e i suoi occhi esterni (skill `motionmaxxing` nello stesso plugin). Se una
sua regola contrasta con lo stile scelto o con queste regole, vincono lo stile scelto e queste regole.

**Controlli prima di consegnare:** `bash ~/.fammi-un-reel/controlla.sh <video> <secondi> --audio` (G0, G2, G3,
volume) e `. ~/.fammi-un-reel/percorsi.sh && cd "$SL" && uv run scripts/qa.py <video> --audio <PROG>/audio`.
