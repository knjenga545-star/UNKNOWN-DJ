import { useCallback, useEffect, useRef, useState } from "react";
import { Disc3, Pause, Play, RotateCcw, Sparkles, Volume2, Zap } from "lucide-react";

type TrackId = "kick" | "snare" | "hat" | "bass";
type SoundId = "kick" | "snare" | "hat" | "clap" | "bassC" | "bassG" | "chord" | "laser";
type Pattern = Record<TrackId, boolean[]>;

const TRACKS: { id: TrackId; label: string; color: string; glow: string }[] = [
  { id: "kick", label: "KICK", color: "bg-acid", glow: "shadow-[0_0_12px_rgba(206,255,69,.45)]" },
  { id: "snare", label: "SNARE", color: "bg-violet-400", glow: "shadow-[0_0_12px_rgba(167,139,250,.45)]" },
  { id: "hat", label: "HAT", color: "bg-cyan-300", glow: "shadow-[0_0_12px_rgba(103,232,249,.4)]" },
  { id: "bass", label: "BASS", color: "bg-orange-400", glow: "shadow-[0_0_12px_rgba(251,146,60,.4)]" },
];

const PADS: { id: SoundId; label: string; detail: string; key: string; accent: string }[] = [
  { id: "kick", label: "KICK", detail: "SUB / 01", key: "A", accent: "from-acid/25 text-acid" },
  { id: "snare", label: "SNARE", detail: "CRACK / 02", key: "S", accent: "from-violet-400/25 text-violet-300" },
  { id: "clap", label: "CLAP", detail: "STACK / 03", key: "D", accent: "from-fuchsia-400/20 text-fuchsia-300" },
  { id: "hat", label: "HAT", detail: "CLOSED / 04", key: "F", accent: "from-cyan-300/20 text-cyan-200" },
  { id: "bassC", label: "BASS C", detail: "65.4 HZ", key: "Z", accent: "from-orange-400/20 text-orange-300" },
  { id: "bassG", label: "BASS G", detail: "98.0 HZ", key: "X", accent: "from-orange-400/20 text-orange-300" },
  { id: "chord", label: "CHORD", detail: "C MAJOR", key: "C", accent: "from-violet-400/25 text-violet-200" },
  { id: "laser", label: "LASER", detail: "FX SWEEP", key: "V", accent: "from-acid/20 text-acid" },
];

function emptyPattern(): Pattern {
  return {
    kick: Array(16).fill(false),
    snare: Array(16).fill(false),
    hat: Array(16).fill(false),
    bass: Array(16).fill(false),
  };
}

function demoPattern(): Pattern {
  const pattern = emptyPattern();
  [0, 4, 7, 8, 12].forEach((step) => (pattern.kick[step] = true));
  [4, 12].forEach((step) => (pattern.snare[step] = true));
  [0, 2, 4, 6, 8, 10, 12, 14].forEach((step) => (pattern.hat[step] = true));
  [0, 3, 6, 8, 11, 14].forEach((step) => (pattern.bass[step] = true));
  return pattern;
}

function envelope(gain: GainNode, time: number, peak: number, duration: number) {
  gain.gain.setValueAtTime(Math.max(peak, 0.0001), time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
}

function kick(ctx: AudioContext, out: AudioNode, time: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(155, time);
  osc.frequency.exponentialRampToValueAtTime(43, time + 0.14);
  envelope(gain, time, 0.95, 0.48);
  osc.connect(gain).connect(out);
  osc.start(time);
  osc.stop(time + 0.5);
}

function noiseHit(
  ctx: AudioContext,
  out: AudioNode,
  noise: AudioBuffer,
  time: number,
  duration: number,
  frequency: number,
  level: number,
  type: BiquadFilterType = "highpass",
) {
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noise;
  filter.type = type;
  filter.frequency.value = frequency;
  filter.Q.value = type === "bandpass" ? 0.8 : 0.3;
  envelope(gain, time, level, duration);
  source.connect(filter).connect(gain).connect(out);
  source.start(time, Math.random() * 0.5);
  source.stop(time + duration + 0.02);
}

function snare(ctx: AudioContext, out: AudioNode, noise: AudioBuffer, time: number) {
  noiseHit(ctx, out, noise, time, 0.2, 1450, 0.42);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(190, time);
  osc.frequency.exponentialRampToValueAtTime(115, time + 0.11);
  envelope(gain, time, 0.28, 0.13);
  osc.connect(gain).connect(out);
  osc.start(time);
  osc.stop(time + 0.15);
}

function clap(ctx: AudioContext, out: AudioNode, noise: AudioBuffer, time: number) {
  noiseHit(ctx, out, noise, time, 0.22, 1150, 0.38, "bandpass");
  noiseHit(ctx, out, noise, time + 0.022, 0.18, 1450, 0.25, "bandpass");
}

function bass(ctx: AudioContext, out: AudioNode, time: number, frequency: number) {
  const osc = ctx.createOscillator();
  const sub = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  sub.type = "sine";
  osc.frequency.value = frequency;
  sub.frequency.value = frequency / 2;
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(720, time);
  filter.frequency.exponentialRampToValueAtTime(170, time + 0.24);
  filter.Q.value = 4;
  envelope(gain, time, 0.2, 0.3);
  osc.connect(filter);
  sub.connect(filter);
  filter.connect(gain).connect(out);
  osc.start(time);
  sub.start(time);
  osc.stop(time + 0.32);
  sub.stop(time + 0.32);
}

function chord(ctx: AudioContext, out: AudioNode, time: number) {
  [261.63, 329.63, 392].forEach((frequency, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = index === 1 ? "sine" : "triangle";
    osc.frequency.value = frequency;
    osc.detune.value = index === 2 ? 5 : -3;
    envelope(gain, time, 0.075, 0.55);
    osc.connect(gain).connect(out);
    osc.start(time);
    osc.stop(time + 0.58);
  });
}

function laser(ctx: AudioContext, out: AudioNode, time: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(150, time);
  osc.frequency.exponentialRampToValueAtTime(1650, time + 0.34);
  osc.frequency.exponentialRampToValueAtTime(120, time + 0.58);
  filter.type = "bandpass";
  filter.frequency.value = 1200;
  filter.Q.value = 2;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.13, time + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.62);
  osc.connect(filter).connect(gain).connect(out);
  osc.start(time);
  osc.stop(time + 0.65);
}

export default function MiniDJ() {
  const [pattern, setPattern] = useState<Pattern>(demoPattern);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [bpm, setBpm] = useState(104);
  const [tone, setTone] = useState(82);
  const [volume, setVolume] = useState(72);
  const [activePads, setActivePads] = useState<SoundId[]>([]);
  const [audioReady, setAudioReady] = useState(false);
  const [audioError, setAudioError] = useState("");

  const audioRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const noiseRef = useRef<AudioBuffer | null>(null);
  const toneRef = useRef(tone);
  const volumeRef = useRef(volume);
  const patternRef = useRef<Pattern>(pattern);
  const bpmRef = useRef(bpm);
  const stepRef = useRef(0);
  const nextNoteTimeRef = useRef(0);
  const visualTimersRef = useRef<number[]>([]);
  const padTimersRef = useRef<number[]>([]);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);

  useEffect(() => {
    volumeRef.current = volume;
    const audio = audioRef.current;
    if (audio && masterRef.current) {
      masterRef.current.gain.setTargetAtTime((volume / 100) * 0.8, audio.currentTime, 0.02);
    }
  }, [volume]);

  useEffect(() => {
    toneRef.current = tone;
    const audio = audioRef.current;
    if (audio && filterRef.current) {
      const frequency = 320 * Math.pow(55, tone / 100);
      filterRef.current.frequency.setTargetAtTime(frequency, audio.currentTime, 0.025);
    }
  }, [tone]);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) {
        setAudioError("This browser does not support Web Audio. Try Chrome, Safari or Edge.");
        return null;
      }
      const ctx = new AudioContextClass();
      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const compressor = ctx.createDynamicsCompressor();
      const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let index = 0; index < data.length; index += 1) data[index] = Math.random() * 2 - 1;

      filter.type = "lowpass";
      filter.frequency.value = 320 * Math.pow(55, toneRef.current / 100);
      filter.Q.value = 0.5;
      master.gain.value = (volumeRef.current / 100) * 0.8;
      compressor.threshold.value = -12;
      compressor.knee.value = 16;
      compressor.ratio.value = 5;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.2;

      filter.connect(master).connect(compressor).connect(ctx.destination);
      audioRef.current = ctx;
      masterRef.current = master;
      filterRef.current = filter;
      noiseRef.current = noise;
    }
    if (audioRef.current.state === "suspended") void audioRef.current.resume();
    setAudioReady(true);
    setAudioError("");
    return audioRef.current;
  }, []);

  const playSound = useCallback((sound: SoundId, time?: number, step = 0) => {
    const ctx = audioRef.current;
    const out = filterRef.current;
    const noise = noiseRef.current;
    if (!ctx || !out || !noise) return;
    const at = time ?? ctx.currentTime;
    if (sound === "kick") kick(ctx, out, at);
    if (sound === "snare") snare(ctx, out, noise, at);
    if (sound === "clap") clap(ctx, out, noise, at);
    if (sound === "hat") noiseHit(ctx, out, noise, at, step % 4 === 2 ? 0.12 : 0.055, 7200, 0.16);
    if (sound === "bassC") bass(ctx, out, at, 65.41);
    if (sound === "bassG") bass(ctx, out, at, 98);
    if (sound === "chord") chord(ctx, out, at);
    if (sound === "laser") laser(ctx, out, at);
  }, []);

  const flashPad = useCallback((id: SoundId) => {
    setActivePads((current) => [...current, id]);
    const timer = window.setTimeout(() => {
      setActivePads((current) => {
        const index = current.indexOf(id);
        if (index < 0) return current;
        return [...current.slice(0, index), ...current.slice(index + 1)];
      });
    }, 130);
    padTimersRef.current.push(timer);
  }, []);

  const triggerPad = useCallback(
    (id: SoundId) => {
      const ctx = ensureAudio();
      if (!ctx) return;
      playSound(id);
      flashPad(id);
    },
    [ensureAudio, flashPad, playSound],
  );

  const scheduleStep = useCallback(
    (step: number, time: number) => {
      const currentPattern = patternRef.current;
      const triggered: SoundId[] = [];
      (Object.keys(currentPattern) as TrackId[]).forEach((track) => {
        if (!currentPattern[track][step]) return;
        if (track === "bass") {
          const sound: SoundId = step % 8 === 6 ? "bassG" : "bassC";
          playSound(sound, time, step);
          triggered.push(sound);
        } else {
          playSound(track, time, step);
          triggered.push(track);
        }
      });
      const ctx = audioRef.current;
      if (!ctx) return;
      const delay = Math.max(0, (time - ctx.currentTime) * 1000);
      const timer = window.setTimeout(() => {
        setCurrentStep(step);
        triggered.forEach(flashPad);
      }, delay);
      visualTimersRef.current.push(timer);
    },
    [flashPad, playSound],
  );

  const scheduler = useCallback(() => {
    const ctx = audioRef.current;
    if (!ctx) return;
    while (nextNoteTimeRef.current < ctx.currentTime + 0.12) {
      scheduleStep(stepRef.current, nextNoteTimeRef.current);
      nextNoteTimeRef.current += (60 / bpmRef.current) / 4;
      stepRef.current = (stepRef.current + 1) % 16;
    }
  }, [scheduleStep]);

  useEffect(() => {
    if (!isPlaying) return;
    const ctx = ensureAudio();
    if (!ctx) {
      setIsPlaying(false);
      return;
    }
    void ctx.resume();
    stepRef.current = 0;
    nextNoteTimeRef.current = ctx.currentTime + 0.06;
    scheduler();
    const timer = window.setInterval(scheduler, 25);
    return () => window.clearInterval(timer);
  }, [ensureAudio, isPlaying, scheduler]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || target.isContentEditable) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const pad = PADS.find((item) => item.key.toLowerCase() === event.key.toLowerCase());
      if (pad) {
        event.preventDefault();
        triggerPad(pad.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerPad]);

  useEffect(() => {
    return () => {
      visualTimersRef.current.forEach(window.clearTimeout);
      padTimersRef.current.forEach(window.clearTimeout);
      if (audioRef.current) void audioRef.current.close();
    };
  }, []);

  const updatePattern = (next: Pattern) => {
    patternRef.current = next;
    setPattern(next);
  };

  const toggleCell = (track: TrackId, step: number) => {
    const next = { ...patternRef.current, [track]: [...patternRef.current[track]] };
    next[track][step] = !next[track][step];
    updatePattern(next);
    if (!audioReady) ensureAudio();
  };

  const stop = () => {
    setIsPlaying(false);
    setCurrentStep(-1);
    visualTimersRef.current.forEach(window.clearTimeout);
    visualTimersRef.current = [];
  };

  const togglePlay = () => {
    if (isPlaying) {
      stop();
      return;
    }
    if (ensureAudio()) setIsPlaying(true);
  };

  const loadDemo = () => {
    const next = demoPattern();
    updatePattern(next);
    setBpm(104);
    if (!isPlaying && ensureAudio()) setIsPlaying(true);
  };

  const clear = () => {
    updatePattern(emptyPattern());
    stop();
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#0e0e13] shadow-[0_35px_100px_rgba(0,0,0,.55)]">
      <div className="h-1 bg-gradient-to-r from-acid via-violet-400 to-cyan-300" />
      <div className="pointer-events-none absolute inset-0 opacity-[.16] [background-image:radial-gradient(rgba(255,255,255,.28)_1px,transparent_1px)] [background-size:8px_8px]" />

      <div className="relative border-b border-white/10 bg-white/[.025] px-5 py-4 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-acid/30 bg-acid/10 text-acid">
              <Disc3 className={`h-5 w-5 ${isPlaying ? "animate-spin" : ""}`} style={{ animationDuration: "3s" }} />
            </div>
            <div>
              <p className="font-display text-xs font-semibold tracking-[.14em]">KR—01 <span className="text-white/35">/ POCKET RAVE UNIT</span></p>
              <p className="mt-1 text-[9px] tracking-[.24em] text-white/35">PLAYABLE WEB AUDIO CONTROLLER</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`flex h-5 items-end gap-[3px] ${isPlaying ? "" : "eq-paused"}`}>
              {[14, 20, 11, 18, 15].map((height, index) => (
                <span key={index} className="eq-bar w-[3px] rounded-full bg-acid" style={{ height }} />
              ))}
            </div>
            <div className="flex items-center gap-2 text-[9px] font-semibold tracking-[.18em] text-white/50">
              <span className={`h-1.5 w-1.5 rounded-full ${audioReady ? "bg-acid shadow-[0_0_8px_#ceff45]" : "bg-white/25"}`} />
              {audioReady ? "ENGINE ONLINE" : "SOUND STANDBY"}
            </div>
          </div>
        </div>
      </div>

      <div className="relative grid gap-7 p-5 sm:p-7 xl:grid-cols-[.85fr_1.15fr]">
        <div className="flex flex-col">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-[9px] font-semibold tracking-[.24em] text-white/35">01 / PERFORMANCE PADS</p>
              <p className="mt-1 text-xs text-white/55">Tap a pad or use your keyboard.</p>
            </div>
            <span className="rounded border border-white/10 px-2 py-1 text-[9px] tracking-widest text-white/35">4 × 2</span>
          </div>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {PADS.map((pad) => {
              const active = activePads.includes(pad.id);
              return (
                <button
                  key={pad.id}
                  type="button"
                  onClick={() => triggerPad(pad.id)}
                  aria-label={`Play ${pad.label} sound, keyboard ${pad.key}`}
                  className={`group relative flex aspect-[.92] min-h-[90px] flex-col justify-between overflow-hidden rounded-2xl border p-3 text-left transition duration-150 sm:min-h-[112px] ${
                    active
                      ? "pad-active scale-[.97] border-white/50 bg-white/15 shadow-[0_0_30px_rgba(206,255,69,.15)]"
                      : "border-white/10 bg-white/[.045] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[.075]"
                  }`}
                >
                  <span className={`absolute inset-0 bg-gradient-to-br ${pad.accent} ${active ? "opacity-100" : "opacity-50 group-hover:opacity-80"}`} />
                  <span className="relative flex items-start justify-between">
                    <span className="rounded-md border border-white/15 bg-black/20 px-1.5 py-0.5 font-mono text-[9px] text-white/60">{pad.key}</span>
                    <Zap className={`h-3 w-3 ${active ? "text-white" : "text-white/20"}`} />
                  </span>
                  <span className="relative">
                    <span className={`block font-display text-[10px] font-semibold sm:text-xs ${pad.accent.split(" ")[1]}`}>{pad.label}</span>
                    <span className="mt-1 block text-[7px] tracking-[.13em] text-white/35 sm:text-[8px]">{pad.detail}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
            <label className="block">
              <span className="mb-3 flex items-center justify-between text-[8px] font-semibold tracking-[.18em] text-white/40">
                TEMPO <span className="text-acid">{bpm}</span>
              </span>
              <input aria-label="Tempo in beats per minute" className="w-full" type="range" min="70" max="140" value={bpm} onChange={(event) => setBpm(Number(event.target.value))} />
              <span className="mt-2 block text-[8px] text-white/25">70—140 BPM</span>
            </label>
            <label className="block border-l border-white/10 pl-3">
              <span className="mb-3 flex items-center justify-between text-[8px] font-semibold tracking-[.18em] text-white/40">
                TONE <span className="text-violet-300">{tone}%</span>
              </span>
              <input aria-label="Tone filter" className="w-full" type="range" min="0" max="100" value={tone} onChange={(event) => setTone(Number(event.target.value))} />
              <span className="mt-2 block text-[8px] text-white/25">LOW—PASS</span>
            </label>
            <label className="block border-l border-white/10 pl-3">
              <span className="mb-3 flex items-center justify-between text-[8px] font-semibold tracking-[.18em] text-white/40">
                MASTER <Volume2 className="h-3 w-3" />
              </span>
              <input aria-label="Master volume" className="w-full" type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
              <span className="mt-2 block text-[8px] text-white/25">{volume}% LEVEL</span>
            </label>
          </div>
        </div>

        <div className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-black/25 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[9px] font-semibold tracking-[.24em] text-white/35">02 / STEP SEQUENCER</p>
              <p className="mt-1 text-xs text-white/55">Tap the grid. Build your loop.</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[.035] px-3 py-2 font-mono text-[10px]">
              <span className="text-white/30">BAR</span>
              <span className="text-acid">{String(Math.max(1, Math.floor(currentStep / 4) + 1)).padStart(2, "0")}</span>
              <span className="text-white/15">/</span>
              <span className="text-white/30">STEP</span>
              <span>{String(Math.max(0, currentStep) + 1).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto pb-3 [scrollbar-color:#444_transparent] [scrollbar-width:thin]">
            <div className="min-w-[580px]">
              <div className="mb-2 ml-[60px] grid grid-cols-16 gap-1.5">
                {Array.from({ length: 16 }, (_, index) => (
                  <span key={index} className={`h-1 rounded-full transition-colors ${index === currentStep ? "bg-acid shadow-[0_0_8px_#ceff45]" : index % 4 === 0 ? "bg-white/30" : "bg-white/10"}`} />
                ))}
              </div>
              <div className="space-y-2">
                {TRACKS.map((track) => (
                  <div key={track.id} className="grid grid-cols-[52px_1fr] items-center gap-2">
                    <span className="text-[9px] font-semibold tracking-[.16em] text-white/50">{track.label}</span>
                    <div className="grid grid-cols-16 gap-1.5">
                      {pattern[track.id].map((enabled, index) => (
                        <button
                          key={index}
                          type="button"
                          aria-label={`${track.label} step ${index + 1}: ${enabled ? "on" : "off"}`}
                          aria-pressed={enabled}
                          onClick={() => toggleCell(track.id, index)}
                          className={`relative h-8 rounded-[5px] border transition duration-100 ${
                            enabled
                              ? `${track.color} ${track.glow} border-transparent`
                              : index % 4 === 0
                                ? "border-white/15 bg-white/[.085] hover:bg-white/15"
                                : "border-white/10 bg-white/[.045] hover:bg-white/10"
                          } ${currentStep === index ? "ring-1 ring-white/80 ring-offset-2 ring-offset-[#111116]" : ""}`}
                        >
                          {currentStep === index && <span className="absolute inset-x-1 -bottom-1 h-px bg-white" />}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="ml-[60px] mt-3 grid grid-cols-4 text-[8px] tracking-[.18em] text-white/25">
                <span>BEAT 01</span><span>BEAT 02</span><span>BEAT 03</span><span>BEAT 04</span>
              </div>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={togglePlay}
              className={`flex min-w-[116px] items-center justify-center gap-2 rounded-xl px-5 py-3 font-display text-[10px] font-bold tracking-wider transition ${
                isPlaying ? "bg-white text-black hover:bg-white/85" : "bg-acid text-black shadow-[0_0_24px_rgba(206,255,69,.18)] hover:shadow-[0_0_32px_rgba(206,255,69,.35)]"
              }`}
            >
              {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
              {isPlaying ? "PAUSE" : "PLAY LOOP"}
            </button>
            <button type="button" onClick={loadDemo} className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-[10px] font-semibold tracking-wider text-white/70 transition hover:border-violet-300/50 hover:bg-violet-400/10 hover:text-white">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" /> DEMO BEAT
            </button>
            <button type="button" onClick={clear} className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-[10px] font-semibold tracking-wider text-white/45 transition hover:border-white/30 hover:text-white">
              <RotateCcw className="h-3.5 w-3.5" /> CLEAR
            </button>
            <div className="ml-auto flex gap-1.5">
              {[0, 1, 2, 3].map((beat) => (
                <span key={beat} className={`h-2 w-2 rounded-full transition ${currentStep >= 0 && Math.floor(currentStep / 4) === beat ? "bg-acid shadow-[0_0_9px_#ceff45]" : "bg-white/10"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col gap-2 border-t border-white/10 bg-black/20 px-5 py-3 text-[9px] tracking-[.13em] text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <span>KEYBOARD: <span className="text-white/65">A S D F</span> / <span className="text-white/65">Z X C V</span> TO TRIGGER PADS</span>
        <span className="flex items-center gap-2"><Volume2 className="h-3 w-3" /> HEADPHONES RECOMMENDED · SOUND STARTS AFTER YOUR FIRST TAP</span>
      </div>
      {audioError && <p className="relative border-t border-red-400/20 bg-red-400/10 px-6 py-3 text-sm text-red-200">{audioError}</p>}
    </div>
  );
}