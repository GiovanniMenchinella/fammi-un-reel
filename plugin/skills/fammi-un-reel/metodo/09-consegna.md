# Passo 9 · Consegna

**Chi:** tu, l'agente principale, insieme all'utente.

1. Apri il video finale per l'utente (`open` su Mac, `xdg-open` su Linux).
2. Riassunto in massimo 8 righe: l'idea, gli esiti dei controlli, i difetti veri rimasti.
3. Proponi di caricarlo su Potrai (server `potrai`). Col sì dell'utente:
   - il post: uno nuovo con `crea_bozza_post` (campagna della risorsa scelta per l'invito, un titolo; il copione
     NON si manda, perché il video c'è già: il testo lo scrive la trascrizione) oppure uno suo che c'è già
     (`i_miei_post`);
   - `prepara_caricamento` (post_id, nome del file, peso in byte), poi il file con
     `curl -sS -L -X PUT -H "Content-Type: video/mp4" --data-binary @"<video>" "<indirizzo>"` senza mostrare
     l'indirizzo, poi `conferma_caricamento` (post_id, file, durata in secondi da `ffprobe`);
   - `trascrivi_video`, poi `apri_post` e segui il suo `prossimo_passo` un passo alla volta;
   - la didascalia chiude con Commenta "PAROLA" (la parola di `<PROG>/PAROLA.txt`, FRA VIRGOLETTE) e l'automazione
     della risorsa si collega con `usa_automazione_pronta`.
4. **Ok finale**: mostra all'utente come esce il post (testo, didascalia, pagine, data) e chiedi il suo sì scritto.
   Solo dopo quel sì `manda_in_approvazione`. Mai pubblicare direttamente.
5. Se in `~/.fammi-un-reel/pezzi/<STILE>/ELENCO.md` ci sono pezzi nuovi non ancora segnati «inviato», mandali con
   `invia_pezzi` (codice come testo) e segnali «inviato».
