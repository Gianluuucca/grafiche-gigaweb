import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import type { ArticoloReel } from "./articoli";

const { fontFamily } = loadFont("normal", { weights: ["500", "700", "900"], subsets: ["latin"] });

// Palette GiGaWeb
const FONDO = "#05060D";
const BLU = "#2E4BFF";
const VIOLA = "#7A3CFF";
const MAGENTA = "#E2337E";
const BIANCO = "#F5F5FA";
const GRADIENTE = `linear-gradient(90deg, ${BLU}, ${VIOLA} 45%, ${MAGENTA})`;

// Timeline (30 fps, 15 s)
const T_PUNTI = 165;
const T_FINALE = 330;
export const FINE_NEWS = 450;

const FRENATA = Easing.bezier(0.16, 1, 0.3, 1);
const prog = (f: number, a: number, b: number, e = FRENATA) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

const useMolla = (inizio: number, damping = 14) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - inizio, fps, config: { damping, mass: 0.8, stiffness: 120 } });
};

// Uscita di una scena: sale e svanisce
const uscita = (f: number, fine: number) => {
  const t = prog(f, fine - 14, fine, Easing.in(Easing.cubic));
  return { opacity: 1 - t, transform: `translateY(${-60 * t}px)` };
};

// ---------------------------------------------------------------
const Sfondo: React.FC<{ immagine: string }> = ({ immagine }) => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, FINE_NEWS], [1.15, 1.35]);
  const scuro = interpolate(f, [T_PUNTI - 20, T_PUNTI + 10], [0.55, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{ backgroundColor: FONDO, overflow: "hidden", justifyContent: "center", alignItems: "center" }}
    >
      {/* Zoom fatto con la dimensione e non con scale(): con scale() Chrome a volte
          ridisegna il livello a una risoluzione diversa e salta un fotogramma (sfarfallio). */}
      <Img
        src={staticFile(immagine)}
        style={{
          flexShrink: 0,
          height: `${zoom * 100}%`,
          width: "auto",
          maxWidth: "none",
          position: "relative",
          left: `${interpolate(f, [0, FINE_NEWS], [3, -3]) * zoom}%`,
          filter: "saturate(1.1)",
        }}
      />
      <AbsoluteFill style={{ backgroundColor: `rgba(5,6,13,${scuro})` }} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 20% 15%, ${BLU}55, transparent 45%), radial-gradient(circle at 85% 90%, ${MAGENTA}44, transparent 45%)`,
        }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 40%, rgba(5,6,13,0.95) 100%)" }} />
    </AbsoluteFill>
  );
};

const Etichetta: React.FC<{ testo: string; inizio: number }> = ({ testo, inizio }) => {
  const m = useMolla(inizio, 12);
  return (
    <div
      style={{
        alignSelf: "flex-start",
        padding: "16px 30px",
        borderRadius: 999,
        background: GRADIENTE,
        color: BIANCO,
        fontSize: 34,
        fontWeight: 700,
        letterSpacing: 3,
        textTransform: "uppercase",
        transform: `scale(${m}) translateX(${(1 - m) * -80}px)`,
        transformOrigin: "left center",
      }}
    >
      {testo}
    </div>
  );
};

const Titolo: React.FC<{ testo: string; evidenza: string[]; inizio: number }> = ({ testo, evidenza, inizio }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const parole = testo.split(" ");
  let ritardo = inizio;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0 26px", lineHeight: 1.05 }}>
      {parole.map((p, i) => {
        // ritardi irregolari, non matematici
        ritardo += 3 + Math.round(random(`parola-${i}`) * 5);
        const m = spring({ frame: f - ritardo, fps, config: { damping: 13, mass: 0.7 } });
        const colorata = evidenza.some((e) => p.toLowerCase().startsWith(e.toLowerCase()));
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontSize: 112,
              fontWeight: 900,
              color: BIANCO,
              opacity: Math.min(1, m * 1.5),
              transform: `translateY(${(1 - m) * 90}px) rotate(${(1 - m) * 6}deg)`,
              ...(colorata
                ? { background: GRADIENTE, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
                : {}),
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};

const ScenaTitolo: React.FC<{ a: ArticoloReel }> = ({ a }) => {
  const f = useCurrentFrame();
  const linea = prog(f, 40, 80);
  return (
    <AbsoluteFill style={{ padding: "0 80px 330px", justifyContent: "flex-end", ...uscita(f, T_PUNTI) }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <Etichetta testo={a.categoria} inizio={8} />
        <Titolo testo={a.titolo} evidenza={a.evidenza} inizio={14} />
        <div style={{ height: 10, width: 360 * linea, borderRadius: 5, background: GRADIENTE }} />
      </div>
    </AbsoluteFill>
  );
};

const Icona: React.FC<{ segno: "ok" | "dubbio" }> = ({ segno }) => (
  <div
    style={{
      flexShrink: 0,
      width: 92,
      height: 92,
      borderRadius: 26,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 56,
      fontWeight: 900,
      color: BIANCO,
      background: segno === "ok" ? GRADIENTE : "rgba(255,255,255,0.12)",
      border: segno === "ok" ? "none" : `3px solid ${MAGENTA}`,
    }}
  >
    {segno === "ok" ? "✓" : "?"}
  </div>
);

const ScenaPunti: React.FC<{ a: ArticoloReel }> = ({ a }) => {
  const f = useCurrentFrame();
  const ritardi = [8, 30, 47]; // sfalsati irregolari
  const testa = useMolla(T_PUNTI, 15);
  return (
    <AbsoluteFill
      style={{
        padding: "0 70px",
        justifyContent: "center",
        opacity: prog(f, T_PUNTI - 6, T_PUNTI + 6),
        ...(f > T_FINALE - 20 ? uscita(f, T_FINALE) : {}),
      }}
    >
      <div
        style={{
          fontSize: 58,
          fontWeight: 900,
          color: BIANCO,
          marginBottom: 50,
          opacity: testa,
          transform: `translateY(${(1 - testa) * 40}px)`,
        }}
      >
        Cosa sappiamo <span style={{ color: MAGENTA }}>davvero</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        {a.punti.map((p, i) => {
          const m = mollaInterna(f, T_PUNTI + ritardi[i]);
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 34,
                padding: "36px 40px",
                borderRadius: 34,
                background: "rgba(10,12,28,0.78)",
                border: "1.5px solid rgba(255,255,255,0.12)",
                boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
                opacity: Math.min(1, m * 1.4),
                transform: `translateX(${(1 - m) * (i % 2 ? 260 : -260)}px) scale(${0.9 + 0.1 * m})`,
              }}
            >
              <Icona segno={p.segno} />
              <div style={{ fontSize: 52, fontWeight: 700, color: BIANCO, lineHeight: 1.15 }}>{p.testo}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// spring senza hook (usato dentro un map)
const mollaInterna = (f: number, inizio: number) =>
  spring({ frame: f - inizio, fps: 30, config: { damping: 13, mass: 0.8, stiffness: 110 } });

const ScenaFinale: React.FC<{ a: ArticoloReel }> = ({ a }) => {
  const f = useCurrentFrame();
  const logo = useMolla(T_FINALE + 4, 11);
  const testo = useMolla(T_FINALE + 16, 14);
  const bottone = useMolla(T_FINALE + 30, 10);
  const pulsa = 1 + 0.03 * Math.sin((f - T_FINALE) / 6) * prog(f, T_FINALE + 50, T_FINALE + 60);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        gap: 60,
        padding: 80,
        opacity: prog(f, T_FINALE - 4, T_FINALE + 8),
      }}
    >
      <Img
        src={staticFile("gigaweb/logo.png")}
        style={{ width: 560, transform: `scale(${logo})`, opacity: Math.min(1, logo * 1.5) }}
      />
      <div
        style={{
          fontSize: 74,
          fontWeight: 900,
          color: BIANCO,
          textAlign: "center",
          lineHeight: 1.1,
          opacity: testo,
          transform: `translateY(${(1 - testo) * 50}px)`,
        }}
      >
        L'articolo completo
        <br />è sul nostro sito
      </div>
      <div
        style={{
          padding: "30px 60px",
          borderRadius: 999,
          background: GRADIENTE,
          color: BIANCO,
          fontSize: 50,
          fontWeight: 700,
          transform: `scale(${bottone * pulsa})`,
          boxShadow: `0 20px 60px ${VIOLA}88`,
        }}
      >
        Link in bio → {a.link}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------
export const NewsReel: React.FC<{ articolo: ArticoloReel }> = ({ articolo }) => {
  const f = useCurrentFrame();
  const dissolvenza = interpolate(f, [FINE_NEWS - 15, FINE_NEWS - 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: FONDO }}>
      <AbsoluteFill style={{ opacity: dissolvenza }}>
        <Sfondo immagine={articolo.immagine} />
        {f < T_PUNTI && <ScenaTitolo a={articolo} />}
        {f >= T_PUNTI - 6 && f < T_FINALE && <ScenaPunti a={articolo} />}
        {f >= T_FINALE - 4 && <ScenaFinale a={articolo} />}
        {/* firma piccola in alto */}
        {f < T_FINALE && (
          <Img
            src={staticFile("gigaweb/logo.png")}
            style={{ position: "absolute", top: 110, left: 80, width: 230, opacity: 0.9 * prog(f, 0, 20) }}
          />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
