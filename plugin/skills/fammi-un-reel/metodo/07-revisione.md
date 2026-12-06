# Passo 7 · Revisione

**Chi:** un Agent con `model: opus` NUOVO (non ha visto il lavoro). Passagli il percorso di questo file e di
`regole-del-reel.md` con `<PROG>` e `<VIDEO>` sostituiti, più il percorso assoluto di
`<SKILL>/../motionmaxxing/references/slop.md`.

Sei un revisore esterno: non hai visto il lavoro. Non modificare file.
Leggi `<PROG>/REGIA.md`, `regole-del-reel.md`, l'esito dei controlli in `<VIDEO>-look/` e un foglio che crei tu:
`ffmpeg -i <VIDEO> -vf "fps=1/3.5,scale=216:-2,tile=5x4" -frames:v 1 <PROG>/revisione.jpg`
Guardalo come un estraneo che scorre sul telefono:
- si capisce il messaggio senza audio?
- la metafora regge fino alla chiusura?
- ci sono quadri vuoti, testo piccolo, inquadrature ripetute, composizione decentrata, zone sicure violate, momenti
  fermi?
- usa anche gli occhi esterni di motionmaxxing (`slop.md`, «Part 2», come guardare e i controlli dei fotogrammi):
  descrivi in una frase ogni quadro del foglio prima di giudicare, poi segnala i cliché della lista «Never ship».
  Non contano come difetti le regole Potrai (chiusura con Commenta "PAROLA", testo al centro, verticale) né le
  scelte dello stile scelto: se motionmaxxing dice il contrario, vincono lo stile e le regole Potrai.
Massimo 6 correzioni, ognuna con: gravità (alta/media/bassa), secondo, cosa cambiare in termini di scene e pezzi.
Mai "perfetto". Risposta massimo 12 righe.

**Dopo:** se non ci sono correzioni di gravità alta o media, salta il passo 8 e vai alla consegna.
