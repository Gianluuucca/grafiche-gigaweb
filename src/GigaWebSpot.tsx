import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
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
import { Ciclo, EffettiSonori, ParolaCheCambia, Scritto, type Cue } from "./scrittura";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "800"], subsets: ["latin"] });

// ---------- Palette (dal logo e dalla hero del sito) ----------
const FONDO = "#05060D";
const BLU = "#2E4BFF";
const VIOLA = "#7A3CFF";
const MAGENTA = "#E2337E";
const BIANCO = "#F5F5FA";

const img = (n: string) => staticFile(`gigaweb/${n}.png`);
const ACCENTO_TESTO: React.CSSProperties = {
  background: `linear-gradient(90deg, ${BLU}, ${VIOLA} 45%, ${MAGENTA})`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

// ---------- Easing ----------
const FRENATA = Easing.bezier(0.16, 1, 0.3, 1); // frena entrando
const MORBIDA = Easing.bezier(0.65, 0, 0.35, 1); // per i morph

const prog = (f: number, a: number, b: number, e = FRENATA) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- Timeline (30 fps, 840 frame = 28 s) ----------
const S1 = 0; // intro logo
const S2 = 120; // desktop
const S3 = 300; // trasformazione responsive
const S4 = 510; // servizi e portfolio
const S5 = 690; // outro
export const FINE_GIGAWEB = 930;
const FINE = FINE_GIGAWEB; // finale piu' lungo: il pulsante resta a schermo qualche secondo

// ======================================================================
// SFONDO: nebbia blu/viola che si muove piano + vignetta
// ======================================================================
const Sfondo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FINE;
  const nuvole = [
    { x: 30 + 10 * t, y: 30, r: 900, c: BLU, o: 0.28 },
    { x: 75 - 12 * t, y: 55, r: 1000, c: VIOLA, o: 0.22 },
    { x: 45, y: 85 - 8 * t, r: 900, c: "#1B2A9E", o: 0.3 },
    { x: 80, y: 15 + 6 * t, r: 700, c: MAGENTA, o: 0.08 },
  ];
  // luminosita' piu' chiara nel finale ("sfondo luminoso")
  const luce = prog(f, S5 + 60, S5 + 110);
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
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
          maskImage: "radial-gradient(ellipse at 50% 55%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 55%, black 20%, transparent 70%)",
        }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.75) 100%)" }}
      />
    </AbsoluteFill>
  );
};

// ======================================================================
// TESTI: righe che emergono da una maschera, sfalsate in modo irregolare
// ======================================================================
const Righe: React.FC<{
  righe: string[];
  ritardi: number[];
  top: number;
  size?: number;
  durata: number; // durata della sequence, per l'uscita
  accento?: number; // indice della riga colorata
}> = ({ righe, ritardi, top, size = 84, durata, accento }) => {
  const f = useCurrentFrame();
  const uscita = 1 - prog(f, durata - 12, durata, Easing.in(Easing.cubic));
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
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
                  ? {
                      background: `linear-gradient(90deg, ${BLU}, ${VIOLA} 45%, ${MAGENTA})`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }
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

// ======================================================================
// SCENA 1: particelle e linee che compongono il logo
// ======================================================================
type Punto = { x: number; y: number; c: string };
const LOGO_W = 860;
const LOGO_H = (LOGO_W * 235) / 986;
const LOGO_Y = 760;

const useLogoPunti = () => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Campionamento logo"));
  const [punti, setPunti] = useState<Punto[]>([]);
  useEffect(() => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      const w = 246;
      const h = Math.round((w * im.height) / im.width);
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext("2d")!;
      ctx.drawImage(im, 0, 0, w, h);
      const d = ctx.getImageData(0, 0, w, h).data;
      const tutti: Punto[] = [];
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const i = (y * w + x) * 4;
          if (d[i + 3] > 160) {
            tutti.push({ x: x / w, y: y / h, c: `rgb(${d[i]},${d[i + 1]},${d[i + 2]})` });
          }
        }
      }
      // scelta deterministica di 650 punti
      const scelti = tutti
        .map((p, i) => ({ p, k: random(`logo-${i}`) }))
        .sort((a, b) => a.k - b.k)
        .slice(0, 650)
        .map((o) => o.p);
      setPunti(scelti);
      continueRender(handle);
    };
    im.onerror = () => continueRender(handle);
    im.src = img("logo");
  }, [continueRender, handle]);
  return punti;
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const punti = useLogoPunti();
  const logoOpacita = prog(f, 58, 84, Easing.out(Easing.cubic));
  const particelleOpacita = 1 - prog(f, 66, 88, Easing.linear);
  const sweep = interpolate(f, [70, 105], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const uscita = 1 - prog(f, 108, 120, Easing.in(Easing.cubic));
  const x0 = (1080 - LOGO_W) / 2;

  return (
    <AbsoluteFill style={{ opacity: uscita }}>
      {/* linee digitali che si disegnano */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = LOGO_Y - 120 + i * 62 + random(`ly${i}`) * 30;
        const r = 4 + random(`lr${i}`) * 14;
        const p = prog(f, r, r + 34);
        const fade = 1 - prog(f, 50 + i * 3, 80 + i * 3, Easing.linear);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              left: 540 - 520 * p,
              width: 1040 * p,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${i % 2 ? VIOLA : BLU}, transparent)`,
              opacity: 0.8 * fade,
            }}
          />
        );
      })}
      {/* particelle */}
      {punti.map((p, i) => {
        const rit = random(`d${i}`) * 26;
        const t = prog(f, rit, rit + 48, Easing.bezier(0.2, 0.9, 0.25, 1));
        const ang = random(`a${i}`) * Math.PI * 2;
        const dist = 500 + random(`r${i}`) * 900;
        const sx = 540 + Math.cos(ang) * dist;
        const sy = LOGO_Y + LOGO_H / 2 + Math.sin(ang) * dist * 1.2;
        const tx = x0 + p.x * LOGO_W;
        const ty = LOGO_Y + p.y * LOGO_H;
        // leggero vortice durante l'avvicinamento
        const sw = Math.sin(t * Math.PI) * 60 * (random(`s${i}`) - 0.5);
        const x = mix(sx, tx, t) + sw;
        const y = mix(sy, ty, t) - sw;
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
              opacity: particelleOpacita * mix(0.2, 1, prog(f, rit, rit + 10, Easing.linear)),
            }}
          />
        );
      })}
      {/* logo reale */}
      <div
        style={{
          position: "absolute",
          left: x0,
          top: LOGO_Y,
          width: LOGO_W,
          height: LOGO_H,
          opacity: logoOpacita,
          transform: `scale(${mix(0.96, 1, logoOpacita)})`,
          filter: `drop-shadow(0 0 ${mix(40, 18, logoOpacita)}px rgba(122,60,255,0.45))`,
        }}
      >
        <Img src={img("logo")} style={{ width: "100%", height: "100%" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(105deg, transparent ${sweep - 12}%, rgba(255,255,255,0.75) ${sweep}%, transparent ${sweep + 12}%)`,
            WebkitMaskImage: `url(${img("logo")})`,
            maskImage: `url(${img("logo")})`,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            mixBlendMode: "screen",
          }}
        />
      </div>
      <Sequence from={58} durationInFrames={62} layout="none">
        <Scritto
          righe={["Il tuo prossimo sito web", "inizia da qui."]}
          seme="intro"
          veloce={1.9}
          top={1080}
          size={70}
          durata={62}
          accento={1}
          fontFamily={fontFamily}
          stileAccento={ACCENTO_TESTO}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

// ======================================================================
// IL DISPOSITIVO: monitor -> tablet -> smartphone (un unico oggetto che si trasforma)
// ======================================================================
const DESK = { w: 1000, h: 625, r: 22, b: 16 };
const TAB = { w: 640, h: 921, r: 46, b: 22 };
const TEL = { w: 430, h: 931, r: 64, b: 14 };

const SCROLL = ["d-hero", "d-webdesign", "d-progetti", "d-news-home"]; // ultima fermata: "Ultime News" in home
const FERMATE = [S2 + 58, S2 + 96, S2 + 134];

const Dispositivo: React.FC = () => {
  const f = useCurrentFrame();

  // ---- ingresso 3D del monitor
  const ing = prog(f, S2, S2 + 42);
  // ---- morph
  const m1 = prog(f, S3 + 40, S3 + 100, MORBIDA);
  const m2 = prog(f, S3 + 120, S3 + 180, MORBIDA);
  const dim = {
    w: mix(mix(DESK.w, TAB.w, m1), TEL.w, m2),
    h: mix(mix(DESK.h, TAB.h, m1), TEL.h, m2),
    r: mix(mix(DESK.r, TAB.r, m1), TEL.r, m2),
    b: mix(mix(DESK.b, TAB.b, m1), TEL.b, m2),
  };

  // ---- uscita per la scena 4 e ritorno per la 5
  const via = prog(f, S4, S4 + 22, Easing.in(Easing.cubic));
  const torna = prog(f, S5, S5 + 34);
  const presente = via < 1 || torna > 0;
  // rotazione finale che "lascia apparire" il logo
  const giro = prog(f, S5 + 58, S5 + 92, Easing.in(Easing.cubic));

  let rotY = interpolate(
    f,
    [S2, S2 + 42, S3, S3 + 70, S3 + 120, S3 + 150, S3 + 200],
    [-34, -14, -7, 16, -2, -16, -4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: MORBIDA },
  );
  let rotX = mix(38, 9, ing) - m1 * 4;
  let ty = mix(1100, 0, ing);
  let scala = mix(0.8, 1, ing);
  let opac = 1;
  if (f >= S4) {
    ty = mix(0, 1300, via);
    rotX = mix(rotX, 30, via);
    opac = 1 - via;
  }
  if (f >= S5) {
    const lento = interpolate(f, [S5, S5 + 58], [-24, 18], { extrapolateRight: "clamp" });
    rotY = mix(lento, 100, giro);
    rotX = mix(mix(25, 6, torna), 0, giro);
    ty = mix(mix(900, 40, torna), 40, giro);
    scala = mix(mix(0.85, 0.92, torna), 0.55, giro);
    opac = torna * (1 - prog(f, S5 + 68, S5 + 84, Easing.linear));
  }
  if (!presente || f < S2) return null;

  // ---- contenuto dello schermo
  let scrollY = 0;
  FERMATE.forEach((s) => {
    scrollY += prog(f, s, s + 16, Easing.bezier(0.5, 0, 0.1, 1));
  });
  // prima del morph torna in cima (hero), come un utente che risale
  scrollY = scrollY * (1 - prog(f, S3 + 2, S3 + 30, MORBIDA));
  const aTablet = prog(f, S3 + 58, S3 + 80, Easing.linear);
  const aTel = prog(f, S3 + 138, S3 + 160, Easing.linear);
  const fineScena4 = f >= S5;

  // ---- piedistallo del monitor che si scompone
  const rottura = prog(f, S3 + 8, S3 + 50, Easing.in(Easing.quad));
  const sheen = interpolate(f % 150, [0, 150], [-60, 160]);

  // frammenti geometrici che si staccano dalla cornice
  const frammenti = Array.from({ length: 10 }).map((_, i) => {
    const lato = i % 4;
    const px = lato === 0 ? random(`fx${i}`) : lato === 1 ? 1 : lato === 2 ? random(`fx${i}`) : 0;
    const py = lato === 0 ? 0 : lato === 1 ? random(`fy${i}`) : lato === 2 ? 1 : random(`fy${i}`);
    const p = prog(f, S3 + 30 + i * 2.3, S3 + 80 + i * 2.3, Easing.out(Easing.cubic));
    const dx = (px - 0.5) * 900 * p;
    const dy = (py - 0.5) * 900 * p;
    const z = 300 * p * random(`fz${i}`);
    const vis = p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
    const w = 40 + random(`fw${i}`) * 90;
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: `${px * 100}%`,
          top: `${py * 100}%`,
          width: w,
          height: w * (0.3 + random(`fh${i}`) * 0.5),
          border: `1.5px solid ${i % 2 ? VIOLA : BLU}`,
          background: "rgba(46,75,255,0.08)",
          transform: `translate(-50%,-50%) translate3d(${dx}px, ${dy}px, ${z}px) rotate(${p * 160 * (random(`fr${i}`) - 0.5)}deg)`,
          opacity: vis * 0.9,
        }}
      />
    );
  });

  return (
    <AbsoluteFill style={{ perspective: 2200, perspectiveOrigin: "50% 45%", opacity: opac }}>
      {/* alone sotto il dispositivo */}
      <div
        style={{
          position: "absolute",
          left: 540 - dim.w * 0.7,
          top: 1010 + dim.h * 0.42,
          width: dim.w * 1.4,
          height: 160,
          background: `radial-gradient(ellipse at center, rgba(90,70,255,0.35), transparent 70%)`,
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
        {/* piedistallo (solo monitor) */}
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
                opacity: (1 - rottura) * (1 - m1),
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
                opacity: (1 - rottura) * (1 - m1),
              }}
            />
          </>
        )}
        {f >= S3 && f < S4 && frammenti}
        {/* scocca */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: dim.r,
            background: "linear-gradient(145deg,#3b3d48 0%,#14151b 40%,#24252e 100%)",
            boxShadow: "0 60px 120px rgba(0,0,0,0.6), inset 0 0 0 1.5px rgba(255,255,255,0.12)",
          }}
        />
        {/* schermo */}
        <div
          style={{
            position: "absolute",
            inset: dim.b,
            borderRadius: Math.max(6, dim.r - dim.b),
            overflow: "hidden",
            background: "#000",
          }}
        >
          {/* desktop: scroll tra le sezioni */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1 - aTablet,
            }}
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: `${-scrollY * 100}%`, height: "100%" }}>
              {SCROLL.map((s, i) => (
                <Img
                  key={s}
                  src={img(s)}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: `${i * 100}%`,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top center",
                  }}
                />
              ))}
            </div>
          </div>
          <Img
            src={img("t-hero")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              opacity: aTablet * (1 - aTel),
            }}
          />
          <Img
            src={img("m-hero")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              opacity: fineScena4 ? 1 : aTel,
            }}
          />
          {/* riflesso */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(115deg, transparent ${sheen - 20}%, rgba(255,255,255,0.10) ${sheen}%, transparent ${sheen + 18}%)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(160deg, rgba(255,255,255,0.06), transparent 35%)",
            }}
          />
        </div>
        {/* isola dinamica (solo smartphone) */}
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
            opacity: m2,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ======================================================================
// SCENA 4: servizi e portfolio in mockup 3D
// ======================================================================
const SERVIZI = [
  { t: "Web Design", i: "d-webdesign" },
  { t: "Web Development", i: "d-webdev" },
  { t: "Product Design", i: "d-productdesign" },
  { t: "Branding", i: "d-branding" },
  { t: "News & Blog", i: "d-news" },
];
const PORTFOLIO = ["m-vigor", "m-news", "m-tennis", "m-barber", "d-articolo", "m-news2"];

const Servizi: React.FC = () => {
  const f = useCurrentFrame(); // locale: 0..180
  const BEAT = 32;
  const uscita = 1 - prog(f, 168, 180, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ opacity: uscita }}>
      {/* portfolio: piano isometrico di schede che scorre piano */}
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
          {PORTFOLIO.map((p, i) => {
            const mobile = p.startsWith("m-");
            const w = mobile ? 300 : 620;
            const h = mobile ? 650 : 388;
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
                  borderRadius: mobile ? 34 : 18,
                  overflow: "hidden",
                  border: "6px solid #1c1d25",
                  boxShadow: "30px 40px 60px rgba(0,0,0,0.6)",
                  transform: `translateZ(${mix(-400, 20 + random(`pz${i}`) * 60, ent)}px)`,
                  opacity: ent * 0.55,
                }}
              >
                <Img src={img(p)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,13,0.85) 0%, rgba(5,6,13,0.1) 40%, rgba(5,6,13,0.1) 70%, rgba(5,6,13,0.9) 100%)" }} />

      {/* servizi: una scheda grande per volta, con maschera animata e zoom */}
      {SERVIZI.map((s, i) => {
        const a = 8 + i * BEAT;
        const b = a + BEAT;
        const wipe = prog(f, a, a + 16, Easing.bezier(0.7, 0, 0.2, 1));
        const out = prog(f, b - 6, b + 8, Easing.bezier(0.7, 0, 0.2, 1));
        if (f < a || f > b + 8) return null;
        const zoom = interpolate(f, [a, b + 8], [1.0, 1.12]);
        const tilt = i % 2 ? 8 : -8;
        return (
          <AbsoluteFill key={s.t} style={{ perspective: 1800 }}>
            <div
              style={{
                position: "absolute",
                left: 70,
                top: 690,
                width: 940,
                height: 588,
                borderRadius: 22,
                overflow: "hidden",
                border: "10px solid #1c1d25",
                boxShadow: "0 50px 100px rgba(0,0,0,0.7), 0 0 80px rgba(122,60,255,0.25)",
                transform: `rotateY(${mix(tilt, tilt * 0.3, wipe)}deg) rotateX(6deg)`,
                clipPath: `inset(${out * 100}% 0 0 0 round 22px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`,
                }}
              >
                <Img
                  src={img(s.i)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})`, transformOrigin: "30% 40%" }}
                />
              </div>
            </div>
            {/* etichetta del servizio */}
            <div
              style={{
                position: "absolute",
                top: 1350,
                left: 0,
                right: 0,
                textAlign: "center",
                fontFamily,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  transform: `translateY(${(1 - prog(f, a + 4, a + 24)) * 110 + out * -110}%)`,
                }}
              >
                <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: 8, color: "#9EA3C0" }}>
                  0{i + 1} / 0{SERVIZI.length}
                </div>
                <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -3, color: BIANCO }}>{s.t}</div>
              </div>
            </div>
          </AbsoluteFill>
        );
      })}

      <Scritto
        righe={["Trasformiamo le tue idee", "in esperienze digitali."]}
        seme="servizi"
        veloce={1.5}
        top={250}
        size={74}
        durata={180}
        accento={1}
        fontFamily={fontFamily}
        stileAccento={ACCENTO_TESTO}
      />
    </AbsoluteFill>
  );
};

// ======================================================================
// SCENA 5: logo, frase finale e pulsante
// ======================================================================
const Outro: React.FC = () => {
  const f = useCurrentFrame(); // locale: 0..FINE-S5
  const DUR = FINE - S5;
  // il pulsante "respira" mentre resta a schermo
  const respiro = 1 + 0.03 * Math.sin(Math.max(0, f - 140) / 9) * prog(f, 140, 160);
  const L = 84; // il logo appare mentre il telefono finisce di ruotare
  const logo = prog(f, L, L + 26);
  const sweep = interpolate(f, [L + 10, L + 45], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const btn = prog(f, L + 30, L + 52);
  const giroLuce = f < L + 100 ? f - (L + 50) : (f - (L + 100)) % 60;
  const luccichio = interpolate(giroLuce, [0, 16], [-40, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = 760;
  const h = (w * 235) / 986;
  return (
    <AbsoluteFill>
      {/* lampo di luce nel punto in cui sparisce il telefono */}
      <div
        style={{
          position: "absolute",
          left: 540 - 500,
          top: 900 - 500,
          width: 1000,
          height: 1000,
          background: `radial-gradient(circle, rgba(160,140,255,0.55), transparent 60%)`,
          opacity: interpolate(f, [L - 8, L + 6, L + 40], [0, 1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - w / 2,
          top: 800,
          width: w,
          height: h,
          opacity: logo,
          transform: `scale(${mix(0.9, 1, logo)})`,
          filter: `drop-shadow(0 0 30px rgba(122,60,255,0.4))`,
        }}
      >
        <Img src={img("logo")} style={{ width: "100%", height: "100%" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(105deg, transparent ${sweep - 12}%, rgba(255,255,255,0.8) ${sweep}%, transparent ${sweep + 12}%)`,
            WebkitMaskImage: `url(${img("logo")})`,
            maskImage: `url(${img("logo")})`,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            mixBlendMode: "screen",
          }}
        />
      </div>

      <Sequence from={L + 4} layout="none">
        <Scritto
          righe={["È il momento di dare valore", "alla tua presenza online."]}
          seme="outro"
          veloce={1.6}
          top={330}
          size={68}
          durata={DUR - L - 4}
          accento={1}
          fontFamily={fontFamily}
          stileAccento={ACCENTO_TESTO}
        />
      </Sequence>

      <div
        style={{
          position: "absolute",
          top: 1160,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily,
          fontSize: 44,
          fontWeight: 600,
          color: "#C9CCE0",
          opacity: prog(f, L + 22, L + 40),
          transform: `translateY(${(1 - prog(f, L + 22, L + 40)) * 30}px)`,
        }}
      >
        Visita <span style={{ color: BIANCO, fontWeight: 800 }}>gigawebagency.it</span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1280,
          left: "50%",
          transform: `translateX(-50%) translateY(${(1 - btn) * 50}px) scale(${mix(0.85, 1, btn) * respiro})`,
          opacity: btn,
          padding: "34px 80px",
          borderRadius: 999,
          background: `linear-gradient(90deg, ${BLU}, ${VIOLA} 55%, ${MAGENTA})`,
          boxShadow: "0 20px 60px rgba(122,60,255,0.5)",
          fontFamily,
          fontSize: 46,
          fontWeight: 800,
          letterSpacing: 4,
          color: "white",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        SCOPRI GIGAWEB →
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
// EFFETTI SONORI sincronizzati con i movimenti: [frame, effetto, volume]
// (i tasti delle scritte digitate sono dentro i componenti di scrittura)
// ======================================================================
const CUE: Cue[] = [
  // 1 - intro: tensione, poi il logo si compone
  [2, "riser", 0.55],
  [58, "ding", 0.6],
  // 2 - monitor e scroll del sito
  [S2 - 4, "woosh", 0.7],
  [S2 + 36, "pop", 0.5],
  ...FERMATE.map((s): Cue => [s - 2, "swish", 0.5]),
  // 3 - trasformazione
  [S3 + 6, "woosh", 0.7],
  [S3 + 26, "shutter", 0.6], // il piedistallo si stacca
  [S3 + 30, "pop", 0.45],
  [S3 + 70, "pop", 0.55], // TABLET
  [S3 + 96, "swish", 0.5],
  [S3 + 150, "pop", 0.55], // SMARTPHONE
  [S3 + 180, "ding", 0.45],
  // 4 - servizi: scatto fotografico a ogni scheda
  [S4 - 6, "woosh", 0.7],
  ...[0, 1, 2, 3, 4].flatMap((i): Cue[] => [
    [S4 + 8 + i * 32, "shutter", 0.65],
    [S4 + 12 + i * 32, "click", 0.45],
  ]),
  // 5 - finale
  [S5 - 4, "woosh", 0.7],
  [S5 + 30, "riser", 0.5],
  [S5 + 84, "ding", 0.65],
  [S5 + 114, "pop", 0.6],
  [S5 + 150, "click", 0.4],
];

// ======================================================================
// COMPOSIZIONE
// ======================================================================
export const GigaWebSpot: React.FC = () => {
  const f = useCurrentFrame();
  const chiusura = 1 - prog(f, FINE - 14, FINE, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ backgroundColor: FONDO, opacity: chiusura }}>
      <Sfondo />
      <Sequence name="1 Intro logo" from={S1} durationInFrames={S2 - S1}>
        <Intro />
      </Sequence>
      <Dispositivo />
      <Sequence name="2 Testo desktop" from={S2 + 20} durationInFrames={S3 - S2 - 20}>
        <Ciclo
          parole={["Design.", "Tecnologia.", "Identità digitale."]}
          seme="ciclo"
          tieni={14}
          top={230}
          size={92}
          durata={S3 - S2 - 20}
          fontFamily={fontFamily}
          stileAccento={ACCENTO_TESTO}
        />
      </Sequence>
      <Sequence name="3 Testo responsive" from={S3 + 30} durationInFrames={S4 - S3 - 30}>
        <Righe righe={["Perfetto su", "ogni dispositivo."]} ritardi={[0, 8]} top={190} size={92} durata={S4 - S3 - 30} accento={1} />
        <ParolaCheCambia
          voci={[
            [0, "DESKTOP"],
            [40, "TABLET"],
            [120, "SMARTPHONE"],
          ]}
          top={1600}
          size={42}
          fontFamily={fontFamily}
          sfondo="rgba(255,255,255,0.06)"
        />
      </Sequence>
      <Sequence name="4 Servizi e portfolio" from={S4} durationInFrames={S5 - S4}>
        <Servizi />
      </Sequence>
      <Sequence name="5 Outro" from={S5} durationInFrames={FINE - S5}>
        <Outro />
      </Sequence>
      <EffettiSonori cue={CUE} />
    </AbsoluteFill>
  );
};
