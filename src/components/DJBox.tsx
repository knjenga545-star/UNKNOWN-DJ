import { useEffect, useRef, useState } from "react";

/* ---------- Web Audio engine (synthesised sounds, no files needed) ---------- */
let ctx: AudioContext | null = null;
let noiseBuf: AudioBuffer | null = null;

function getCtx(): AudioContext {
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    ctx = new AC();
    const len = ctx.sampleRate;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(
  c: AudioContext,
  t: number,
  freq: number,
  dur: number,
  type: OscillatorType,
  vol: number,
  endFreq?: number
) {
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(
  c: AudioContext,
  t: number,
  dur: number,
  filter: BiquadFilterType,
  freq: number,
  vol: number
) {
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f);
  f.connect(g);
  g.connect(c.destination);
  src.start(t);
  src.stop(t + dur + 0.05);
}

type Sound = (c: AudioContext, t: number) => void;

const SOUNDS: Record<string, Sound> = {
  kick: (c, t) => tone(c, t, 150, 0.5, "sine", 1, 40),
  snare: (c, t) => {
    noise(c, t, 0.2, "highpass", 1000, 0.6);
    tone(c, t, 180, 0.12, "triangle", 0.5);
  },
  hat: (c, t) => noise(c, t, 0.05, "highpass", 7000, 0.35),
  clap: (c, t) => noise(c, t, 0.18, "bandpass", 1500, 0.8),
  bass: (c, t) => tone(c, t, 55, 0.35, "sawtooth", 0.35),
  siren: (c, t) => tone(c, t, 400, 0.8, "sawtooth", 0.2, 1200),
  laser: (c, t) => tone(c, t, 1800, 0.3, "square", 0.12, 200),
  horn: (c, t) => tone(c, t, 311, 0.6, "sawtooth", 0.18),
  // melodic pad notes
  c4: (c, t) => tone(c, t, 261.63, 0.5, "square", 0.12),
  e4: (c, t) => tone(c, t, 329.63, 0.5, "square", 0.12),
  g4: (c, t) => tone(c, t, 392.0, 0.5, "square", 0.12),
  c5: (c, t) => tone(c, t, 523.25, 0.6, "square", 0.12),
};

const PADS = [
  { label: "KICK", sound: "kick", color: "from-fuchsia-500 to-pink-600", key: "Q" },
  { label: "SNARE", sound: "snare", color: "from-cyan-400 to-blue-600", key: "W" },
  { label: "HAT", sound: "hat", color: "from-lime-300 to-emerald-500", key: "E" },
  { label: "CLAP", sound: "clap", color: "from-amber-400 to-orange-600", key: "R" },
  { label: "BASS", sound: "bass", color: "from-violet-500 to-indigo-700", key: "A" },
  { label: "SIREN", sound: "siren", color: "from-rose-400 to-red-600", key: "S" },
  { label: "LASER", sound: "laser", color: "from-sky-300 to-cyan-500", key: "D" },
  { label: "HORN", sound: "horn", color: "from-yellow-300 to-amber-500", key: "F" },
];

const NOTES = [
  { label: "C4", sound: "c4" },
  { label: "E4", sound: "e4" },
  { label: "G4", sound: "g4" },
  { label: "C5", sound: "c5" },
];

const ROWS = [
  { name: "KICK", sound: "kick" },
  { name: "CLAP", sound: "clap" },
  { name: "HAT", sound: "hat" },
  { name: "BASS", sound: "bass" },
];

const STEPS = 16;

const defaultPattern = (): boolean[][] => [
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0].map(Boolean),
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0].map(Boolean),
  [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0].map(Boolean),
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0].map(Boolean),
];

export default function DJBox() {
  const [pattern, setPattern] = useState<boolean[][]>(defaultPattern);
  const [playing, setPlaying] = useState(false);
  const [bpm, setBpm] = useState(124);
  const [step, setStep] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const patternRef = useRef(pattern);
  patternRef.current = pattern;
  const stepRef = useRef(0);

  const trigger = (sound: string, key?: string) => {
    const c = getCtx();
    SOUNDS[sound]?.(c, c.currentTime);
    if (key) {
      setFlash(key);
      setTimeout(() => setFlash((f) => (f === key ? null : f)), 120);
    }
  };

  // Sequencer loop
  useEffect(() => {
    if (!playing) return;
    const ms = (60000 / bpm) / 4;
    const id = window.setInterval(() => {
      const s = stepRef.current;
      const c = getCtx();
      const t = c.currentTime + 0.01;
      patternRef.current.forEach((row, r) => {
        if (row[s]) SOUNDS[ROWS[r].sound](c, t);
      });
      setStep(s);
      stepRef.current = (s + 1) % STEPS;
    }, ms);
    return () => {
      window.clearInterval(id);
    };
  }, [playing, bpm]);

  // Keyboard shortcuts for pads
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const pad = PADS.find((p) => p.key === e.key.toUpperCase());
      if (pad) trigger(pad.sound, pad.key);
      if (e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleCell = (r: number, s: number) => {
    setPattern((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((v, si) => (si === s ? !v : v)) : row))
    );
  };

  const clearPattern = () => setPattern(ROWS.map(() => Array(STEPS).fill(false)));

  return (
    <div className="relative rounded-3xl border border-cyan-400/30 bg-slate-950/70 p-5 sm:p-8 shadow-[0_0_60px_-10px_rgba(34,211,238,0.45)] backdrop-blur-xl">
      {/* header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-cyan-300">MINI DJ BOX v1.0</p>
          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Play it. <span className="neon-text">Remix it.</span>
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`h-3 w-3 rounded-full ${
              playing ? "bg-lime-400 shadow-[0_0_12px_#a3e635]" : "bg-slate-600"
            }`}
          />
          <span className="font-mono text-xs text-slate-300">{playing ? "LIVE" : "STANDBY"}</span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Pads */}
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
            Pads — click or press Q W E R A S D F
          </p>
          <div className="grid grid-cols-4 gap-3">
            {PADS.map((p) => (
              <button
                key={p.key}
                onMouseDown={() => trigger(p.sound, p.key)}
                onTouchStart={() => trigger(p.sound, p.key)}
                className={`group relative aspect-square select-none rounded-2xl bg-gradient-to-br ${p.color} p-2 text-white shadow-lg transition-transform duration-75 active:scale-90 ${
                  flash === p.key ? "scale-95 brightness-150" : ""
                }`}
              >
                <span className="absolute inset-0 rounded-2xl bg-white/0 transition group-hover:bg-white/10" />
                <span className="relative block font-display text-xs font-bold tracking-wider sm:text-sm">
                  {p.label}
                </span>
                <span className="relative mt-1 block font-mono text-[10px] opacity-70">{p.key}</span>
              </button>
            ))}
          </div>

          <div className="mt-4">
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              Melody keys
            </p>
            <div className="grid grid-cols-4 gap-2">
              {NOTES.map((n) => (
                <button
                  key={n.label}
                  onMouseDown={() => trigger(n.sound)}
                  className="rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/10 py-2 font-mono text-sm text-fuchsia-200 transition hover:bg-fuchsia-500/30 active:scale-95"
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Sequencer */}
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setPlaying((p) => !p)}
              className={`rounded-full px-6 py-2 font-display text-sm font-bold tracking-wider transition ${
                playing
                  ? "bg-rose-500 text-white shadow-[0_0_20px_#f43f5e]"
                  : "bg-cyan-400 text-slate-950 shadow-[0_0_20px_#22d3ee] hover:bg-cyan-300"
              }`}
            >
              {playing ? "■ STOP" : "▶ PLAY"}
            </button>
            <button
              onClick={clearPattern}
              className="rounded-full border border-slate-600 px-4 py-2 font-mono text-xs text-slate-300 hover:border-slate-400"
            >
              CLEAR
            </button>
            <button
              onClick={() => setPattern(defaultPattern())}
              className="rounded-full border border-slate-600 px-4 py-2 font-mono text-xs text-slate-300 hover:border-slate-400"
            >
              RESET BEAT
            </button>

          </div>

          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-slate-400">
              <span>Tempo</span>
              <span className="text-fuchsia-300">{bpm} BPM</span>
            </div>
            <input
              type="range"
              min={80}
              max={170}
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-full accent-fuchsia-400"
            />
          </div>

          <div className="space-y-2 overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-4">
            {ROWS.map((row, r) => (
              <div key={row.name} className="flex items-center gap-2">
                <span className="w-12 shrink-0 font-mono text-[10px] text-slate-400">{row.name}</span>
                <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: `repeat(${STEPS}, minmax(0,1fr))` }}>
                  {pattern[r].map((on, s) => (
                    <button
                      key={s}
                      onClick={() => {
                        toggleCell(r, s);
                        if (!on) trigger(row.sound);
                      }}
                      className={`aspect-square rounded-md border transition ${
                        on
                          ? "border-cyan-300 bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
                          : "border-slate-700 bg-slate-800/60 hover:border-slate-500"
                      } ${
                        playing && step === s ? "ring-2 ring-white ring-offset-1 ring-offset-black" : ""
                      } ${s % 4 === 0 ? "border-l-slate-500" : ""}`}
                      aria-label={`${row.name} step ${s + 1}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Visualizer */}
          <div className="mt-4 flex h-16 items-end justify-between gap-1 rounded-2xl border border-white/10 bg-black/40 p-2">
            {Array.from({ length: 32 }).map((_, i) => (
              <span
                key={i}
                className="eq-bar w-full rounded-t bg-gradient-to-t from-fuchsia-500 to-cyan-300"
                style={{
                  animationDelay: `${(i * 37) % 500}ms`,
                  animationPlayState: playing ? "running" : "paused",
                  height: playing ? undefined : "8%",
                }}
              />
            ))}
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Tap the grid to build your beat. Space bar = play/stop. Want this sound live at your event? Book below.
          </p>
        </div>
      </div>
    </div>
  );
}
