// Strumenti riutilizzabili: testi digitati lettera per lettera, parole che si susseguono
// (scrivi -> cancella -> scrivi) ed effetti sonori. Tutto e' deterministico (random con seme).
import React from "react";
import { Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";

export const sfx = (nome: string) => staticFile(`sfx/${nome}.wav`);

// tempi (in frame) di ogni lettera, irregolari come una persona che scrive
export const tempiDigitazione = (testo: string, seme: string, partenza = 0, veloce = 1) => {
  let t = partenza;
  return [...testo].map((ch, i) => {
    t += (1.1 + random(`${seme}-${i}`) * 1.3 + (ch === " " ? 1.1 : 0) + (/[.,!?]/.test(ch) ? 1.5 : 0)) / veloce;
    return Math.round(t);
  });
};

const quante = (tempi: number[], f: number) => tempi.filter((t) => t <= f).length;

// suono di un tasto per ogni lettera
export const SuoniTasti: React.FC<{ tempi: number[]; seme: string; volume?: number }> = ({ tempi, seme, volume = 0.45 }) => (
  <>
    {tempi.map((t, i) => (
      <Sequence key={i} from={t} durationInFrames={6} layout="none">
        <Audio
          src={sfx(`tasto${1 + Math.floor(random(`${seme}-s${i}`) * 4)}`)}
          volume={volume * (0.8 + random(`${seme}-v${i}`) * 0.4)}
        />
      </Sequence>
    ))}
  </>
);

// effetti sonori in punti precisi: [frame, nome, volume]
export type Cue = [number, string, number];
export const EffettiSonori: React.FC<{ cue: Cue[] }> = ({ cue }) => (
  <>
    {cue.map(([da, nome, vol], i) => (
      <Sequence key={i} from={Math.max(0, da)} durationInFrames={70} layout="none">
        <Audio src={sfx(nome)} volume={vol} />
      </Sequence>
    ))}
  </>
);

const Cursore: React.FC<{ visibile: boolean }> = ({ visibile }) => {
  const f = useCurrentFrame();
  return (
    <span
      style={{
        display: "inline-block",
        width: "0.07em",
        height: "0.9em",
        marginLeft: "0.04em",
        marginRight: "-0.11em",
        verticalAlign: "-0.08em",
        background: "currentColor",
        opacity: visibile && f % 16 < 9 ? 1 : 0,
      }}
    />
  );
};

type StileTesto = {
  top: number;
  size: number;
  fontFamily: string;
  colore?: string;
  stileAccento?: React.CSSProperties;
};

// ---------------------------------------------------------------------
// Righe digitate una dopo l'altra (con suoni), poi breve dissolvenza
// ---------------------------------------------------------------------
export const pianoRighe = (righe: string[], seme: string, inizio = 0, veloce = 1) => {
  const tempi: number[][] = [];
  let t = inizio;
  righe.forEach((r, i) => {
    const tt = tempiDigitazione(r, `${seme}-${i}`, t, veloce);
    tempi.push(tt);
    t = tt[tt.length - 1] + 6;
  });
  return { tempi, fine: t };
};

export const Scritto: React.FC<
  StileTesto & { righe: string[]; seme: string; durata: number; accento?: number; inizio?: number; veloce?: number; suoni?: boolean }
> = ({ righe, seme, durata, accento, inizio = 0, veloce = 1, suoni = true, top, size, fontFamily, colore = "#F5F5FA", stileAccento }) => {
  const f = useCurrentFrame();
  const { tempi } = pianoRighe(righe, seme, inizio, veloce);
  const uscita = 1 - interpolate(f, [durata - 12, durata], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  // riga su cui sta il cursore
  let attiva = righe.length - 1;
  for (let i = 0; i < righe.length; i++) {
    if (quante(tempi[i], f) < righe[i].length) {
      attiva = i;
      break;
    }
  }
  return (
    <>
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
          lineHeight: 1.1,
          letterSpacing: -2,
          color: colore,
          opacity: uscita,
          transform: `translateY(${(1 - uscita) * -24}px)`,
        }}
      >
        {righe.map((r, i) => {
          const n = quante(tempi[i], f);
          if (n === 0 && i !== attiva) return <div key={i} style={{ visibility: "hidden" }}>{r}</div>;
          return (
            <div key={i}>
              <span style={i === accento ? stileAccento : undefined}>{r.slice(0, n)}</span>
              <Cursore visibile={i === attiva && f >= inizio - 6} />
              <span style={{ opacity: 0 }}>{r.slice(n)}</span>
            </div>
          );
        })}
      </div>
      {suoni && tempi.map((tt, i) => <SuoniTasti key={i} tempi={tt} seme={`${seme}-${i}`} />)}
    </>
  );
};

// ---------------------------------------------------------------------
// Parole che si susseguono: scrive, tiene, cancella, scrive la successiva.
// L'ultima resta.
// ---------------------------------------------------------------------
export const pianoCiclo = (parole: string[], seme: string, tieni = 16, inizio = 0) => {
  const fasi: { parola: string; tempi: number[]; cancellaDa: number; cancellaA: number }[] = [];
  let t = inizio;
  parole.forEach((p, i) => {
    const tempi = tempiDigitazione(p, `${seme}-${i}`, t);
    const fineScrittura = tempi[tempi.length - 1];
    const ultima = i === parole.length - 1;
    const cancellaDa = ultima ? Infinity : fineScrittura + tieni;
    const cancellaA = ultima ? Infinity : cancellaDa + Math.ceil(p.length * 0.8);
    fasi.push({ parola: p, tempi, cancellaDa, cancellaA });
    t = ultima ? fineScrittura : cancellaA + 4;
  });
  return { fasi, fine: t };
};

export const Ciclo: React.FC<
  StileTesto & { parole: string[]; seme: string; durata: number; tieni?: number; accentoUltima?: boolean; inizio?: number }
> = ({ parole, seme, durata, tieni = 16, accentoUltima = true, inizio = 0, top, size, fontFamily, colore = "#F5F5FA", stileAccento }) => {
  const f = useCurrentFrame();
  const { fasi } = pianoCiclo(parole, seme, tieni, inizio);
  const uscita = 1 - interpolate(f, [durata - 12, durata], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  // fase corrente
  let idx = 0;
  for (let i = 0; i < fasi.length; i++) {
    if (f >= fasi[i].tempi[0] - 2) idx = i;
  }
  const fase = fasi[idx];
  let n = quante(fase.tempi, f);
  if (f >= fase.cancellaDa) {
    const tolte = Math.floor(interpolate(f, [fase.cancellaDa, fase.cancellaA], [0, fase.parola.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    n = fase.parola.length - tolte;
  }
  const ultima = idx === fasi.length - 1;
  // suoni: tasti in scrittura, tasto rapido ogni 2 lettere in cancellazione
  const suoniCancella = fasi
    .filter((fa) => Number.isFinite(fa.cancellaDa))
    .flatMap((fa) => Array.from({ length: Math.ceil(fa.parola.length / 2) }).map((_, k) => fa.cancellaDa + k * 2));
  return (
    <>
      <div
        style={{
          position: "absolute",
          top,
          left: 60,
          right: 60,
          textAlign: "center",
          fontFamily,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.1,
          letterSpacing: -2,
          color: colore,
          opacity: uscita,
          whiteSpace: "nowrap",
        }}
      >
        {/* selezione in evidenza durante la cancellazione */}
        <span style={ultima && accentoUltima ? stileAccento : undefined}>{fase.parola.slice(0, n)}</span>
        <Cursore visibile />
      </div>
      {fasi.map((fa, i) => (
        <SuoniTasti key={i} tempi={fa.tempi} seme={`${seme}-${i}`} />
      ))}
      <SuoniTasti tempi={suoniCancella} seme={`${seme}-del`} volume={0.3} />
    </>
  );
};

// ---------------------------------------------------------------------
// Etichetta che cambia parola con una maschera verticale (per le scene a tempo)
// ---------------------------------------------------------------------
export const ParolaCheCambia: React.FC<
  StileTesto & { voci: [number, string][]; sfondo?: string }
> = ({ voci, top, size, fontFamily, colore = "#F5F5FA", sfondo }) => {
  const f = useCurrentFrame();
  let idx = -1;
  voci.forEach(([da], i) => {
    if (f >= da) idx = i;
  });
  if (idx < 0) return null;
  const [da, testo] = voci[idx];
  const p = interpolate(f, [da, da + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const prima = idx > 0 ? voci[idx - 1][1] : null;
  const ingresso = interpolate(f, [voci[0][0], voci[0][0] + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: ingresso }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "14px 44px",
          borderRadius: 999,
          background: sfondo,
          border: "1.5px solid rgba(255,255,255,0.2)",
          fontFamily,
          fontWeight: 800,
          fontSize: size,
          letterSpacing: 6,
          color: colore,
          height: size * 1.25 + 28,
          minWidth: size * 7,
          textAlign: "center",
        }}
      >
        {prima && idx > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 14, transform: `translateY(${-p * 130}%)`, opacity: 1 - p }}>{prima}</div>
        )}
        <div style={{ transform: `translateY(${(1 - p) * 130}%)` }}>{testo}</div>
      </div>
    </div>
  );
};
