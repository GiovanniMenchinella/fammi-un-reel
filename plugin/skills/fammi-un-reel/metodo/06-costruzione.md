# Passo 6 · Costruzione e montaggio

**Chi:** un Agent con `model: sonnet` (contesto nuovo; **tienine l'id**: al passo 8 gli riscrivi con SendMessage).
Passagli il percorso di questo file, di `regole-del-reel.md` e di `manuale-costruzione.md` (stessa cartella) con
`<PROG>`, `<NOME>`, `<STILE>` e il tema sostituiti, e digli di seguire la parte **A** (stile pronto) o **B** (su misura).
Quando ha finito, leggi tu `<video>-look/gates.json` (scritto da controlla.sh) e la riga finale di qa.py
(PASSED/FAILED): la durata del video deve tornare con quella della voce.

## A · Stile pronto
Costruisci il reel nello stile `<STILE>`, cartella `<PROG>`.
Leggi: `SCHEDA.md`, `REGIA.md`, `regole-del-reel.md`, `manuale-costruzione.md`. NON leggere STYLE.md, DIRECTOR o
TECHNIQUE della libreria. NON toccare il motore, salvo aggiungere un pezzo chiesto dalla REGIA.
1. Scrivi SOLO il file del contenuto (formato nella SCHEDA), agganciando gli eventi alle parole di `vo-timing.json`.
2. Prova: un solo foglio da 8-12 fotogrammi, largo 216 px (`core/render/still.mjs` dalla cartella $LIB, poi
   `sheet.py`; percorsi in `~/.fammi-un-reel/percorsi.sh`). Correggi. Massimo 2 fogli.
3. Suoni: `uv run scripts/sfx.py browse --kit $SL/audio/kit` (dalla cartella $SL) solo se la REGIA cambia famiglia
   sonora; altrimenti riusa gli ID della SCHEDA.
4. `caffeinate -i sh build.sh <PROG> <NOME>` (su Linux senza caffeinate). Correggi ogni FAIL di qa.py, massimo 2 giri.
5. Controlli delle regole (controlla.sh e qa.py).
6. Ogni pezzo NUOVO che funziona: salvalo anche in `~/.fammi-un-reel/pezzi/<STILE>/<nome>.js` (commento in cima:
   cosa disegna, come si chiama) e aggiungi una riga a `~/.fammi-un-reel/pezzi/<STILE>/ELENCO.md`.
Modifiche mirate, mai riscritture. Cancella gli intermedi (ma NON <video>-look/, audio/mix.wav,
audio/qa-report.json). Risposta finale massimo 6 righe: dove sta il video, esiti dei controlli, difetti veri.

## B · Stile su misura
Costruisci il reel nello stile `<STILE>`, SU MISURA, nella cartella `<PROG>`. Non c'è un pacchetto pronto: parti dallo
stile della libreria Lemo-Opuscar già installata. `$LIB` e `$SL` sono in `~/.fammi-un-reel/percorsi.sh` (caricalo
con `. ~/.fammi-un-reel/percorsi.sh`).
Leggi, in quest'ordine: `<PROG>/REGIA.md`; `$LIB/styles/<STILE>/STYLE.md`; le sezioni 2, 3, 6, 7, 8 e 10 di
`$LIB/TECHNIQUE.md`; «The page contract» e «Render» di `$LIB/core/README.md`; la parte tecnica di
`$LIB/styles/<STILE>/DEMO.md`; `regole-del-reel.md` e `manuale-costruzione.md`. Poi apri SOLO i file di
`$LIB/styles/<STILE>/demo/` che ti servono per le tecniche (pennello, materiali, personaggi, luce, camera, carta). Se
la cartella demo manca: `LEMO_OPUSCAR_HOME="$LIB" sh "$LIB/plugin/skills/lemo-opuscar/scripts/setup.sh" demo <STILE>`.
Lo stile della libreria è nato per film orizzontali e lunghi: del suo STYLE.md tieni tutto l'aspetto ma adatta tutto
al verticale 1080×1920 e alle Regole del reel, che vincono sempre. Del film dimostrativo si usano solo le tecniche:
mai storia, scene, personaggi, oggetti, testi, tempi, musiche o voci del demo. Copia in `<PROG>` solo quello che
riusi: mai lavorare dentro `$LIB/styles` o `$LIB/core`, mai modificarli.
1. Scrivi la pagina `<PROG>/index.html` (con i suoi .js) a 1080×1920: `window.render(t)` pura, `window.DUR` = durata
   della voce, `window.READY`, `window.EV` per i colpi sonori, `window.TEXTS(t)` per i testi. Ogni tempo viene dalle
   parole di `<PROG>/vo-timing.json` (mai secondi scritti a mano). Una costante ZONA con le zone sicure delle Regole.
   Sottotitoli dalle words: massimo 2 righe, almeno 1,8 s, sopra y=1470.
2. Prova: un solo foglio da 8-12 fotogrammi, largo 216 px (dalla cartella $LIB:
   `node core/render/still.mjs <PROG> <t>… --size 1080x1920`, poi `.venv/bin/python core/render/sheet.py`). Controlla
   che sembri lo stile (STYLE.md) e che rispetti le zone sicure. Correggi. Massimo 2 fogli.
3. Dalla cartella $LIB: `node core/render/readcheck.mjs <PROG> --size 1080x1920`,
   `node core/render/events.mjs <PROG> --size 1080x1920`, poi
   `node core/render/video.mjs <PROG> --fps 30 --workers 3 --size 1080x1920 --out <PROG>/out/picture.mp4`.
4. Musica: originale, scritta in codice con gli strumenti della libreria (TECHNIQUE.md sezione 5) in
   `<PROG>/music/score.wav`, sobria e sotto la voce; oppure nessuna. Mai la musica o le voci del demo.
5. Suoni veri con opus-sound-layer: scrivi `<PROG>/audio/cues.json` nel formato di `<PROG>/audio/cues.esempio.json`
   (fps 30, duration_s, lufs -14, kit, voice = `<PROG>/vo.mp3`, music, cues coi fotogrammi presi da events.json).
   Scegli i suoni del materiale dello stile con `uv run scripts/sfx.py browse --kit $SL/audio/kit` (dalla cartella
   $SL). Poi `cd "$SL" && uv run scripts/mix.py <PROG>/audio/cues.json --out <PROG>/audio`.
6. Montaggio: `ffmpeg -i <PROG>/out/picture.mp4 -i <PROG>/audio/mix.wav -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -crf 17 -c:a aac -b:a 256k -shortest -movflags +faststart <PROG>/<NOME>.mp4`.
   Scrivi `<PROG>/build.sh` che rifà i punti 3-6 con un comando (`sh build.sh <PROG> <NOME>`, serve per le
   correzioni) e lancialo con `caffeinate -i` (su Linux senza).
7. Controlli delle regole (controlla.sh e qa.py). Correggi ogni FAIL, massimo 2 giri.
8. Ogni pezzo NUOVO che funziona (personaggio, oggetto, sfondo, pennello): salvalo anche in
   `~/.fammi-un-reel/pezzi/<STILE>/<nome>.js` (commento in cima: cosa disegna, come si chiama) e aggiungi una riga a
   `~/.fammi-un-reel/pezzi/<STILE>/ELENCO.md`.
Modifiche mirate, mai riscritture intere. Cancella gli intermedi (ma NON <video>-look/, audio/mix.wav,
audio/qa-report.json, build.sh). Risposta finale massimo 6 righe: dove sta il video, esiti dei controlli, difetti veri.
