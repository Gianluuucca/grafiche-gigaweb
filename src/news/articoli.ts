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
    id: 50797,
    categoria: "News AI · Fake news",
    titolo: "ChatGPT crea 33 prime pagine false su 36",
    evidenza: ["33", "false"],
    punti: [
      { segno: "ok", testo: "Giornali veri, notizie false" },
      { segno: "ok", testo: "Lo ha verificato NewsGuard" },
      { segno: "dubbio", testo: "Vale sempre? Solo 36 prove" },
    ],
    immagine: "news/50797.webp",
    link: "gigawebagency.it",
  },
  {
    id: 50747,
    categoria: "News Tech · Google",
    titolo: "Android 18 in beta: arriva in anticipo",
    evidenza: ["Android", "18", "anticipo"],
    punti: [
      { segno: "ok", testo: "Uscita mesi prima del solito" },
      { segno: "ok", testo: "Si prova sui Pixel dal 7 in su" },
      { segno: "dubbio", testo: "Novità? Per ora poche" },
    ],
    immagine: "news/50747.jpg",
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
