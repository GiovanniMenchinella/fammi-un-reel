# Passi 1-3 · Idea, Gancio, Copione e invito finale

**Chi:** tu, l'agente principale, insieme all'utente: botta e risposta in chat (niente agenti).

Questi tre passi si fanno col **metodo completo di Kallaway**, che sta nella skill sorella `short-virali` di questo
plugin (`<SKILL>/../short-virali/`). Leggi il suo `SKILL.md`, poi `references/struttura-copione-9-parti.md` e, la
prima volta in questa conversazione, `references/metodo-completo.md`. Segui le sue fasi (brief, cancello dell'idea,
formato, gancio, corpo, chiusura e invito, revisione) e le sue **Regole di Potrai**, che vincono sempre.

In breve, cosa deve uscire da ogni passo (il dettaglio è nella skill `short-virali`):

## 1 · Idea
- Prima di tutto `chi_sono` (server `potrai`), poi `le_mie_risorse`: servono per il tema e per l'invito finale.
- Raccogli quello che manca con AL MASSIMO 3 domande in un solo messaggio (chi guarda, cosa vuole ottenere, di cosa
  vuole parlare). Quello che si deduce non si chiede: scrivi l'assunzione in una riga.
- Cancello dell'idea (tesi non ovvia con prova, pubblico abbastanza largo, motivo per condividere) e SCHEDA IDEA.
  Idea rossa → non andare avanti: 2 angoli diversi e rifai il cancello.
- Mostra l'idea in 3 righe (tesi, perché ferma lo scroll, frase atomica) e chiedi: va bene o cambiamo angolo?

## 2 · Gancio
- Formato scelto dal punto di partenza (se si parla di un prodotto, MAI lo spot: il prodotto è la risposta dentro
  un video che insegna).
- 5 ganci di tipi diversi, ognuno coi 4 componenti allineati: TESTO A SCHERMO (3-6 parole), IMMAGINE (con
  movimento), PARLATO (contesto → «ma» → colpo contrario, 15-25 parole), SUONO.
- **Il gancio annuncia la risorsa gratis** (regola Potrai, 10/12/2026): la risorsa si sceglie con l'utente fra quelle
  di `le_mie_risorse` PRIMA dei ganci. Ogni gancio, oltre a fermare lo scroll, fa capire entro 3 secondi che c'è una
  cosa concreta da prendere gratis: il PARLATO la nomina («Questi sono 20 formati che funzionano sempre. Te li
  regalo, ma prima…»), l'IMMAGINE mostra la risorsa vera (il foglio, il modello, la lista), il TESTO A SCHERMO dice
  risorsa + gratis («20 FORMATI PRONTI — GRATIS»). «Commenta» e «link in bio» NON vanno nel gancio: solo alla fine.
- Mostrali NUMERATI, indica il tuo preferito in una riga e lascia scegliere l'utente (o mescolarli).

## 3 · Copione e invito finale
- 45-60 secondi (in italiano circa 110-150 parole parlate), nelle 9 parti, partendo dal gancio scelto.
- Nel corpo mostra 2-3 pezzi presi DALLA risorsa: chi guarda vede che vale e vuole il resto.
- **Due chiusure, sempre** (il commento fa partire il messaggio solo su Instagram e Facebook):
  - Instagram / Facebook: «…commenta "PAROLA" e te lo mando in privato» + TESTO A SCHERMO «COMMENTA "PAROLA"»;
  - TikTok / YouTube: «…lo trovi gratis al link in bio» + TESTO A SCHERMO «LINK IN BIO».
  La **parola FRA VIRGOLETTE** è quella della risorsa scelta con l'utente fra quelle di `le_mie_risorse`. Mai
  promettere una risorsa che non c'è.
- Mai inventare numeri, clienti o risultati. Niente marchi di altri.
- Mostralo **per parti, riga per riga**: titolo della parte, sotto le frasi parlate UNA PER RIGA, poi
  «TESTO A SCHERMO: …» e «IMMAGINE: …»; in fondo «PAROLA: …». Chiedi l'ok e correggi finché dice ok.
- **Senza l'ok dell'utente sul copione non si va avanti.**

## Se il video lo registra il creator
Ci si ferma qui, il copione è pronto. Proponi di creare il post con `crea_bozza_post`, mettendo nel copione SOLO le
frasi parlate (testo a schermo e immagini restano a lui per il montaggio), collega l'automazione della risorsa con
`usa_automazione_pronta` e dagli il link di `carica_file` per caricare il video quando l'ha registrato.

## Se si parte da un copione pronto di Potrai
Se il creator ha già preso un copione di una risorsa (`copioni_risorsa`, `prendi_copione`), leggilo con
`apri_copione`: idea, gancio e copione sono fatti. Rimettilo nel formato per parti qui sopra, fallo confermare e
passa al passo 4.
