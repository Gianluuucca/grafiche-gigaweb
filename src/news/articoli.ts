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
    id: 50826,
    categoria: "News AI · Big Tech",
    titolo: "Nvidia, l'FBI indaga su Alice Huang",
    evidenza: ["FBI", "Alice", "Huang"],
    punti: [
      { segno: "ok", testo: "Indagine su agente straniero" },
      { segno: "ok", testo: "Il titolo Nvidia cala ancora" },
      { segno: "dubbio", testo: "Accuse precise: non chiarite" },
    ],
    immagine: "news/50826.webp",
    link: "gigawebagency.it",
  },
  {
    id: 50872,
    categoria: "News AI · Big Tech",
    titolo: "Chip Nvidia verso la Cina: la rotta passa dall'Europa",
    evidenza: ["Nvidia", "Cina", "Europa"],
    punti: [
      { segno: "ok", testo: "Acquisti segnalati in UK, Francia, Germania" },
      { segno: "ok", testo: "Poi Hong Kong, poi Cina" },
      { segno: "dubbio", testo: "Mercato nero: prezzi fino a +150%" },
    ],
    immagine: "news/50872.jpg",
    link: "gigawebagency.it",
  },
  {
    id: 50900,
    categoria: "News AI · Copyright",
    titolo: "Anthropic paga 8,6 milioni per i libri",
    evidenza: ["Anthropic", "8,6", "milioni"],
    punti: [
      { segno: "ok", testo: "Accordo con l'editore di Harry Potter" },
      { segno: "ok", testo: "Al centro: libri usati per addestrare l'IA" },
      { segno: "dubbio", testo: "Termini completi: non chiari" },
    ],
    immagine: "news/50900.jpg",
    link: "gigawebagency.it",
  },
];
