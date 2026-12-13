# fammi-un-reel

Reel e pubblicità verticali (1080×1920) **animati e fatti interamente in codice**, in tanti stili diversi.
Scrivi a Claude Code «fammi un reel su …»: insieme scegliete idea, gancio, copione e stile, poi la tua Claude disegna le scene,
mette voce, musica e suoni e ti consegna il video.

Il metodo è tutto dentro il plugin: idea, gancio e copione col metodo completo di Kallaway (skill `short-virali`, che puoi usare
anche da sola per i video che registri tu: «scrivimi il copione di un reel su …»), poi stile, voce, regia, costruzione,
revisione e consegna, con il giudizio e i controlli della skill `motionmaxxing` (vedi sotto). Il server di Potrai serve solo
per le risorse gratis e per il Posting.

Tutto gira sul tuo computer, con il tuo abbonamento Claude. Non serve una scheda video.

## Cosa serve

- **Claude Code** installato: [claude.com/claude-code](https://claude.com/claude-code)
- **Un abbonamento Claude** (Pro o Max) con cui accedi a Claude Code
- **Un account Potrai**: serve per le risorse gratis dell'invito finale e per mandare il video nel Posting (il metodo per fare il reel è tutto dentro il plugin)
- **Facoltativo: una chiave [ElevenLabs](https://elevenlabs.io)** per la voce in italiano (anche la tua voce clonata). Senza chiave puoi usare una tua registrazione.
- **Per i reel in inglese: [Voicebox](https://voicebox.sh)**, gratis, fa la voce sul tuo computer (vedi «Voce inglese gratis» qui sotto).
- Programmi sul computer: Node 20+, ffmpeg 7+, Python 3.11+, uv, git.
  Su Mac: `brew install git node ffmpeg uv python@3.12` (se non li hai, Claude te lo dice e ti chiede prima di installarli)
- Circa 1,5 GB liberi

## Installazione (2 minuti)

Apri Claude Code e scrivi questi due comandi, uno alla volta:

```
/plugin marketplace add GiovanniMenchinella/fammi-un-reel
```

```
/plugin install fammi-un-reel@potrai
```

Poi chiudi Claude Code e riaprilo.

Preferisci il terminale? Stessa cosa:

```sh
claude plugin marketplace add GiovanniMenchinella/fammi-un-reel
claude plugin install fammi-un-reel@potrai
```

## Collega il tuo account Potrai

Il plugin si collega da solo al server di Potrai (`https://clip.potrai.com/api/mcp`). La prima volta devi solo accedere:

1. In Claude Code scrivi `/mcp`
2. Scegli quello che si chiama **potrai** (può comparire come `plugin:fammi-un-reel:potrai`) e poi **Authenticate**
3. Si apre il browser: entra col tuo account da creator di Potrai (lo stesso di clip.potrai.com) e conferma

Se l'avevi già collegato prima (al vecchio indirizzo app.potrai.com): aggiorna il plugin con
`claude plugin update fammi-un-reel@potrai` e rifai **Authenticate** da `/mcp`: il vecchio collegamento non funziona più.

## Primo comando

In Claude Code, in una cartella qualsiasi, scrivi:

> installa fammi-un-reel

La prima volta scarica quello che serve (10-20 minuti). Intanto ti mostra gli stili e ti chiede la chiave della voce:
viene salvata solo sul tuo computer, in `~/.fammi-un-reel/chiavi.env`, e non viene mai mostrata.

Poi chiedi il tuo reel:

> Fammi un reel in stile risografia su perché i clienti dicono «ci devo pensare».

> Fammi una pubblicità di 30 secondi in stile Swiss per il mio corso di ceramica.

Stili: **99**, tutti nel catalogo che si apre all'inizio.
- **Pronti** (collaudati): `risograph`, `swiss-motion`, `ink-wash`.
- **Su misura** (gli altri 96 della libreria Lemo-Opuscar): la tua Claude costruisce il reel partendo dallo stile della libreria.
  Ci vuole più tempo, consuma di più il tuo abbonamento Claude e il risultato è meno sicuro.

## Voce inglese gratis (sul tuo computer)

Dalla versione 0.6.0, se il copione è **in inglese** la voce si fa **gratis sul tuo computer** con
[Voicebox](https://voicebox.sh) (open source, MIT) e la voce Kokoro (uso commerciale permesso). Niente chiave, niente costi,
non serve una scheda video. I copioni in italiano continuano con ElevenLabs come prima.

1. Una volta sola: vai su [voicebox.sh](https://voicebox.sh) (oppure
   [github.com/jamiepine/voicebox/releases](https://github.com/jamiepine/voicebox/releases)) e scarica la versione per il
   tuo computer: **Mac con chip Apple** (M1, M2, M3, M4…) il file `.dmg`, trascina Voicebox in Applicazioni; **Windows** il
   file `.msi`. Aprilo una volta.
2. Fai il tuo reel in inglese come sempre. La prima volta la tua Claude apre Voicebox da sola, scarica la voce (circa 350 MB)
   e crea la voce «Potrai Teacher» (donna, americana).
3. Vuoi un'altra voce (uomo, accento inglese…)? Chiedilo: «usa una voce maschile». Elenco:
   `node <plugin>/skills/fammi-un-reel/scripts/voce-gratis.mjs --voci`.

## Dove trovo il video

Nella cartella **Download → reel → nome del reel** (`~/Downloads/reel/<nome>/`).

Per mandarlo nella tua area Potrai, pronto da programmare, scrivi:

```
/fammi-un-reel:carica-su-potrai
```

Insieme al video vengono inviati i pezzi nuovi che la tua Claude ha disegnato: li valutiamo e i migliori entrano negli aggiornamenti per tutti.

## motionmaxxing: qualità da motion designer in ogni video

Dalla versione 0.5.0 il plugin contiene anche la skill **motionmaxxing** di Tejas Makwana
([github.com/Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing), Apache 2.0): il giudizio di un
motion designer esperto (un'idea che appartiene solo a quel prodotto, una scena che causa la successiva, un solo punto forte
per quadro), la lista dei cliché da non fare mai e controlli onesti sul video finito.

- **In ogni reel**: la regia legge il suo giudizio e i suoi divieti per trovare l'idea, la revisione usa i suoi controlli e i
  suoi «occhi esterni». Non devi fare niente: succede da solo.
- **Da sola**, per promo, video di lancio e video che mostrano un prodotto: «fammi un video di lancio per …», «fammi un promo
  del mio prodotto …».

Valgono sempre le regole di Potrai (verticale 9:16, testo al centro, chiusura con Commenta "PAROLA", niente numeri inventati,
la tua chiave della voce) e, nei reel, lo stile che hai scelto: se motionmaxxing dice altro, vincono loro.

## Trascrivere i video del Feed (Whisper sul tuo computer)

Instagram non dà al server di Potrai i reel con la musica protetta (basta una canzone sotto), quindi nel Feed restano senza testo.
Con il plugin li trascrive **il tuo computer**, con Whisper, e il testo va nel Feed per tutti.

1. Una volta sola: scrivi `/fammi-un-reel:prepara-trascrizioni`. Claude controlla cosa hai, ti dice cosa manca e, **solo col tuo sì**,
   installa ffmpeg, yt-dlp e Whisper (su Mac con chip Apple mlx-whisper, che è velocissimo; sugli altri computer, Windows compreso,
   faster-whisper). Modello large-v3-turbo (ottimo per l'italiano), small se il computer ha poca memoria. Poi fa una prova.
   Tutto va nella cartella `~/.fammi-un-reel/whisper` (per toglierlo basta cancellarla). Spazio: circa 3 GB (programmi + modello; con small circa 2 GB).
2. Quando vuoi: scrivi `/fammi-un-reel:trascrivi-feed`. Claude prende da Potrai l'elenco dei video del tuo Feed senza testo,
   scarica **solo l'audio** dai link pubblici, lo trascrive, manda il testo a Potrai e cancella l'audio.

Da sapere: lo scaricamento parte **dal tuo computer** (non usa il tuo account Instagram né i cookie del browser), piano: qualche
secondo fra un video e l'altro, al massimo 20 a giro, e si ferma al primo blocco di Instagram. Al massimo 50 testi al giorno.

## Aggiornare

```
/plugin marketplace update potrai
```

poi `/plugin update fammi-un-reel@potrai` e riapri Claude Code. Dopo l'aggiornamento la tua Claude rilancia da sola `setup.sh`.

oppure dal terminale:

```sh
claude plugin marketplace update potrai
claude plugin update fammi-un-reel@potrai
```

## Licenza e crediti

Il nostro lavoro è MIT (vedi [LICENSE](LICENSE)). Parti di codice e le librerie usate hanno le loro licenze e i loro autori:
vedi [CREDITS.md](CREDITS.md) e [NOTICE](NOTICE).
