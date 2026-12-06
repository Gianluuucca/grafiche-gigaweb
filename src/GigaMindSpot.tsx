import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  random,
  Sequence,
  staticFile,
  useCurrentFrame,
  useDelayRender,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily, waitUntilDone } = loadFont("normal", { weights: ["400", "600", "800"], subsets: ["latin"] });

// ---------- Palette (dai colori della chat GiGaMind) ----------
const FONDO = "#04060F";
const BLU = "#2E6BFF";
const VIOLA = "#7A3CFF";
const MAGENTA = "#E2337E";
const CIANO = "#3FD0FF";
const BIANCO = "#F5F5FA";
const GRAD = `linear-gradient(90deg, ${CIANO}, ${BLU} 35%, ${VIOLA} 70%, ${MAGENTA})`;

const img = (n: string) => staticFile(`gigamind/${n}.png`);

const FRENATA = Easing.bezier(0.16, 1, 0.3, 1);
const MORBIDA = Easing.bezier(0.65, 0, 0.35, 1);
const prog = (f: number, a: number, b: number, e = FRENATA) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- Timeline (30 fps, 840 frame = 28 s) ----------
const S2 = 120; // sul sito
const S3 = 300; // conversazione su smartphone
// ---------- Conversazione: tempi di digitazione irregolari, come una persona vera ----------
const Q1 = "Ciao! Cosa sai fare?";
const Q2 = "Quanto costa un sito web?";
const tempiDigitazione = (testo: string, seme: string) => {
  let t = 0;
  return [...testo].map((ch, i) => {
    t += 1.6 + random(`${seme}-${i}`) * 1.8 + (ch === " " ? 1.4 : 0);
    return Math.round(t);
  });
};
const D1 = tempiDigitazione(Q1, "q1");
const D2 = tempiDigitazione(Q2, "q2");
const T1 = S3 + 60; // inizio digitazione domanda 1
const INVIO1 = T1 + D1[D1.length - 1] + 7;
const RISP1 = INVIO1 + 20; // arriva la risposta
const T2 = RISP1 + 34; // inizio digitazione domanda 2
const INVIO2 = T2 + D2[D2.length - 1] + 7;
const RISP2 = INVIO2 + 20;
const S4 = RISP2 + 50; // cosa sa fare
const S5 = S4 + 180; // outro
export const FINE_GIGAMIND = S5 + 150;
const FINE = FINE_GIGAMIND;
const lettereScritte = (tempi: number[], r: number) => tempi.filter((t) => t <= r).length;

// Musica: metti il file in public/gigamind/musica.mp3 e porta questo valore a true
const CON_MUSICA = false;

// ======================================================================
// SFONDO: nebbia blu/ciano + rete neurale leggera
// ======================================================================
const NODI = Array.from({ length: 34 }).map((_, i) => ({
  x: random(`nx${i}`) * 1080,
  y: random(`ny${i}`) * 1920,
  v: 0.3 + random(`nv${i}`) * 0.7,
  a: random(`na${i}`) * Math.PI * 2,
}));

const Sfondo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FINE;
  const luce = prog(f, S5 + 60, S5 + 110);
  const nodi = NODI.map((n) => ({
    x: n.x + Math.cos(n.a + f * 0.004 * n.v) * 40,
    y: n.y + Math.sin(n.a + f * 0.005 * n.v) * 40,
  }));
  const linee: React.ReactNode[] = [];
  for (let i = 0; i < nodi.length; i++) {
    for (let j = i + 1; j < nodi.length; j++) {
      const d = Math.hypot(nodi[i].x - nodi[j].x, nodi[i].y - nodi[j].y);
      if (d < 330) {
        linee.push(
          <line
            key={`${i}-${j}`}
            x1={nodi[i].x}
            y1={nodi[i].y}
            x2={nodi[j].x}
            y2={nodi[j].y}
            stroke={(i + j) % 3 ? BLU : CIANO}
            strokeWidth={1}
            opacity={(1 - d / 330) * 0.35}
          />,
        );
      }
    }
  }
  const nuvole = [
    { x: 25 + 10 * t, y: 30, r: 900, c: BLU, o: 0.3 },
    { x: 80 - 12 * t, y: 60, r: 1000, c: VIOLA, o: 0.2 },
    { x: 50, y: 88 - 8 * t, r: 900, c: "#103A8E", o: 0.35 },
    { x: 85, y: 12 + 6 * t, r: 600, c: CIANO, o: 0.1 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: FONDO }}>
      {nuvole.map((n, i) => (
        <AbsoluteFill
          key={i}
          style={{
            background: `radial-gradient(${n.r}px ${n.r * 0.8}px at ${n.x}% ${n.y}%, ${n.c} 0%, transparent 70%)`,
            opacity: n.o + luce * 0.12,
            filter: "blur(40px)",
          }}
        />
      ))}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.8 }}>
        {linee}
        {nodi.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={2.5} fill={i % 3 ? "#7FA8FF" : CIANO} opacity={0.6} />
        ))}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.78) 100%)" }} />
    </AbsoluteFill>
  );
};

// ======================================================================
// TESTI a maschera
// ======================================================================
const Righe: React.FC<{
  righe: string[];
  ritardi: number[];
  top: number;
  size?: number;
  durata: number;
  accento?: number;
}> = ({ righe, ritardi, top, size = 84, durata, accento }) => {
  const f = useCurrentFrame();
  const uscita = 1 - prog(f, durata - 12, durata, Easing.in(Easing.cubic));
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        right: 70,
        textAlign: "center",
        fontFamily,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: -2,
        color: BIANCO,
        opacity: uscita,
        transform: `translateY(${(1 - uscita) * -24}px)`,
      }}
    >
      {righe.map((r, i) => {
        const p = prog(f, ritardi[i], ritardi[i] + 26);
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: "0.1em" }}>
            <div
              style={{
                transform: `translateY(${(1 - p) * 135}%)`,
                ...(i === accento
                  ? { background: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
                  : {}),
              }}
            >
              {r}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Fumetto con la domanda vera scritta a GiGaMind, in grande
const ANTICIPO = 8; // il fumetto compare poco prima che inizi la digitazione
const Fumetto: React.FC<{ testo: string; tempi: number[]; durata: number; top: number }> = ({ testo, tempi, durata, top }) => {
  const f = useCurrentFrame();
  const ent = prog(f, 0, 22);
  const usc = prog(f, durata - 10, durata, Easing.in(Easing.cubic));
  // effetto digitazione, lettera per lettera con gli stessi tempi dei suoni
  const n = lettereScritte(tempi, f - ANTICIPO);
  return (
    <div
      style={{
        position: "absolute",
        top,
        right: 90,
        maxWidth: 860,
        padding: "30px 44px",
        borderRadius: "44px 44px 10px 44px",
        background: GRAD,
        boxShadow: "0 24px 60px rgba(46,107,255,0.45)",
        fontFamily,
        fontWeight: 800,
        fontSize: 58,
        color: "white",
        opacity: ent * (1 - usc),
        transform: `translateY(${(1 - ent) * 40 - usc * 30}px) scale(${mix(0.9, 1, ent)})`,
        transformOrigin: "right bottom",
        whiteSpace: "nowrap",
        zIndex: 5,
      }}
    >
      {testo.slice(0, n)}
      <span style={{ opacity: n < testo.length && f % 16 < 8 ? 1 : 0 }}>|</span>
    </div>
  );
};

// ======================================================================
// SCENA 1: particelle che compongono "GiGaMind"
// ======================================================================
type Punto = { x: number; y: number; c: string };
const PAROLA_W = 900;
const PAROLA_H = 210;
const PAROLA_Y = 700;

const usePuntiParola = () => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Campionamento parola"));
  const [punti, setPunti] = useState<Punto[]>([]);
  useEffect(() => {
    waitUntilDone().then(() => {
      const w = 450;
      const h = 105;
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext("2d")!;
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, CIANO);
      g.addColorStop(0.35, BLU);
      g.addColorStop(0.7, VIOLA);
      g.addColorStop(1, MAGENTA);
      ctx.fillStyle = g;
      ctx.font = `800 96px ${fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("GiGaMind", w / 2, h / 2 + 4);
      const d = ctx.getImageData(0, 0, w, h).data;
      const tutti: Punto[] = [];
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const i = (y * w + x) * 4;
          if (d[i + 3] > 160) tutti.push({ x: x / w, y: y / h, c: `rgb(${d[i]},${d[i + 1]},${d[i + 2]})` });
        }
      }
      setPunti(
        tutti
          .map((p, i) => ({ p, k: random(`w-${i}`) }))
          .sort((a, b) => a.k - b.k)
          .slice(0, 700)
          .map((o) => o.p),
      );
      continueRender(handle);
    });
  }, [continueRender, handle]);
  return punti;
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const punti = usePuntiParola();
  const parola = prog(f, 56, 82, Easing.out(Easing.cubic));
  const part = 1 - prog(f, 64, 86, Easing.linear);
  const sweep = interpolate(f, [70, 104], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const uscita = 1 - prog(f, 108, 120, Easing.in(Easing.cubic));
  const x0 = (1080 - PAROLA_W) / 2;
  return (
    <AbsoluteFill style={{ opacity: uscita }}>
      {punti.map((p, i) => {
        const rit = random(`d${i}`) * 26;
        const t = prog(f, rit, rit + 48, Easing.bezier(0.2, 0.9, 0.25, 1));
        const ang = random(`a${i}`) * Math.PI * 2;
        const dist = 500 + random(`r${i}`) * 900;
        const sx = 540 + Math.cos(ang) * dist;
        const sy = PAROLA_Y + PAROLA_H / 2 + Math.sin(ang) * dist * 1.2;
        const sw = Math.sin(t * Math.PI) * 70 * (random(`s${i}`) - 0.5);
        const x = mix(sx, x0 + p.x * PAROLA_W, t) + sw;
        const y = mix(sy, PAROLA_Y + p.y * PAROLA_H, t) - sw;
        const size = mix(2 + random(`z${i}`) * 6, 6, t);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: p.c,
              boxShadow: `0 0 ${10 * (1 - t) + 4}px ${p.c}`,
              opacity: part * mix(0.2, 1, prog(f, rit, rit + 10, Easing.linear)),
            }}
          />
        );
      })}
      {/* scritta in SVG: il gradiente resta sempre dentro le lettere */}
      <svg
        width={PAROLA_W}
        height={PAROLA_H}
        viewBox={`0 0 ${PAROLA_W} ${PAROLA_H}`}
        style={{
          position: "absolute",
          left: x0,
          top: PAROLA_Y,
          overflow: "visible",
          opacity: parola,
          transform: `scale(${mix(0.96, 1, parola)})`,
          filter: `drop-shadow(0 0 ${mix(40, 18, parola)}px rgba(46,107,255,0.5))`,
        }}
      >
        <defs>
          <linearGradient id="gm-grad" x1="0" y1="0" x2={PAROLA_W} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={CIANO} />
            <stop offset="0.35" stopColor={BLU} />
            <stop offset="0.7" stopColor={VIOLA} />
            <stop offset="1" stopColor={MAGENTA} />
          </linearGradient>
          <linearGradient
            id="gm-sweep"
            x1={(PAROLA_W * (sweep - 12)) / 100}
            y1="0"
            x2={(PAROLA_W * (sweep + 12)) / 100}
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity="0" />
            <stop offset="0.5" stopColor="white" stopOpacity="0.85" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        {["url(#gm-grad)", "url(#gm-sweep)"].map((fill) => (
          <text
            key={fill}
            x={PAROLA_W / 2}
            y={PAROLA_H / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={fontFamily}
            fontWeight={800}
            fontSize={192}
            letterSpacing={-4}
            fill={fill}
          >
            GiGaMind
          </text>
        ))}
      </svg>
      <Sequence from={72} layout="none">
        <Righe righe={["L'assistente AI", "di GiGaWeb."]} ritardi={[0, 7]} top={1010} size={76} durata={48} accento={1} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ======================================================================
// IL DISPOSITIVO: monitor con zoom sulla chat -> smartphone con la conversazione
// ======================================================================
const DESK = { w: 1000, h: 625, r: 22, b: 16 };
const TEL = { w: 430, h: 931, r: 64, b: 14 };

// ---------- Conversazione sullo smartphone (frame relativi all'inizio della scena 3) ----------
// Tutte le posizioni sono in % della schermata reale 1170x2532.

// tre puntini "sta scrivendo"
const Puntini: React.FC<{ r: number; top: string; left: string }> = ({ r, top, left }) => {
  const ent = prog(r, 0, 8);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        padding: "2.2% 4.5%",
        borderRadius: "4cqw",
        background: "rgba(255,255,255,0.12)",
        border: "0.25cqw solid rgba(255,255,255,0.18)",
        display: "flex",
        gap: "1.4cqw",
        opacity: ent,
        transform: `scale(${mix(0.7, 1, ent)})`,
        transformOrigin: "left center",
      }}
    >
      {[0, 1, 2].map((i) => {
        const fase = ((r - i * 4) % 18) / 18;
        const su = Math.sin(Math.max(0, Math.min(1, fase * 2)) * Math.PI);
        return (
          <div
            key={i}
            style={{
              width: "2.2cqw",
              height: "2.2cqw",
              borderRadius: "50%",
              background: "white",
              opacity: 0.45 + su * 0.55,
              transform: `translateY(${-su * 1.2}cqw)`,
            }}
          />
        );
      })}
    </div>
  );
};

// fumetto della domanda appena inviata, dentro la chat
const MioMessaggio: React.FC<{ r: number; testo: string; top: string }> = ({ r, testo, top }) => {
  const ent = prog(r, 0, 10);
  return (
    <div
      style={{
        position: "absolute",
        top,
        right: "4%",
        padding: "2.4% 5%",
        borderRadius: "4cqw 4cqw 1cqw 4cqw",
        background: `linear-gradient(90deg, ${BLU}, ${VIOLA})`,
        color: "white",
        fontFamily,
        fontWeight: 600,
        fontSize: "3.9cqw",
        whiteSpace: "nowrap",
        opacity: ent,
        transform: `translateY(${(1 - ent) * 40}px)`,
      }}
    >
      {testo}
    </div>
  );
};

// la risposta compare riga per riga, come mentre viene scritta
const Risposta: React.FC<{ src: string; r: number; durata: number }> = ({ src, r, durata }) => {
  const righe = 16;
  const p = Math.floor(interpolate(r, [0, durata], [0, righe], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) / righe;
  const fine = 11.5 + p * (90 - 11.5);
  return (
    <>
      <Img src={img(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "blur(40px)" }} />
      {/* intestazione e campo di testo restano nitidi */}
      <Img src={img(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", clipPath: "inset(0 0 88.5% 0)" }} />
      <Img src={img(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", clipPath: "inset(90% 0 0 0)" }} />
      <Img src={img(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", clipPath: `inset(11.5% 0 ${100 - fine}% 0)` }} />
    </>
  );
};

const piena = (src: string) => (
  <Img src={img(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
);

// testo che si scrive nel campo di input (copre la parte non ancora scritta)
const Digitazione: React.FC<{ src: string; r: number; tempi: number[]; finePct: number }> = ({ src, r, tempi, finePct }) => {
  const p = lettereScritte(tempi, r) / tempi.length;
  const x = 10.5 + p * (finePct - 10.5);
  return (
    <>
      {piena(src)}
      {p < 1 && (
        <div style={{ position: "absolute", left: `${x}%`, width: `${78 - x}%`, top: "92.3%", height: "5%", background: "#F4F4F6" }}>
          <div style={{ position: "absolute", left: 0, top: "18%", width: "0.4cqw", height: "64%", background: "#111", opacity: r % 14 < 8 ? 1 : 0 }} />
        </div>
      )}
    </>
  );
};

const SchermoTelefono: React.FC<{ f: number }> = ({ f }) => {
  let c: React.ReactNode;
  if (f < T1) c = piena("m-aperta");
  else if (f < INVIO1) c = <Digitazione src="m-scrive1" r={f - T1} tempi={D1} finePct={44} />;
  else if (f < RISP1)
    c = (
      <>
        {piena("m-aperta")}
        <MioMessaggio r={f - INVIO1} testo={Q1} top="25%" />
        <Puntini r={f - INVIO1 - 5} top="31.5%" left="4.5%" />
      </>
    );
  else if (f < T2) c = <Risposta src="m-risposta1" r={f - RISP1} durata={24} />;
  else if (f < INVIO2) c = <Digitazione src="m-scrive2" r={f - T2} tempi={D2} finePct={53} />;
  else if (f < RISP2)
    c = (
      <>
        {piena("m-risposta1")}
        <div style={{ position: "absolute", left: 0, right: 0, top: "60%", height: "30%", background: "linear-gradient(180deg, transparent, rgba(20,45,100,0.95) 35%)" }} />
        <MioMessaggio r={f - INVIO2} testo={Q2} top="70%" />
        <Puntini r={f - INVIO2 - 5} top="79%" left="4.5%" />
      </>
    );
  else c = <Risposta src="m-risposta2" r={f - RISP2} durata={26} />;
  return (
    // contenitore con le stesse proporzioni della schermata, centrato e allineato in alto
    <div style={{ position: "absolute", top: 0, left: "50%", height: "100%", aspectRatio: "1170 / 2532", transform: "translateX(-50%)", containerType: "inline-size" }}>
      {c}
    </div>
  );
};

const Dispositivo: React.FC = () => {
  const f = useCurrentFrame();
  if (f < S2) return null;

  const ing = prog(f, S2, S2 + 40);
  const m = prog(f, S3 + 10, S3 + 70, MORBIDA);
  const dim = {
    w: mix(DESK.w, TEL.w, m),
    h: mix(DESK.h, TEL.h, m),
    r: mix(DESK.r, TEL.r, m),
    b: mix(DESK.b, TEL.b, m),
  };
  const via = prog(f, S4, S4 + 22, Easing.in(Easing.cubic));
  const torna = prog(f, S5, S5 + 34);
  const giro = prog(f, S5 + 58, S5 + 92, Easing.in(Easing.cubic));
  if (f >= S4 && via >= 1 && torna <= 0) return null;

  let rotY = interpolate(f, [S2, S2 + 40, S3, S3 + 40, S3 + 80, S4], [-30, -12, -6, 16, -6, -3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MORBIDA,
  });
  let rotX = mix(36, 8, ing);
  let ty = mix(1100, 0, ing);
  // durante la conversazione lo smartphone si avvicina per far leggere le risposte
  const vicino = prog(f, INVIO1, INVIO1 + 24) * (1 - prog(f, S4 - 16, S4, MORBIDA));
  let scala = mix(0.8, 1, ing) * mix(1, 1.55, vicino);
  ty += vicino * 140;
  let opac = 1;
  if (f >= S4 && f < S5) {
    ty = mix(ty, 1300, via);
    rotX = mix(rotX, 30, via);
    opac = 1 - via;
  }
  if (f >= S5) {
    const lento = interpolate(f, [S5, S5 + 58], [-24, 18], { extrapolateRight: "clamp" });
    rotY = mix(lento, 100, giro);
    rotX = mix(mix(25, 6, torna), 0, giro);
    ty = mix(mix(900, 60, torna), 60, giro);
    scala = mix(mix(0.85, 0.92, torna), 0.55, giro);
    opac = torna * (1 - prog(f, S5 + 68, S5 + 84, Easing.linear));
  }

  // zoom "macchina da presa" sulla chat del sito (scena 2)
  const chatAperta = prog(f, S2 + 62, S2 + 78, Easing.linear);
  const zoom = prog(f, S2 + 84, S2 + 120, MORBIDA) * (1 - prog(f, S2 + 158, S2 + 178, MORBIDA));
  const sheen = interpolate(f % 150, [0, 150], [-60, 160]);
  const rottura = prog(f, S3 + 4, S3 + 44, Easing.in(Easing.quad));

  const strato = (src: string, opacity: number, extra: React.CSSProperties = {}) => (
    <Img
      src={img(src)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "top center",
        opacity,
        ...extra,
      }}
    />
  );

  const aTel = prog(f, S3 + 30, S3 + 50, Easing.linear);
  // quale schermo del telefono e' visibile
  const telefono: React.ReactNode =
    f >= S5 ? (
      strato("m-risposta2", 1)
    ) : (
      <div style={{ position: "absolute", inset: 0, opacity: aTel }}>
        <SchermoTelefono f={f} />
      </div>
    );

  return (
    <AbsoluteFill style={{ perspective: 2200, perspectiveOrigin: "50% 45%", opacity: opac }}>
      <div
        style={{
          position: "absolute",
          left: 540 - dim.w * 0.7,
          top: 1010 + dim.h * 0.42,
          width: dim.w * 1.4,
          height: 160,
          background: "radial-gradient(ellipse at center, rgba(46,107,255,0.38), transparent 70%)",
          filter: "blur(20px)",
          transform: `translateY(${ty}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - dim.w / 2,
          top: 1010 - dim.h / 2,
          width: dim.w,
          height: dim.h,
          transformStyle: "preserve-3d",
          transform: `translateY(${ty}px) scale(${scala}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
        }}
      >
        {rottura < 1 && f < S4 && (
          <>
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "100%",
                width: 150,
                height: 130,
                marginLeft: -75,
                background: "linear-gradient(180deg,#2a2c36,#16171e)",
                clipPath: "polygon(18% 0,82% 0,92% 100%,8% 100%)",
                transform: `translate3d(${-120 * rottura}px, ${320 * rottura}px, ${-200 * rottura}px) rotate(${-35 * rottura}deg)`,
                opacity: (1 - rottura) * (1 - m),
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "calc(100% + 126px)",
                width: 380,
                height: 18,
                marginLeft: -190,
                borderRadius: 10,
                background: "linear-gradient(180deg,#3a3c48,#1a1b22)",
                transform: `translate3d(${160 * rottura}px, ${360 * rottura}px, ${150 * rottura}px) rotate(${25 * rottura}deg)`,
                opacity: (1 - rottura) * (1 - m),
              }}
            />
          </>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: dim.r,
            background: "linear-gradient(145deg,#3b3d48 0%,#14151b 40%,#24252e 100%)",
            boxShadow: "0 60px 120px rgba(0,0,0,0.6), inset 0 0 0 1.5px rgba(255,255,255,0.12)",
          }}
        />
        <div style={{ position: "absolute", inset: dim.b, borderRadius: Math.max(6, dim.r - dim.b), overflow: "hidden", background: "#000" }}>
          {/* desktop: sito -> chat aperta -> zoom sulla chat */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1 - aTel,
              // il pannello chat (circa 88%, 72% dello schermo) viene portato al centro
              transform: `translate(${-38 * zoom}%, ${-22 * zoom}%) scale(${mix(1, 2.6, zoom)})`,
              transformOrigin: "88% 72%",
            }}
          >
            {strato("d-hero", 1 - chatAperta)}
            {strato("d-chat", chatAperta)}
          </div>
          {telefono}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(115deg, transparent ${sheen - 20}%, rgba(255,255,255,0.08) ${sheen}%, transparent ${sheen + 18}%)`,
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: dim.b + 14,
            left: "50%",
            width: 110,
            height: 32,
            marginLeft: -55,
            borderRadius: 20,
            background: "#000",
            opacity: m,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ======================================================================
// SCENA 4: cosa sa fare (dalla sua risposta vera)
// ======================================================================
const CAPACITA = [
  { t: "Servizi", s: "Web Design, Development, Branding", i: "m-risposta1", pos: "50% 22%" },
  { t: "Prezzi", s: "pacchetti e canoni di assistenza", i: "m-risposta2", pos: "50% 20%" },
  { t: "News", s: "le ultime dal blog", i: "d-news", pos: "50% 30%" },
];
const SFONDO_CARDS = ["chat-sola", "m-aperta", "m-risposta1", "d-chat", "m-risposta2", "m-scrive2"];

const Capacita: React.FC = () => {
  const f = useCurrentFrame();
  const BEAT = 52;
  const uscita = 1 - prog(f, 168, 180, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ opacity: uscita }}>
      <AbsoluteFill style={{ perspective: 2400 }}>
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 1060,
            transformStyle: "preserve-3d",
            transform: `rotateX(55deg) rotateZ(-32deg) translateY(${interpolate(f, [0, 180], [220, -260])}px)`,
          }}
        >
          {SFONDO_CARDS.map((p, i) => {
            const desk = p.startsWith("d-");
            const w = desk ? 620 : 300;
            const h = desk ? 388 : p === "chat-sola" ? 410 : 650;
            const col = i % 3;
            const row = Math.floor(i / 3);
            const r = random(`pf${i}`) * 14;
            const ent = prog(f, r, r + 30);
            return (
              <div
                key={p}
                style={{
                  position: "absolute",
                  left: -900 + col * 680,
                  top: -700 + row * 760 + (col % 2) * 180,
                  width: w,
                  height: h,
                  borderRadius: desk ? 18 : 34,
                  overflow: "hidden",
                  border: "6px solid #1c1d25",
                  boxShadow: "30px 40px 60px rgba(0,0,0,0.6)",
                  transform: `translateZ(${mix(-400, 20 + random(`pz${i}`) * 60, ent)}px)`,
                  opacity: ent * 0.5,
                }}
              >
                <Img src={img(p)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,6,15,0.88) 0%, rgba(4,6,15,0.15) 38%, rgba(4,6,15,0.15) 70%, rgba(4,6,15,0.92) 100%)",
        }}
      />
      {CAPACITA.map((c, i) => {
        const a = 8 + i * BEAT;
        const b = a + BEAT;
        if (f < a || f > b + 8) return null;
        const wipe = prog(f, a, a + 16, Easing.bezier(0.7, 0, 0.2, 1));
        const out = prog(f, b - 6, b + 8, Easing.bezier(0.7, 0, 0.2, 1));
        const zoom = interpolate(f, [a, b + 8], [1.0, 1.1]);
        const tilt = i % 2 ? 8 : -8;
        return (
          <AbsoluteFill key={c.t} style={{ perspective: 1800 }}>
            <div
              style={{
                position: "absolute",
                left: 130,
                top: 560,
                width: 820,
                height: 820,
                borderRadius: 40,
                overflow: "hidden",
                border: "10px solid #1c1d25",
                boxShadow: "0 50px 100px rgba(0,0,0,0.7), 0 0 90px rgba(46,107,255,0.3)",
                transform: `rotateY(${mix(tilt, tilt * 0.3, wipe)}deg) rotateX(6deg)`,
                clipPath: `inset(${out * 100}% 0 0 0 round 40px)`,
              }}
            >
              <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)` }}>
                <Img
                  src={img(c.i)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: c.pos,
                    transform: `scale(${zoom})`,
                  }}
                />
              </div>
            </div>
            <div style={{ position: "absolute", top: 1430, left: 0, right: 0, textAlign: "center", fontFamily, overflow: "hidden", paddingBottom: 10 }}>
              <div style={{ transform: `translateY(${(1 - prog(f, a + 4, a + 24)) * 110 + out * -110}%)` }}>
                <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3, color: BIANCO }}>{c.t}</div>
                <div style={{ fontSize: 40, fontWeight: 600, color: "#9FB4E0", marginTop: 4 }}>{c.s}</div>
              </div>
            </div>
          </AbsoluteFill>
        );
      })}
      <Righe righe={["Tutto su GiGaWeb,", "in una chat."]} ritardi={[0, 6]} top={230} size={80} durata={180} accento={1} />
    </AbsoluteFill>
  );
};

// ======================================================================
// SCENA 5: mascotte GiGaMind, frase finale, pulsante
// ======================================================================
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const L = 84;
  const card = prog(f, L, L + 28);
  const btn = prog(f, L + 30, L + 52);
  const luccichio = interpolate(f, [L + 50, L + 66], [-40, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // ritaglio dell'intestazione reale della chat (senza la X di chiusura)
  const CW = 860;
  const CH = (CW * 400) / 880;
  const scalaImg = CW / 880;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 400,
          width: 1000,
          height: 1000,
          background: "radial-gradient(circle, rgba(120,170,255,0.55), transparent 60%)",
          opacity: interpolate(f, [L - 8, L + 6, L + 40], [0, 1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - CW / 2,
          top: 720,
          width: CW,
          height: CH,
          borderRadius: 48,
          overflow: "hidden",
          opacity: card,
          transform: `translateY(${(1 - card) * 60}px) scale(${mix(0.88, 1, card)})`,
          boxShadow: "0 40px 100px rgba(0,0,0,0.6), 0 0 80px rgba(46,107,255,0.45)",
        }}
      >
        <Img
          src={img("header")}
          style={{
            position: "absolute",
            left: -20 * scalaImg,
            top: -20 * scalaImg,
            width: 1312 * scalaImg,
            height: 440 * scalaImg,
          }}
        />
      </div>
      <Sequence from={L + 8} layout="none">
        <Righe righe={["Hai una domanda?", "Chiedi a GiGaMind."]} ritardi={[0, 7]} top={330} size={80} durata={150 - L - 8} accento={1} />
      </Sequence>
      <div
        style={{
          position: "absolute",
          top: 1180,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily,
          fontSize: 44,
          fontWeight: 600,
          color: "#C9D4F0",
          opacity: prog(f, L + 22, L + 40),
          transform: `translateY(${(1 - prog(f, L + 22, L + 40)) * 30}px)`,
        }}
      >
        Su <span style={{ color: BIANCO, fontWeight: 800 }}>gigawebagency.it</span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1300,
          left: "50%",
          transform: `translateX(-50%) translateY(${(1 - btn) * 50}px) scale(${mix(0.85, 1, btn)})`,
          opacity: btn,
          padding: "34px 80px",
          borderRadius: 999,
          background: GRAD,
          boxShadow: "0 20px 60px rgba(46,107,255,0.5)",
          fontFamily,
          fontSize: 46,
          fontWeight: 800,
          letterSpacing: 4,
          color: "white",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        AVVIA LA CHAT →
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(105deg, transparent ${luccichio - 15}%, rgba(255,255,255,0.5) ${luccichio}%, transparent ${luccichio + 15}%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ======================================================================
// AUDIO: musica che si blocca durante la digitazione + suoni dei tasti
// ======================================================================
const sfx = (n: string) => staticFile(`gigamind/sfx/${n}.wav`);

// pause della musica: da poco prima che si inizi a scrivere fino a subito dopo l'invio
const PAUSA1: [number, number] = [T1 - 3, INVIO1 + 6];
const PAUSA2: [number, number] = [T2 - 3, INVIO2 + 6];

const Musica: React.FC = () => {
  // tre pezzi: la canzone riprende esattamente da dove si era fermata
  const pezzi: [number, number, number][] = [
    [0, PAUSA1[0], 0],
    [PAUSA1[1], PAUSA2[0], PAUSA1[0]],
    [PAUSA2[1], FINE, PAUSA1[0] + (PAUSA2[0] - PAUSA1[1])],
  ];
  return (
    <>
      {pezzi.map(([da, a, inizioBrano], i) => (
        <Sequence key={i} from={da} durationInFrames={a - da} layout="none">
          <Audio
            src={staticFile("gigamind/musica.mp3")}
            trimBefore={inizioBrano}
            volume={(fr) => {
              const durata = a - da;
              // ripartenza morbida, stop secco (3 frame) per l'effetto "blocco"
              const entra = i === 0 ? 1 : interpolate(fr, [0, 6], [0, 1], { extrapolateRight: "clamp" });
              const esce = i === 2 ? interpolate(fr, [durata - 30, durata], [1, 0], { extrapolateLeft: "clamp" }) : interpolate(fr, [durata - 3, durata], [1, 0], { extrapolateLeft: "clamp" });
              return 0.8 * entra * esce;
            }}
          />
        </Sequence>
      ))}
    </>
  );
};

const Tasti: React.FC<{ inizio: number; tempi: number[]; invio: number; seme: string }> = ({ inizio, tempi, invio, seme }) => (
  <>
    {tempi.map((t, i) => (
      <Sequence key={i} from={inizio + t} durationInFrames={6} layout="none">
        <Audio src={sfx(`tasto${1 + Math.floor(random(`${seme}-s${i}`) * 4)}`)} volume={0.55 + random(`${seme}-v${i}`) * 0.3} />
      </Sequence>
    ))}
    <Sequence from={invio} durationInFrames={8} layout="none">
      <Audio src={sfx("invio")} volume={0.9} />
    </Sequence>
  </>
);

// effetti sincronizzati con i movimenti: [frame, effetto, volume]
const CUE: [number, string, number][] = [
  // 1 - intro: tensione, poi la scritta si rivela
  [2, "riser", 0.55],
  [56, "ding", 0.6],
  [72, "pop", 0.5],
  // 2 - sul sito
  [S2 - 4, "woosh", 0.7],
  [S2 + 62, "pop", 0.65],
  [S2 + 82, "swish", 0.6],
  [S2 + 156, "swish", 0.5],
  // 3 - conversazione
  [S3 + 8, "woosh", 0.7],
  [T1 - 8, "pop", 0.55],
  [INVIO1, "pop", 0.5],
  [RISP1, "ding", 0.55],
  [T2 - 8, "pop", 0.55],
  [INVIO2, "pop", 0.5],
  [RISP2, "kaching", 0.6], // la risposta con i prezzi
  // 4 - cosa sa fare: scatto fotografico a ogni scheda
  [S4 - 6, "woosh", 0.7],
  [S4 + 8, "shutter", 0.7],
  [S4 + 12, "click", 0.5],
  [S4 + 60, "shutter", 0.7],
  [S4 + 64, "kaching", 0.55], // "Prezzi"
  [S4 + 112, "shutter", 0.7],
  [S4 + 116, "click", 0.5],
  // 5 - finale: il telefono torna, tensione, rivelazione, pulsante
  [S5 - 4, "woosh", 0.7],
  [S5 + 30, "riser", 0.5],
  [S5 + 84, "ding", 0.65],
  [S5 + 92, "pop", 0.5],
  [S5 + 114, "pop", 0.6],
  [S5 + 132, "click", 0.55],
];

const Suoni: React.FC = () => (
  <>
    {CON_MUSICA && <Musica />}
    {CUE.map(([da, nome, vol], i) => (
      <Sequence key={i} from={da} durationInFrames={70} layout="none">
        <Audio src={sfx(nome)} volume={vol} />
      </Sequence>
    ))}
    <Tasti inizio={T1} tempi={D1} invio={INVIO1 - 4} seme="q1" />
    <Tasti inizio={T2} tempi={D2} invio={INVIO2 - 4} seme="q2" />
  </>
);

// ======================================================================
// COMPOSIZIONE
// ======================================================================
export const GigaMindSpot: React.FC = () => {
  const f = useCurrentFrame();
  const chiusura = 1 - prog(f, FINE - 14, FINE, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ backgroundColor: FONDO, opacity: chiusura }}>
      <Sfondo />
      <Sequence name="1 Intro" from={0} durationInFrames={S2}>
        <Intro />
      </Sequence>
      <Dispositivo />
      <Sequence name="2 Testo sito" from={S2 + 20} durationInFrames={S3 - S2 - 20}>
        <Righe righe={["Lo trovi sul sito.", "Pronto a risponderti."]} ritardi={[0, 10]} top={200} size={80} durata={S3 - S2 - 20} accento={1} />
      </Sequence>
      <Sequence name="3 Domanda 1" from={T1 - ANTICIPO} durationInFrames={RISP1 + 10 - (T1 - ANTICIPO)}>
        <Fumetto testo={Q1} tempi={D1} durata={RISP1 + 10 - (T1 - ANTICIPO)} top={200} />
      </Sequence>
      <Sequence name="3 Domanda 2" from={T2 - ANTICIPO} durationInFrames={RISP2 + 10 - (T2 - ANTICIPO)}>
        <Fumetto testo={Q2} tempi={D2} durata={RISP2 + 10 - (T2 - ANTICIPO)} top={200} />
      </Sequence>
      <Suoni />
      <Sequence name="4 Cosa sa fare" from={S4} durationInFrames={S5 - S4}>
        <Capacita />
      </Sequence>
      <Sequence name="5 Outro" from={S5} durationInFrames={FINE - S5}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
