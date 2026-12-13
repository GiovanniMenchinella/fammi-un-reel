# motionmaxxing per i creator di Potrai

Questa è la skill motionmaxxing di Tejas Makwana (https://github.com/Tejashmakwana/motionmaxxing, Apache 2.0),
copiata nel plugin `fammi-un-reel` di Potrai. Le uniche modifiche di Potrai sono questo file e le righe in cima a
`SKILL.md` che lo richiamano. Tolti rispetto all'originale: `docs/` (pagina e video dimostrativi), `README.md`,
`install.sh` e `.gitignore`, che non servono a far funzionare la skill. `LICENSE` e `NOTICE` sono quelli originali.

Rispondi nella lingua dell'utente, con parole semplici.

## Chi la usa
Creator che fanno reel e short **verticali 9:16 (1080×1920, 30 fps)** per Potrai: promo, video di lancio, video che
mostrano un prodotto, e come metro di qualità per ogni reel di `fammi-un-reel`. Dove la skill dice 1920×1080, qui è
sempre 1080×1920: composizione centrata e zone sicure di `../fammi-un-reel/metodo/regole-del-reel.md`.

## Regole Potrai: PREVALGONO su tutto ciò che dice la skill
1. **Chiusura obbligatoria con `Commenta "PAROLA"`**, con la parola FRA VIRGOLETTE, presa dalla risorsa del creator
   (`le_mie_risorse` del server `potrai`; mai promettere una risorsa che non c'è). Detta dalla voce e scritta a
   schermo. NON è un «web-footer ending» (Never ship 10) e non si toglie: si tiene corta e viva (il gate G3
   sull'ultima inquadratura ferma ≤ 1,4 s resta valido), niente logo + slogan + bottone + indirizzo intorno.
2. **Testo a schermo al centro** per i video brevi (x = 540, margini simmetrici), anche quando la skill
   sconsiglia le frasi centrate: sul telefono vince il centro. Mai sotto 44 px.
3. **Niente numeri inventati**: solo numeri detti dal creator o presenti nella sua risorsa. Niente dati, prove o
   recensioni finte.
4. **Niente nomi di modelli AI o fornitori** (a schermo, nella voce, nei testi): si parla del risultato.
5. **Voce con la chiave ElevenLabs del creator**: è in `~/.fammi-un-reel/chiavi.env` (`ELEVENLABS_API_KEY=…`,
   facoltativo `VOCE_ID=…`). Prima di `scripts/voice.py` caricala nell'ambiente, senza mai stamparla:
   `set -a; . ~/.fammi-un-reel/chiavi.env; set +a` (oppure la variabile `ELEVENLABS_API_KEY` già impostata dal
   creator). Mai scriverla nei progetti o nei file `.env` della cartella del film. Senza chiave: niente voce, dillo
   in una riga (o una registrazione del creator). **Copione in inglese**: voce gratis sul computer del creator con
   Voicebox, `node ../fammi-un-reel/scripts/voce-gratis.mjs <copione.txt> <cartella> [--voce Nome]` (una frase per
   riga; scrive `vo.mp3`, `vo/SNN.wav` a -16 LUFS e i tempi delle parole in `vo-timing.json`), niente chiave.
6. **Immagini generate (`scripts/imagegen.py`) solo se il creator lo chiede.** Di base tutto è fatto in codice.
7. **Niente marchi, persone reali o aziende** che non siano del creator; interfacce mai inventate.
8. **Consegna con gli strumenti di Potrai** (server `potrai`), come al passo 9 di `fammi-un-reel`
   (`../fammi-un-reel/metodo/09-consegna.md`): bozza del post, `prepara_caricamento`, caricamento del file,
   `conferma_caricamento`, poi `manda_in_approvazione` **solo col sì scritto del creator**. Mai pubblicare
   direttamente.

## Rapporto con fammi-un-reel
- Per un reel di `fammi-un-reel`: lo **stile scelto dal catalogo** decide l'aspetto (colori, segno, materiali,
  camera). Se una regola di motionmaxxing contrasta con lo stile scelto o con le regole Potrai, **vincono lo stile
  scelto e le regole Potrai**. Da motionmaxxing si prendono il giudizio (`references/judgment.md`), i divieti
  (`references/slop.md`) e i controlli onesti (`scripts/look.py`, occhi esterni).
- Per un promo o un video di lancio fatto direttamente con questa skill: si segue `SKILL.md` adattato al verticale
  e alle regole sopra; il `NOTE.md` si scrive in italiano.
- `SKILL` nei comandi = la cartella di questo file.
