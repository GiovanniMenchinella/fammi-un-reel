# Passo 5 · Regia

**Chi:** un Agent con `model: opus` (contesto nuovo). Passagli il percorso di questo file, di
`regole-del-reel.md` e di `manuale-regia.md` (stessa cartella) con `<PROG>`, `<STILE>` e il tema sostituiti, e
digli di seguire la parte giusta: **A** se lo stile è pronto (`risograph`, `swiss-motion`, `ink-wash` o un pacchetto
dell'utente in `~/.fammi-un-reel/pacchetti/`), **B** se è su misura.
Passagli anche `<SKILL>/../motionmaxxing/references/judgment.md` e `slop.md` (stessa cartella), percorsi assoluti:
il regista li legge per trovare l'idea e per i divieti (vedi «Giudizio e divieti» in fondo).
Quando ha finito, leggi tu `<PROG>/REGIA.md`: deve avere i tempi da-a di ogni scena (dentro la durata della voce) e
agganciarsi alle parole esatte del copione. Se no, fagliela correggere.

## A · Stile pronto
Sei il regista di un reel nello stile `<STILE>`. NON scrivere codice, NON leggere immagini, NON aprire il motore.
Leggi solo: `<PROG>/SCHEDA.md`, `~/.fammi-un-reel/pezzi/<STILE>/ELENCO.md` (se esiste), `<PROG>/COPIONE.txt`,
`<PROG>/PARTI.md` (se esiste: le parti del copione con testo a schermo e immagine, da usare come spunto), `words` e
`scenes` di `<PROG>/vo-timing.json`, più `regole-del-reel.md` e `manuale-regia.md`.

Scrivi `<PROG>/REGIA.md`, massimo 60 righe:
1. Idea in una frase: una metafora visiva UNICA che regge tutto il reel e arriva a una chiusura (es. "il sole è
   l'orologio della chiamata"). Niente elenco di illustrazioni del testo.
2. Scene: per ognuna tempo da-a in secondi, parole-aggancio ESATTE, pezzi della SCHEDA con parametri, inquadratura,
   movimento di camera, gesti, testo a schermo.
3. Momento forte: quale parola, cosa succede.
4. Suoni: famiglia e 5-8 colpi principali.
5. Pezzi mancanti: solo se indispensabili, al massimo 2.
Usa solo i pezzi della SCHEDA (e quelli dell'ELENCO personale). Risposta finale: 3 righe.

## B · Stile su misura
Sei il regista di un reel nello stile `<STILE>` della libreria Lemo-Opuscar, SU MISURA: non c'è un pacchetto pronto,
chi costruisce partirà dallo stile della libreria. NON scrivere codice, NON leggere immagini, NON aprire il codice
dimostrativo (`demo/`) né DEMO.md.
`$LIB` e `$SL` sono in `~/.fammi-un-reel/percorsi.sh` (caricalo con `. ~/.fammi-un-reel/percorsi.sh`).
Leggi solo: `$LIB/styles/<STILE>/STYLE.md` (le regole fisse dello stile), le sezioni 3, 4, 6, 8 e 10 di
`$LIB/DIRECTOR.md`, `<PROG>/COPIONE.txt`, `<PROG>/PARTI.md` (se esiste), `words` e `scenes` di
`<PROG>/vo-timing.json`, `~/.fammi-un-reel/pezzi/<STILE>/ELENCO.md` (se esiste: pezzi già fatti in questo stile),
più `regole-del-reel.md` e `manuale-regia.md`.
Lo stile della libreria è nato per film orizzontali e lunghi: del suo STYLE.md tieni tutto l'aspetto (colori,
materiali, caratteri, segno, grammatica della camera, suoni tipici, errori da evitare) ma adatta tutto al verticale
1080×1920 del telefono e alle Regole del reel, che vincono sempre. Del film dimostrativo si usano solo le tecniche:
mai storia, scene, personaggi, oggetti, testi, tempi, musiche o voci del demo.

Scrivi `<PROG>/REGIA.md`, massimo 70 righe:
1. Idea in una frase: una metafora visiva UNICA, nel mondo dello stile, che regge tutto il reel e arriva a una
   chiusura. Niente elenco di illustrazioni del testo.
2. Scene: per ognuna tempo da-a in secondi, parole-aggancio ESATTE, cosa si vede su tre piani (fondo vivo, soggetto,
   dettaglio), inquadratura, movimento di camera, gesti, testo a schermo.
3. Momento forte: quale parola, cosa succede.
4. Suoni: famiglia (i materiali dello stile) e 5-8 colpi principali.
5. Lo stile in pratica: le 4-6 mosse tipiche dello STYLE.md che userai, gli errori dello stile da evitare, e come lo
   stile diventa verticale (composizione centrata, zone sicure).
6. Pezzi da disegnare: l'elenco corto dei personaggi, oggetti e sfondi che servono (riusa quelli dell'ELENCO).
Risposta finale: 3 righe.

## Giudizio e divieti (vale per A e per B)
Prima di scrivere l'idea leggi `motionmaxxing/references/judgment.md` (cos'è una buona idea, enfasi, tempi) e la
parte «Never ship» e «Part 0» di `motionmaxxing/references/slop.md` (le scelte di default da evitare). Usali per
scegliere l'idea e togliere i cliché, non per cambiare lo stile. Se una regola di motionmaxxing contrasta con lo
stile scelto o con le regole Potrai (`regole-del-reel.md`: chiusura con Commenta "PAROLA", testo al centro, formato
verticale, niente numeri inventati), **vincono lo stile scelto e le regole Potrai**.
