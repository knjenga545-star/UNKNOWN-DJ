import { useState } from "react";
import DJBox from "./components/DJBox";

const PHONE_DISPLAY = "0718 455 160";
const PHONE_TEL = "+254718455160";
const WHATSAPP = "254718455160";
const INSTAGRAM = "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=x7z0bxe";
const YOUTUBE = "https://www.youtube.com/@FlexKiranja-em6qp";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61556796876362";

const PACKAGES = [
  {
    name: "Club Nights",
    price: "20k – 50k",
    desc: "Peak-hour energy for clubs, bars and lounges. Genre-blending sets that keep the floor moving.",
    perks: ["3–4 hour set", "Pro sound & mixing rig", "Crowd reading & requests", "Set tailored to your venue"],
    accent: "from-fuchsia-500 to-violet-600",
    featured: false,
  },
  {
    name: "Weddings",
    price: "25k",
    desc: "A seamless wedding soundtrack — from the first dance to the last song of the night.",
    perks: ["Ceremony + reception coverage", "Song list planning", "MC / announcements", "Full-night entertainment"],
    accent: "from-cyan-400 to-blue-600",
    featured: true,
  },
  {
    name: "Events & Parties",
    price: "30k – 100k",
    desc: "Birthdays, corporate events, product launches and private parties. Fully customised production.",
    perks: ["Custom production & lighting", "Extended hours available", "MC & host services", "Dedicated event planning"],
    accent: "from-lime-300 to-emerald-500",
    featured: false,
  },
];

const bookingLink = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Home", "#top"],
    ["About", "#about"],
    ["Pricing", "#pricing"],
    ["Mini DJ Box", "#play"],
    ["Book", "#book"],
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-display text-lg font-black tracking-widest text-white">
          DJ<span className="neon-text">·KR</span>
        </a>
        <ul className="hidden gap-7 md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="font-mono text-xs uppercase tracking-widest text-slate-300 transition hover:text-cyan-300">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden rounded-full border border-cyan-400/50 px-4 py-2 font-mono text-xs text-cyan-200 hover:bg-cyan-400/10 sm:inline-block"
          >
            {PHONE_DISPLAY}
          </a>
          <button onClick={() => setOpen(!open)} className="rounded-md border border-white/20 px-3 py-1.5 text-white md:hidden">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="flex flex-col gap-4 border-t border-white/10 bg-slate-950/95 px-6 py-5 md:hidden">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="font-mono text-sm uppercase tracking-widest text-slate-200">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-fuchsia-600/30 blur-[120px] animate-float" />
      <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-cyan-500/30 blur-[120px] animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1.5 font-mono text-xs tracking-widest text-cyan-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" /> AVAILABLE FOR BOOKINGS
          </p>
          <h1 className="font-display text-5xl font-black leading-none text-white sm:text-7xl">
            DJ <span className="neon-text">KIRANJA</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Clubs, weddings, birthdays and corporate events. I bring the sound, the energy and the
            vibe — so your night becomes the one everyone talks about.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#book" className="rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-7 py-3 font-display text-sm font-bold tracking-wider text-slate-950 shadow-[0_0_30px_-5px_#e879f9] transition hover:scale-105">
              BOOK ME NOW
            </a>
            <a href="#play" className="rounded-full border border-white/30 px-7 py-3 font-display text-sm font-bold tracking-wider text-white transition hover:border-cyan-300 hover:text-cyan-300">
              PLAY THE DJ BOX ▶
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="social-chip">Instagram</a>
            <a href={YOUTUBE} target="_blank" rel="noreferrer" className="social-chip">YouTube</a>
            <a href={FACEBOOK} target="_blank" rel="noreferrer" className="social-chip">Facebook</a>
          </div>
        </div>

        {/* UNKNOWN DJs image */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/40 via-fuchsia-500/40 to-lime-400/40 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_0_80px_-10px_#a855f7]">
            <img
              src="/images/unknown-djs.png"
              alt="UNKNOWN DJs — DJ Kiranja"
              className="w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-black/70 px-4 py-2 font-mono text-xs text-cyan-300 backdrop-blur">
              ● NOW PLAYING: <span className="text-white">Your Favourite Track</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const stats = [
    ["100+", "Events Played"],
    ["3", "Event Types Covered"],
    ["24/7", "Booking Support"],
  ];
  return (
    <section id="about" className="relative px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-fuchsia-300">// ABOUT THE DJ</p>
          <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
            Sound that <span className="neon-text">moves people.</span>
          </h2>
          <p className="mt-6 leading-relaxed text-slate-300">
            I'm DJ Kiranja, one half of <span className="text-cyan-300">UNKNOWN DJs</span> — a mixing-obsessed
            selector who reads the room and builds every set around the people in it. From packed club floors
            to intimate wedding receptions, my job is simple: keep the energy right, the music flowing and
            the night unforgettable.
          </p>
          <p className="mt-4 leading-relaxed text-slate-300">
            Follow my mixes and live sets on Instagram, YouTube and Facebook — then book me for your next event.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map(([n, l]) => (
            <div key={l} className="glass rounded-2xl p-6 text-center lg:text-left">
              <p className="font-display text-4xl font-black neon-text">{n}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-slate-400">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-cyan-300">// PACKAGES</p>
          <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
            Hire the <span className="neon-text">DJ</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">Transparent pricing in KSh. Final quote depends on date, location and duration.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PACKAGES.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col overflow-hidden rounded-3xl border p-8 backdrop-blur-xl transition hover:-translate-y-2 ${
                p.featured
                  ? "border-cyan-300/60 bg-slate-900/80 shadow-[0_0_60px_-10px_rgba(34,211,238,0.5)]"
                  : "border-white/10 bg-slate-900/50"
              }`}
            >
              {p.featured && (
                <span className="absolute right-4 top-4 rounded-full bg-cyan-400 px-3 py-1 font-mono text-[10px] font-bold text-slate-950">
                  MOST BOOKED
                </span>
              )}
              <div className={`mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r ${p.accent}`} />
              <h3 className="font-display text-2xl font-bold text-white">{p.name}</h3>
              <p className="mt-2 font-display text-4xl font-black text-white">
                <span className="text-lg font-mono text-slate-400">KSh </span>
                {p.price}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{p.desc}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex gap-3">
                    <span className="text-cyan-300">◆</span> {perk}
                  </li>
                ))}
              </ul>
              <a
                href={bookingLink(`Hi DJ Kiranja, I'd like to book you for a ${p.name} event.`)}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 block rounded-full py-3 text-center font-display text-sm font-bold tracking-wider transition ${
                  p.featured
                    ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                    : "border border-white/20 text-white hover:border-cyan-300 hover:text-cyan-300"
                }`}
              >
                BOOK {p.name.toUpperCase()}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlaySection() {
  return (
    <section id="play" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-lime-300">// INTERACTIVE</p>
          <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
            Try the <span className="neon-text">Mini DJ Box</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Build a beat, hit the pads and make your own mix. Tap the screen first to wake up the sound.
          </p>
        </div>
        <DJBox />
      </div>
    </section>
  );
}

function Book() {
  const [form, setForm] = useState({ name: "", type: "Club Nights", date: "", location: "", message: "" });
  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi DJ Kiranja! I'd like to book you.\n\nName: ${form.name}\nEvent: ${form.type}\nDate: ${form.date}\nLocation: ${form.location}\nDetails: ${form.message}`;
    window.open(bookingLink(msg), "_blank");
  };

  const input =
    "w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:shadow-[0_0_20px_-5px_#22d3ee]";

  return (
    <section id="book" className="relative px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-fuchsia-300">// BOOKING</p>
          <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
            Let's make your event <span className="neon-text">legendary.</span>
          </h2>
          <p className="mt-5 text-slate-300">
            Fill in the form and it opens WhatsApp with your details ready to send. Or call me directly.
          </p>
          <a href={`tel:${PHONE_TEL}`} className="mt-8 inline-block rounded-2xl border border-cyan-400/40 bg-cyan-400/10 px-6 py-4">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400">Call / WhatsApp</p>
            <p className="font-display text-2xl font-bold text-cyan-200">{PHONE_DISPLAY}</p>
          </a>
        </div>

        <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
          <input required placeholder="Your name" value={form.name} onChange={update("name")} className={input} />
          <select value={form.type} onChange={update("type")} className={input}>
            <option>Club Nights</option>
            <option>Weddings</option>
            <option>Events & Parties</option>
          </select>
          <div className="grid gap-4 sm:grid-cols-2">
            <input required type="date" value={form.date} onChange={update("date")} className={input} />
            <input required placeholder="Location" value={form.location} onChange={update("location")} className={input} />
          </div>
          <textarea rows={4} placeholder="Tell me about your event..." value={form.message} onChange={update("message")} className={input} />
          <button type="submit" className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 py-3.5 font-display text-sm font-bold tracking-wider text-slate-950 transition hover:scale-[1.02]">
            SEND BOOKING REQUEST →
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-xl font-black tracking-widest text-white">DJ<span className="neon-text">·KR</span></p>
          <p className="mt-1 font-mono text-xs text-slate-500">@dj.kr.kiranja · © {new Date().getFullYear()}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="social-chip">Instagram</a>
          <a href={YOUTUBE} target="_blank" rel="noreferrer" className="social-chip">YouTube</a>
          <a href={FACEBOOK} target="_blank" rel="noreferrer" className="social-chip">Facebook</a>
          <a href={`tel:${PHONE_TEL}`} className="social-chip">{PHONE_DISPLAY}</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 font-sans text-white">
      <div className="pointer-events-none fixed inset-0 scanlines" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Pricing />
        <PlaySection />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
