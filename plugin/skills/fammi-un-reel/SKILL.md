---
name: fammi-un-reel
description: Produce un reel/short/pubblicità verticale 1080×1920 fatto interamente in codice, in uno dei 99 stili della libreria Lemo-Opuscar (3 pronti: risografia, Swiss motion, inchiostro; 96 su misura), col metodo Potrai tutto dentro il plugin (idea, gancio e copione col metodo completo di Kallaway della skill short-virali, poi stile, voce, regia, costruzione, revisione e consegna), voce con la chiave ElevenLabs dell'utente (copioni in inglese: voce gratis sul suo computer con Voicebox), suoni veri CC0 sul fotogramma esatto e controlli automatici prima di consegnare. Usala ogni volta che l'utente dice "fammi un reel", "reel animato", "video animato", "short in stile X", "pubblicità animata", "motion graphic", "rifai questo copione in stile …", anche senza nominare la skill, e quando dice "installa fammi-un-reel". NON per tagliare clip da video lunghi né per video generati con l'AI.
---

# Fammi un reel

Rispondi nella lingua dell'utente, con parole semplici. Le scelte (idea, gancio, copione, stile) le fa l'utente: fai
le domande che servono, il resto deducilo.
`<SKILL>` = la cartella di questo file. Il metodo intero sta in `<SKILL>/metodo/`, un file per passo: leggi ogni file
quando arrivi a quel passo, non prima. Il server `potrai` (MCP) serve solo per i dati e il Posting: `chi_sono`,
`le_mie_risorse`, `usa_automazione_pronta`, `apri_copione`, `crea_bozza_post`, `carica_file`,
`prepara_caricamento` / `conferma_caricamento`, `trascrivi_video`, `apri_post`, `invia_pezzi`, `manda_in_approvazione`.

## Prima volta (e dopo ogni aggiornamento del plugin)
1. `sh <SKILL>/scripts/setup.sh`: controlla Node 20+, ffmpeg 7+, uv, Python e git, scarica le librerie pubbliche
   (Lemo-Opuscar con lo STYLE.md di tutti gli stili, opus-sound-layer; motionmaxxing è già nel plugin) e scrive
   `~/.fammi-un-reel/percorsi.sh`. La prima volta ci mette 10-20 minuti e usa circa 1,5 GB. Lancialo in background e
   intanto mostra all'utente il catalogo degli stili (`open <SKILL>/catalogo/index.html`) e parti col copione. Se
   mancano strumenti di sistema, mostra il comando (`brew install …` su Mac) e chiedi prima di installarli.
2. Voce: chiave ElevenLabs dell'utente in `~/.fammi-un-reel/chiavi.env` (`ELEVENLABS_API_KEY=…`, facoltativo
   `VOCE_ID=…` per la sua voce, anche clonata). Fattela incollare e scrivila tu nel file: non stamparla mai e non
   metterla nei progetti. Senza chiave: una sua registrazione con `--voce-da`.
   **Copioni in inglese**: voce GRATIS sul suo computer con Voicebox (niente chiave): `nuovo-reel.sh … --lingua en`,
   dettagli al passo 4. Non serve prepararla prima: lo script la avvia, scarica la voce e spiega cosa fare se manca.
3. Server Potrai: se le funzioni `potrai` non rispondono, l'utente deve accedere col suo account Potrai (`/mcp`, poi
   «potrai»).

## I passi (in ordine, nessuno saltato)
| # | Passo | Chi lo fa | File |
|---|---|---|---|
| 1-3 | Idea → Gancio (l'utente sceglie fra 5) → Copione e invito finale (l'utente approva) | tu con l'utente | `metodo/01-03-idea-gancio-copione.md` + skill `short-virali` |
| 4 | Stile (l'utente sceglie dal catalogo) e voce | tu con l'utente | `metodo/04-stile-e-voce.md` |
| 5 | Regia | Agent opus, contesto nuovo | `metodo/05-regia.md` |
| 6 | Costruzione e montaggio | Agent sonnet, contesto nuovo (tienine l'id) | `metodo/06-costruzione.md` |
| 7 | Revisione | Agent opus NUOVO | `metodo/07-revisione.md` |
| 8 | Correzioni (un giro; si salta se non ci sono correzioni alte o medie) | lo stesso Agent sonnet | `metodo/08-correzioni.md` |
| 9 | Consegna | tu con l'utente | `metodo/09-consegna.md` |

Valgono sempre: `metodo/regole-del-reel.md` (formato, zone sicure, movimento, testo, suono, controlli). Gli agenti
leggono anche `metodo/manuale-regia.md` (regia) e `metodo/manuale-costruzione.md` (costruzione). Regia e revisione
usano anche giudizio, divieti e controlli della skill `motionmaxxing` (`<SKILL>/../motionmaxxing/`, leggi prima il
suo `POTRAI.md`): se contrasta con lo stile scelto o con le regole Potrai, vincono lo stile e le regole Potrai.
Obiettivo: un reel che ferma lo scroll, con una sola idea visiva forte, pulito e leggibile sul telefono.

## Flusso veloce
- Passi 1-4: le scelte dell'utente si raccolgono il più possibile in pochi messaggi (domande tutte insieme, opzioni
  numerate). I punti in cui ci si ferma ad aspettare sono: scelta dell'idea, scelta del gancio, **ok del copione**,
  scelta dello stile, ok della voce.
- Passi 5-8: si va avanti da soli, senza fermarsi, fino al video finito.
- Passo 9: **ok finale** dell'utente prima di `manda_in_approvazione`.
- **Se il video lo registra il creator**: ci si ferma dopo il copione e si crea il post con `crea_bozza_post` (vedi
  `metodo/01-03-idea-gancio-copione.md`).

## Regole che non cambiano mai
- Invito finale: «Commenta "PAROLA"» con la parola **fra virgolette**, legata alla risorsa gratis scelta con
  `le_mie_risorse`. Mai promettere una risorsa che non c'è.
- Mai inventare numeri, clienti o risultati. Niente marchi di altri.
- Copione mostrato per parti, riga per riga, con «TESTO A SCHERMO» e «IMMAGINE».
- Mai pubblicare direttamente: solo `manda_in_approvazione`, col sì scritto dell'utente.

Se Agent non è disponibile, fai tu ogni passo, rileggendo solo i file che il passo indica.

## Dopo il reel
Il reel è dell'utente: può chiederti di cambiarlo come vuole (colori, tempi, scritte) anche fuori dai passi. I pezzi
nuovi vanno in `~/.fammi-un-reel/pezzi/<stile>/`, gli stili suoi in `~/.fammi-un-reel/pacchetti/<stile>/`: mai dentro
la cartella del plugin, che gli aggiornamenti sovrascrivono.

## Regole di risparmio (valgono per ogni agente)
- Modifiche mirate (Edit), mai riscrivere file interi del motore.
- Fogli dei fotogrammi: 1 per giro, 8-12 fotogrammi, larghezza 216 px.
- Stili pronti: non leggere STYLE.md / DIRECTOR / TECHNIQUE della libreria, basta la SCHEDA del pacchetto. Stili su
  misura: leggi solo le parti che il passo indica.
- Lavori meccanici (cue suoni, sottotitoli, controlli) = script del pacchetto, non ragionamento.
