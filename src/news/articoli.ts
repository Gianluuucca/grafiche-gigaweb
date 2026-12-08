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
  {
    id: 50807,
    categoria: "News AI · Big Tech",
    titolo: "Meta lancia Muse in Italia: l'agente AI che agisce",
    evidenza: ["Muse", "agente", "AI"],
    punti: [
      { segno: "ok", testo: "Lavora su un computer nel cloud" },
      { segno: "ok", testo: "Posta, appuntamenti e acquisti" },
      { segno: "dubbio", testo: "Dati e controlli: da chiarire" },
    ],
    immagine: "news/50807.webp",
    link: "gigawebagency.it",
  },
  {
    id: 50859,
    categoria: "News AI · Regole",
    titolo: "Anthropic risponde a OpenAI: tre obiezioni sul tetto all'IA",
    evidenza: ["Anthropic", "OpenAI", "tetto"],
    punti: [
      { segno: "ok", testo: "Anthropic muove tre obiezioni" },
      { segno: "ok", testo: "Entrambe puntano sulla sicurezza" },
      { segno: "dubbio", testo: "Chi controlla le regole? Aperto" },
    ],
    immagine: "news/50859.webp",
    link: "gigawebagency.it",
  },
];
