# Grafiche animate per montaggio video (Remotion)

Questo progetto serve a produrre grafiche animate che finiscono dentro un
montaggio video. Chi le chiede non sa programmare: non fargli domande
tecniche, decidi tu e procedi. Parlagli in italiano, come a un montatore:
niente codice, log o output tecnici, solo a parole cosa e' successo.

## TECNICHE
- Default 1920x1080, 30 fps, salvo diversa richiesta.
- Ogni composizione va SEMPRE registrata in `src/Root.tsx`, altrimenti non si vede.
- Sfondo della composizione TRASPARENTE, salvo quando la grafica e'
  un'inquadratura piena (una mappa, uno sfondo).
- Export di default ProRes 4444 con canale alpha. Mai mp4 per le grafiche
  con trasparenza: l'mp4 non la gestisce e viene fuori un rettangolo nero.
  (Gia' impostato in `remotion.config.ts`: basta `npx remotion render <Id> out/<nome>.mov`.)
  Per un MP4 a inquadratura piena (es. video per un sito web) NON passare `--codec=h264`
  (va in conflitto col profilo ProRes): imposta la variabile d'ambiente `EXPORT=mp4`
  (in PowerShell `$env:EXPORT="mp4"`) e poi `npx remotion render <Id> out/<nome>.mp4`.
- Anteprima: `.claude/launch.json` ha la voce `remotion-studio` (porta 3000).
- Le mappe si fanno con MapLibre (nessuna chiave API), versione 5, mai la 6,
  e si renderizzano con il flag `--gl=angle` (consigliato anche `--concurrency=1`).
  Non aggiornare mai maplibre-gl alla 6, nemmeno se npm lo suggerisce.
  Con la v5 NON chiamare `maplibregl.setWorkerUrl(...)` con il file
  `maplibre-gl-worker.mjs` di unpkg (esiste solo nella v6): il render resta
  appeso su "delayRender not cleared". La v5 funziona senza impostare il worker.

## DI MESTIERE - le cose che distinguono una grafica buona da una amatoriale
- MAI movimento lineare. Tutto deve frenare entrando, tipo molla.
- Gli elementi multipli entrano sfalsati e in modo irregolare, non tutti con
  lo stesso ritardo matematico.
- Se la grafica va SOPRA un video, il testo chiaro da solo sparisce sulle
  inquadrature chiare: mettici dietro un pannello scuro semitrasparente.
- Testo grande e poco. Meglio meno parole piu' leggibili.
- Alla fine dell'animazione, dissolvenza breve. Non finire di colpo.

## COMPORTAMENTO
- Non fare domande: decidi tu quello che manca e vai fino in fondo.
- Se qualcosa non funziona, sistematelo da solo e riprova.
- Alla fine apri sempre l'anteprima e di' in una riga cos'e' venuto fuori.
