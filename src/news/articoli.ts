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
    id: 50906,
    categoria: "News AI · Apple",
    titolo: "Apple HomeView apre a ChatGPT, Claude e Gemini?",
    evidenza: ["HomeView", "ChatGPT", "Claude"],
    punti: [
      { segno: "ok", testo: "Indizio nella release candidate" },
      { segno: "dubbio", testo: "Come funzionerà? Non chiarito" },
      { segno: "dubbio", testo: "Tempi e dispositivi: da verificare" },
    ],
    immagine: "news/50906.webp",
    link: "gigawebagency.it",
  },
  {
    id: 50967,
    categoria: "News AI · Big Tech",
    titolo: "Meta perde in tribunale: stop agli annunci mirati",
    evidenza: ["Meta", "stop"],
    punti: [
      { segno: "ok", testo: "Stop alla pubblicità mirata" },
      { segno: "ok", testo: "Riguarda Facebook e Instagram" },
      { segno: "dubbio", testo: "Impatto sulle aziende: da chiarire" },
    ],
    immagine: "news/50967.webp",
    link: "gigawebagency.it",
  },
  {
    id: 50992,
    categoria: "News AI · Sicurezza",
    titolo: "Crittografia: Claude chiude ai ricercatori",
    evidenza: ["Claude", "chiude"],
    punti: [
      { segno: "ok", testo: "Anthropic limita Claude sulla crittografia" },
      { segno: "ok", testo: "Google e OpenAI sospendono gli studi" },
      { segno: "dubbio", testo: "Ricercatori in protesta: chi controlla?" },
    ],
    immagine: "news/50992.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51017,
    categoria: "News AI · ChatGPT",
    titolo: "ChatGPT: una sola quota per tutto",
    evidenza: ["ChatGPT", "quota"],
    punti: [
      { segno: "ok", testo: "Da dicembre quota unica per Codex" },
      { segno: "ok", testo: "Vale per Plus, Pro e Business" },
      { segno: "dubbio", testo: "Limiti precisi: OpenAI non li dice" },
    ],
    immagine: "news/51017.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51077,
    categoria: "News AI · Sicurezza",
    titolo: "Neuralese: le AI parlano in codice?",
    evidenza: ["Neuralese", "codice"],
    punti: [
      { segno: "ok", testo: "Agenti AI si scambiano dati tra loro" },
      { segno: "ok", testo: "Microsoft chiede più controllo" },
      { segno: "dubbio", testo: "Nessuna prova di agenti fuori controllo" },
    ],
    immagine: "news/51077.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51106,
    categoria: "News AI · OpenAI",
    titolo: "OpenAI: Brockman dopo Altman?",
    evidenza: ["Brockman", "Altman"],
    punti: [
      { segno: "ok", testo: "Forbes lo cita tra i possibili successori" },
      { segno: "ok", testo: "Brockman è cofondatore e presidente" },
      { segno: "dubbio", testo: "Nessun annuncio ufficiale di OpenAI" },
    ],
    immagine: "news/51106.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51128,
    categoria: "News AI · OpenAI",
    titolo: "GPT-6.3 Astra: più uso, 24 ore autonomo",
    evidenza: ["GPT-6.3", "24 ore"],
    punti: [
      { segno: "ok", testo: "Quote d'uso triplicate" },
      { segno: "ok", testo: "Autonomo fino a 24 ore" },
      { segno: "dubbio", testo: "Quali piani? Non è chiarito" },
    ],
    immagine: "news/51128.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51104,
    categoria: "News AI · Sicurezza",
    titolo: "Passaporti nel mirino: c'è anche Altman",
    evidenza: ["Passaporti", "Altman"],
    punti: [
      { segno: "ok", testo: "Attacco a passaporti e dati personali" },
      { segno: "ok", testo: "Tra i nomi citati, Sam Altman" },
      { segno: "dubbio", testo: "Altman colpito? Non confermato" },
    ],
    immagine: "news/51104.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51169,
    categoria: "News AI · Anthropic",
    titolo: "Anthropic: l'IA batterà l'uomo entro il 2028?",
    evidenza: ["Anthropic", "2028"],
    punti: [
      { segno: "ok", testo: "Previsione dei ricercatori Anthropic" },
      { segno: "ok", testo: "Parlano di pochi anni al massimo" },
      { segno: "dubbio", testo: "Superare l'uomo in tutto? Solo ipotesi" },
    ],
    immagine: "news/51169.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51159,
    categoria: "News AI · OpenAI",
    titolo: "ChatGPT ora capisce audio e video",
    evidenza: ["audio", "video"],
    punti: [
      { segno: "ok", testo: "Nuovo GPT-6.3 Astra di OpenAI" },
      { segno: "ok", testo: "Limiti triplicati per Plus e Pro" },
      { segno: "dubbio", testo: "Rollout graduale: non per tutti subito" },
    ],
    immagine: "news/51159.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51207,
    categoria: "News AI · Salute",
    titolo: "ChatGPT nota uno strano modo di scrivere",
    evidenza: ["strano", "scrivere"],
    punti: [
      { segno: "ok", testo: "Gli suggerisce di chiedere aiuto" },
      { segno: "ok", testo: "Non è una diagnosi di ictus" },
      { segno: "dubbio", testo: "Esito del caso non chiarito" },
    ],
    immagine: "news/51207.webp",
    link: "gigawebagency.it",
  },
  {
    id: 51294,
    categoria: "News AI · Anthropic",
    titolo: "Amodei: non capiamo fino in fondo la nostra IA",
    evidenza: ["capiamo", "IA"],
    punti: [
      { segno: "ok", testo: "Lo dice il CEO di Anthropic" },
      { segno: "ok", testo: "Non significa IA fuori controllo" },
      { segno: "dubbio", testo: "Cambiamenti ai prodotti: non annunciati" },
    ],
    immagine: "news/51294.webp",
    link: "gigawebagency.it",
  },
];
