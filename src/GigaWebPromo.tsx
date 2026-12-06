import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/SpaceGrotesk";

const { fontFamily } = loadFont("normal", { weights: ["400", "500", "700"], subsets: ["latin"] });

// Palette: quasi nero + un solo colore d'accento
const NERO = "#0B0B10";
const BIANCO = "#F4F3F7";
const GRIGIO = "#8A8A99";
const ACCENTO = "#7B61FF";

// Frenata lunga in entrata (niente movimento lineare)
const FRENATA = Easing.bezier(0.16, 1, 0.3, 1);

const avanzamento = (frame: number, inizio: number, durata: number) =>
  interpolate(frame, [inizio, inizio + durata], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: FRENATA,
  });

// Testo che emerge da una maschera (dal basso verso l'alto)
const Rivela: React.FC<{
  ritardo: number;
  durata?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ ritardo, durata = 28, children, style }) => {
  const frame = useCurrentFrame();
  const p = avanzamento(frame, ritardo, durata);
  return (
    <div style={{ overflow: "hidden", paddingBottom: "0.08em", ...style }}>
      <div style={{ transform: `translateY(${(1 - p) * 110}%)`, display: "inline-block" }}>
        {children}
      </div>
    </div>
  );
};

// Ogni scena esce con una dissolvenza breve e una leggera salita
const Scena: React.FC<{ durata: number; children: React.ReactNode }> = ({ durata, children }) => {
  const frame = useCurrentFrame();
  const uscita = interpolate(frame, [durata - 12, durata], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  return (
    <AbsoluteFill
      style={{
        opacity: uscita,
        transform: `translateY(${(1 - uscita) * -30}px)`,
        justifyContent: "center",
        padding: "0 160px",
        fontFamily,
        color: BIANCO,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const Sfondo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, durationInFrames } = useVideoConfig();
  const deriva = interpolate(frame, [0, durationInFrames], [-200, 200]);
  return (
    <AbsoluteFill style={{ backgroundColor: NERO }}>
      {/* griglia sottile */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />
      {/* alone d'accento che si sposta piano */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${width * 0.7 + deriva}px 300px, ${ACCENTO}33 0%, transparent 45%)`,
        }}
      />
    </AbsoluteFill>
  );
};

// SCENA 1 - Logo
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const linea = avanzamento(frame, 26, 34);
  const sweep = interpolate(frame, [0, 45], [-40, 140], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <Scena durata={105}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(105deg, transparent ${sweep - 15}%, rgba(255,255,255,0.07) ${sweep}%, transparent ${sweep + 15}%)`,
        }}
      />
      <Rivela ritardo={8} durata={32}>
        <div style={{ fontSize: 240, fontWeight: 700, letterSpacing: -8, lineHeight: 1 }}>
          GiGa<span style={{ color: ACCENTO }}>Web</span>
        </div>
      </Rivela>
      <div style={{ height: 4, width: 760 * linea, background: ACCENTO, margin: "28px 0 32px" }} />
      <Rivela ritardo={34}>
        <div style={{ fontSize: 44, fontWeight: 500, letterSpacing: 10, color: GRIGIO }}>
          WEB AGENCY · MATELICA
        </div>
      </Rivela>
    </Scena>
  );
};

// SCENA 2 - Messaggio principale
const Messaggio: React.FC = () => {
  const stile: React.CSSProperties = {
    fontSize: 170,
    fontWeight: 700,
    letterSpacing: -5,
    lineHeight: 1.02,
  };
  return (
    <Scena durata={125}>
      <Rivela ritardo={0}>
        <div style={stile}>Creiamo il tuo</div>
      </Rivela>
      <Rivela ritardo={7}>
        <div style={stile}>futuro</div>
      </Rivela>
      <Rivela ritardo={17} durata={34}>
        <div style={{ ...stile, color: ACCENTO }}>digitale.</div>
      </Rivela>
    </Scena>
  );
};

// SCENA 3 - Servizi
const SERVIZI = [
  { n: "01", t: "Web Design", r: 10 },
  { n: "02", t: "Product Design", r: 15 },
  { n: "03", t: "Web Development", r: 24 },
  { n: "04", t: "Branding", r: 28 },
];

const Servizi: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Scena durata={150}>
      <Rivela ritardo={0}>
        <div style={{ fontSize: 40, fontWeight: 500, letterSpacing: 8, color: ACCENTO, marginBottom: 30 }}>
          COSA FACCIAMO
        </div>
      </Rivela>
      {SERVIZI.map((s) => {
        const linea = avanzamento(frame, s.r + 10, 30);
        return (
          <div key={s.n} style={{ marginBottom: 18 }}>
            <Rivela ritardo={s.r}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 40 }}>
                <span style={{ fontSize: 40, color: GRIGIO, fontWeight: 500 }}>{s.n}</span>
                <span style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>{s.t}</span>
              </div>
            </Rivela>
            <div style={{ height: 1, width: `${linea * 100}%`, background: "rgba(255,255,255,0.18)" }} />
          </div>
        );
      })}
    </Scena>
  );
};

// SCENA 4 - Numero gigante
const Numero: React.FC = () => {
  const frame = useCurrentFrame();
  const conta = interpolate(frame, [6, 50], [0, 4.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: FRENATA,
  });
  return (
    <Scena durata={105}>
      <Rivela ritardo={2} durata={30}>
        <div style={{ display: "flex", alignItems: "baseline", lineHeight: 0.9 }}>
          <span style={{ fontSize: 360, fontWeight: 700, letterSpacing: -14, fontVariantNumeric: "tabular-nums" }}>
            {conta.toFixed(1)}
          </span>
          <span style={{ fontSize: 130, fontWeight: 500, color: ACCENTO, marginLeft: 20 }}>/5</span>
        </div>
      </Rivela>
      <Rivela ritardo={22}>
        <div style={{ fontSize: 60, fontWeight: 500, color: GRIGIO, marginTop: 30 }}>
          la valutazione dei nostri clienti
        </div>
      </Rivela>
    </Scena>
  );
};

// SCENA 5 - Chiusura con invito all'azione
const Chiusura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bottone = spring({ frame: frame - 30, fps, config: { damping: 200 }, durationInFrames: 30 });
  return (
    <Scena durata={115}>
      <Rivela ritardo={0}>
        <div style={{ fontSize: 160, fontWeight: 700, letterSpacing: -5, lineHeight: 1.02 }}>
          Pronto a crescere?
        </div>
      </Rivela>
      <div
        style={{
          marginTop: 60,
          alignSelf: "flex-start",
          opacity: bottone,
          transform: `translateY(${(1 - bottone) * 40}px) scale(${0.92 + bottone * 0.08})`,
          transformOrigin: "left center",
          background: ACCENTO,
          color: "white",
          fontSize: 64,
          fontWeight: 700,
          padding: "26px 56px",
          borderRadius: 999,
        }}
      >
        gigawebagency.it →
      </div>
    </Scena>
  );
};

export const GigaWebPromo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sfondo />
      <Sequence name="Logo" from={0} durationInFrames={105}>
        <Intro />
      </Sequence>
      <Sequence name="Messaggio" from={100} durationInFrames={125}>
        <Messaggio />
      </Sequence>
      <Sequence name="Servizi" from={220} durationInFrames={150}>
        <Servizi />
      </Sequence>
      <Sequence name="Numero" from={365} durationInFrames={105}>
        <Numero />
      </Sequence>
      <Sequence name="Chiusura" from={465} durationInFrames={115}>
        <Chiusura />
      </Sequence>
    </AbsoluteFill>
  );
};
