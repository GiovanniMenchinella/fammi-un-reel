---
name: prepara-trascrizioni
description: Prepara il computer per trascrivere i video del Feed di Potrai con Whisper in locale - controlla e, col sì dell'utente, installa ffmpeg, yt-dlp e il Whisper giusto per il computer (mlx-whisper sui Mac con chip Apple, faster-whisper sugli altri, Windows compreso), poi fa una prova con un file audio. Usala quando l'utente dice "prepara le trascrizioni", "installa whisper", "trascrizioni in locale", e da sola prima di trascrivi-feed se Whisper non è ancora pronto.
---

# Prepara le trascrizioni (Whisper sul tuo computer)

Rispondi nella lingua dell'utente, con parole semplici e senza sigle. `<SKILL>` = la cartella di questo file.
Script: `<SKILL>/scripts/whisper_locale.py` (Mac e Linux: `python3`; Windows: `py` o `python`). Tutto quello che installa va
in una cartella sola, `~/.fammi-un-reel/whisper`: non tocca il Python del computer e si toglie cancellando la cartella.

## 1. Controllo (non installa niente)
`python3 <SKILL>/scripts/whisper_locale.py controlla` → JSON. Se `pronto` è true: di' «Whisper è già pronto» e fermati.

## 2. Spiega e chiedi il sì (un messaggio solo)
Di' in 3-4 righe semplici:
- a cosa serve: trascrivere sul suo computer i video del Feed che Instagram non dà al server di Potrai (quelli con la musica protetta); il testo poi lo vedono tutti nel Feed;
- cosa manca (`mancano`) e cosa installerai: `comandi_sistema` (programmi di sistema, es. `brew install ffmpeg` su Mac o `winget install ... FFmpeg` su Windows) e, nella cartella `~/.fammi-un-reel/whisper`, yt-dlp e il motore (`motore`: mlx-whisper sui Mac con chip Apple, faster-whisper sugli altri);
- il modello: `modello_consigliato` (large-v3-turbo, ottimo per l'italiano; small se il computer ha poca memoria) e lo spazio (`spazio`);
- quanto ci vuole: 5-15 minuti, la prima trascrizione scarica il modello.
Poi chiedi: «Installo?». Senza un sì scritto non installare niente.

## 3. Installa (solo dopo il sì)
1. Programmi di sistema: lancia uno alla volta i `comandi_sistema`. Su Mac senza Homebrew il primo comando lo installa (chiede la password del Mac: dillo prima). Su Windows, dopo winget, chiudi e riapri il terminale se `ffmpeg` non si trova.
2. `python3 <SKILL>/scripts/whisper_locale.py installa` (aggiungi `--modello small` se l'utente vuole un modello più leggero o il computer è debole). Lancialo in background: ci mette qualche minuto.
3. Prova: `python3 <SKILL>/scripts/whisper_locale.py prova` → crea una frase detta dal computer e la trascrive. Se `ok` è true, mostra `frase_detta` e `testo` e di' «Tutto pronto». Se no, leggi `errore`, spiega in una riga e proponi la correzione.

## Problemi comuni
- `ffmpeg` non trovato dopo l'installazione: riapri il terminale (Windows) o controlla `/opt/homebrew/bin` (Mac).
- Mac con chip Intel o Windows senza scheda NVIDIA: va bene, solo più lento; col modello small è più veloce.
- Per togliere tutto: cancella la cartella `~/.fammi-un-reel/whisper` e il file `~/.fammi-un-reel/whisper.json` (il modello scaricato sta in `~/.cache/huggingface`).
