// Articoli di gigawebagency.it (sezioni News e Blog) trasformati in reel Instagram.
// Per un nuovo articolo: aggiungi una voce qui e la sua immagine in public/news/<id>.jpg

export type Punto = { segno: "ok" | "dubbio"; testo: string };

export type ArticoloReel = {
  id: number;
  categoria: string;
  titolo: string; // corto: max ~8 parole
  evidenza: string[]; // parole del titolo da colorare
  punti: Punto[]; // 3 punti, brevi
  immagine: string; // in public/
  link: string;
};

export const ARTICOLI: ArticoloReel[] = [
  {
    id: 50828,
    categoria: "Xiaomi · Debutto 10 dicembre",
    titolo: "Xiaomi AI Glasses Pro: occhiali che girano in 4K",
    evidenza: ["AI", "Glasses", "Pro:", "4K"],
    punti: [
      { segno: "ok", testo: "Video 4K stabilizzato, sensore più grande" },
      { segno: "ok", testo: "Capiscono dove guardi: eye tracking" },
      { segno: "dubbio", testo: "Prezzo e arrivo in Italia: non noti" },
    ],
    immagine: "news/50828.jpg",
    link: "gigawebagency.it",
  },
  {
    id: 50826,
    categoria: "Big Tech · Nvidia",
    titolo: "Nvidia, indagine USA su Alice Huang",
    evidenza: ["Nvidia,", "indagine"],
    punti: [
      { segno: "ok", testo: "Governo USA e FBI stanno indagando" },
      { segno: "ok", testo: "Il titolo Nvidia scende ancora in Borsa" },
      { segno: "dubbio", testo: "Cosa le si contesta: da accertare" },
    ],
    immagine: "news/50826.webp",
    link: "gigawebagency.it",
  },
  {
    id: 50747,
    categoria: "News AI · Siti Web",
    titolo: "Android 18 debutta in beta",
    evidenza: ["Android", "18"],
    punti: [
      { segno: "ok", testo: "Google ha rilasciato la prima beta" },
      { segno: "ok", testo: "Serve a scovare i problemi prima" },
      { segno: "dubbio", testo: "Novità e data finale: non ancora note" },
    ],
    immagine: "news/50747.jpg",
    link: "gigawebagency.it",
  },
  {
    id: 50740,
    categoria: "Big Tech · Sicurezza",
    titolo: "False app Meta rubano account Facebook",
    evidenza: ["False", "app", "rubano"],
    punti: [
      { segno: "ok", testo: "Si spacciavano per app di Meta" },
      { segno: "ok", testo: "Lo scopo: prendersi i profili" },
      { segno: "dubbio", testo: "Un nome famoso non basta: verifica" },
    ],
    immagine: "news/50740.jpg",
    link: "gigawebagency.it",
  },
  {
    id: 50735,
    categoria: "News AI · Società",
    titolo: "Londra scende in piazza contro i rischi dell'IA",
    evidenza: ["rischi", "dell'IA"],
    punti: [
      { segno: "ok", testo: "Corteo a Londra, riportato da Sky TG24" },
      { segno: "ok", testo: "Al centro: lavoro, dati, decisioni" },
      { segno: "dubbio", testo: "Richieste precise: non riportate" },
    ],
    immagine: "news/50735.jpg",
    link: "gigawebagency.it",
  },
  {
    id: 50730,
    categoria: "Guida · Google",
    titolo: "Search Console: guarda il tuo sito come Google",
    evidenza: ["Search", "Console"],
    punti: [
      { segno: "ok", testo: "Gratis: pagine indicizzate e ricerche" },
      { segno: "ok", testo: "Segnala errori e problemi su mobile" },
      { segno: "dubbio", testo: "Non ti fa salire in classifica da sola" },
    ],
    immagine: "news/50730.webp",
    link: "gigawebagency.it",
  },
  {
    id: 50706,
    categoria: "News AI · Sicurezza",
    titolo: "Anthropic e OpenAI confermano falle nella crittografia",
    evidenza: ["falle", "crittografia"],
    punti: [
      { segno: "ok", testo: "Le vulnerabilità esistono: confermato" },
      { segno: "dubbio", testo: "Quali sistemi? Non ancora detto" },
      { segno: "dubbio", testo: "Impatto e rimedi: da chiarire" },
    ],
    immagine: "news/50706.jpg",
    link: "gigawebagency.it",
  },
  {
    id: 50625,
    categoria: "News AI · Google",
    titolo: "Gemini 4 Neon entra nella Ricerca Google",
    evidenza: ["Gemini", "4", "Neon"],
    punti: [
      { segno: "ok", testo: "Si sceglie a mano in AI Mode" },
      { segno: "ok", testo: "Solo abbonati AI Pro e Ultra" },
      { segno: "dubbio", testo: "Paesi e prestazioni: non dichiarati" },
    ],
    immagine: "news/50625.webp",
    link: "gigawebagency.it",
  },
];
