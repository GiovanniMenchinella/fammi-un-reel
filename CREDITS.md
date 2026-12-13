# Crediti

Questo plugin contiene solo il lavoro di Potrai (istruzioni, regole, pacchetti di stile, script) sotto licenza MIT.
Le librerie qui sotto NON sono copiate nel repository (salvo dove è scritto): `setup.sh` le scarica dai loro GitHub ufficiali.

- **Lemo-Opuscar** di LemoLab — https://github.com/lemomo-ai/lemo-opuscar (licenze in `NOTICE`)
  Codice: MIT. Guide e STYLE.md (dalla versione 2.0.0, fine novembre 2026): CC BY-NC 4.0 con un permesso in più di LemoLab per usarle a fare i tuoi film, anche commerciali e per i clienti; non si possono ridistribuire né vendere. Per questo non sono copiate qui: le scarica `setup.sh` dal GitHub di Lemo-Opuscar. Film dimostrativi e fotogrammi: CC BY 4.0.
  I pacchetti `risograph`, `swiss-motion` e `ink-wash` partono dagli stili omonimi della libreria (motori adattati e modificati da Potrai).
  Gli altri 96 stili («su misura») non sono copiati qui: `setup.sh` scarica lo STYLE.md di tutti gli stili e `nuovo-reel.sh` il codice dimostrativo del solo stile scelto.
  Le anteprime in `catalogo/stili/` sono fotogrammi dei film dimostrativi © LemoLab, CC BY 4.0, rimpiccioliti da Potrai.
  I film che fai con la libreria sono tuoi. Non riusare le tre tracce voce escluse dalla loro licenza (Game Show Flat, Paper-cut Lightbox, Broadcast News Package).
- **opus-sound-layer** di Bodila51 — codice MIT, copiato in `plugin/skills/fammi-un-reel/vendor/opus-sound-layer` perché l'originale non è più su GitHub; i suoni scaricati sono CC0 (Kenney, Freesound), elenco completo in `audio/kit/CREDITS.md`.
- **motionmaxxing** di Tejas Makwana — https://github.com/Tejashmakwana/motionmaxxing — Apache-2.0. Dalla 0.5.0 è copiata nel
  plugin come skill (`plugin/skills/motionmaxxing`, con i suoi `LICENSE` e `NOTICE` originali); Potrai ha aggiunto solo
  `POTRAI.md` e una nota in cima a `SKILL.md`, e ha tolto `docs/`, `README.md` e `install.sh`. Contiene componenti di terzi con
  licenze proprie (dettagli nel suo `NOTICE`): GSAP 3.12.5 (licenza GreenSock Standard «No Charge», non open source),
  three.js r186 (MIT), opentype.js 1.3.4 (MIT), carattere Inter (SIL Open Font License 1.1).
- **Caratteri**: Jost, Bricolage Grotesque, Inter Tight, Cormorant (SIL Open Font License, testo della licenza accanto a ogni file).
- **Suoni d'ambiente** in `pacchetti/ink-wash/audio/amb/`: registrazioni Freesound CC0 (dettagli nel CREDITS del pacchetto).
- **Trascrizioni del Feed** (installati sul tuo computer da `prepara-trascrizioni`, non copiati qui): [yt-dlp](https://github.com/yt-dlp/yt-dlp) (Unlicense), [mlx-whisper](https://github.com/ml-explore/mlx-examples) (MIT), [faster-whisper](https://github.com/SYSTRAN/faster-whisper) (MIT), modelli [Whisper](https://github.com/openai/whisper) di OpenAI (MIT), [FFmpeg](https://ffmpeg.org) (LGPL/GPL).
- **Voce inglese gratis** (installati sul tuo computer, non copiati qui): [Voicebox](https://github.com/jamiepine/voicebox) di Jamie Pine (MIT) con la voce [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0, uso commerciale permesso).

Ogni pacchetto ha il suo file `CREDITS` con l'elenco dei suoni usati.
