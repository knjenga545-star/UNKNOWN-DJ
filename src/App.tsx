import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Copy,
  Disc3,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Music2,
  Phone,
  Send,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import MiniDJ from "./components/MiniDJ";

const WHATSAPP_NUMBER = "94718455160";
const PHONE_DISPLAY = "071 845 5160";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi DJ KR Kiranja! I found your website and would like to check your availability for an event.")}`;

const SOCIALS = [
  { name: "Instagram", handle: "@dj.kr.kiranja", href: "https://www.instagram.com/dj.kr.kiranja/" },
  { name: "YouTube", handle: "Flex Kiranja", href: "https://www.youtube.com/@FlexKiranja-em6qp" },
  { name: "Facebook", handle: "DJ KR Kiranja", href: "https://www.facebook.com/profile.php?id=61556796876362" },
];

function BrandIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M23 12s0-4-.5-5.9a3 3 0 0 0-2.1-2.1C18.5 3.5 12 3.5 12 3.5s-6.5 0-8.4.5A3 3 0 0 0 1.5 6.1C1 8 1 12 1 12s0 4 .5 5.9a3 3 0 0 0 2.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 0 0 2.1-2.1C23 16 23 12 23 12ZM9.8 15.3V8.7l6.1 3.3-6.1 3.3Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.7 22v-9h3.1l.5-3.6h-3.6V7.1c0-1 .3-1.8 1.8-1.8h2V2.1c-.4-.1-1.6-.2-3-.2-3 0-5 1.8-5 5.2v2.3H6.4V13h3.1v9h4.2Z" />
    </svg>
  );
}

const EVENT_PACKAGES = [
  {
    id: "Club night",
    number: "01",
    title: "Club night",
    kicker: "AFTER DARK / HIGH ENERGY",
    price: "15–20K",
    image: "/images/club-night.jpg",
    alt: "Crowd dancing at a futuristic nightclub",
    copy: "A crowd-reading set built for dance floors that do not want to cool down.",
    tags: ["Clubs", "Lounges", "Afterhours"],
  },
  {
    id: "Wedding",
    number: "02",
    title: "Wedding",
    kicker: "YOUR DAY / YOUR SOUNDTRACK",
    price: "20K",
    image: "/images/wedding-reception.jpg",
    alt: "Elegant wedding reception with a glowing dance floor",
    copy: "From the first dance to the last track, your favourite moments get the right energy.",
    tags: ["Weddings", "Receptions", "Homecomings"],
  },
  {
    id: "Private event",
    number: "03",
    title: "Private event",
    kicker: "BIRTHDAYS / PARTIES / CELEBRATIONS",
    price: "25–40K",
    image: "/images/private-party.jpg",
    alt: "Friends celebrating at a private rooftop party",
    copy: "A personal set for your people, your playlist and the kind of night everyone talks about.",
    tags: ["Birthdays", "Private parties", "Corporate"],
  },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal ${delay ? `reveal-delay-${delay}` : ""} ${className}`}>{children}</div>;
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[.24em] text-white/45">
      <span className="text-acid">{number}</span>
      <span className="h-px w-8 bg-white/20" />
      <span>{children}</span>
    </div>
  );
}

function Header({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Unknown DJs", href: "#unknown-djs" },
    { label: "Experience", href: "#experience" },
    { label: "Events & rates", href: "#events" },
    { label: "DJ Lab", href: "#dj-lab" },
    { label: "Contact", href: "#booking" },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08080b]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#home" className="group flex items-center gap-3" aria-label="DJ KR Kiranja home">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-acid font-display text-xs font-extrabold text-black">
            KR
            <span className="absolute -bottom-2 -right-2 h-5 w-5 rounded-full bg-violet-500 transition-transform group-hover:scale-150" />
          </span>
          <span>
            <span className="block font-display text-[11px] font-semibold tracking-[.08em]">DJ KR KIRANJA</span>
            <span className="mt-0.5 block text-[8px] tracking-[.28em] text-white/35">YOUR NIGHT. MY FREQUENCY.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="group relative py-2 text-[11px] font-medium tracking-wide text-white/55 transition hover:text-white">
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-acid transition-transform group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={onBook} className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-bold tracking-[.13em] text-black transition hover:bg-acid sm:flex">
            BOOK A DATE <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => setOpen((value) => !value)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden" aria-label="Toggle navigation" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0b0b10] px-5 py-5 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-white/10 py-4 font-display text-sm text-white/80">
                {link.label} <ArrowRight className="h-4 w-4 text-acid" />
              </a>
            ))}
            <button onClick={() => { setOpen(false); onBook(); }} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-acid py-4 font-display text-xs font-bold text-black sm:hidden">
              BOOK YOUR DATE <ArrowRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pb-16 pt-[120px] sm:pt-[132px] lg:pb-20">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-32 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-acid/5 blur-[130px]" />

      <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-4 lg:px-12">
        <div className="relative z-10 lg:col-span-7">
          <div className="mb-7 flex items-center gap-3">
            <span className="pulse-dot h-2 w-2 rounded-full bg-acid" />
            <span className="text-[10px] font-semibold tracking-[.26em] text-white/60">NOW BOOKING · SRI LANKA</span>
            <span className="h-px w-12 bg-white/20" />
            <span className="hidden text-[10px] tracking-[.18em] text-white/30 sm:inline">OPEN FORMAT DJ</span>
          </div>

          <h1 className="font-display hero-title font-semibold uppercase">
            <span className="block">Your night.</span>
            <span className="block text-white/90">My <span className="text-acid">frequency</span><span className="text-stroke">.</span></span>
          </h1>

          <div className="mt-8 flex max-w-2xl flex-col gap-7 sm:flex-row sm:items-end">
            <p className="max-w-md text-base leading-7 text-white/55 sm:text-lg">
              I don’t just play tracks. I read the room, move the crowd and turn your event into a core memory.
            </p>
            <Music2 className="hidden h-10 w-10 shrink-0 text-violet-300 sm:block" strokeWidth={1.2} />
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={onBook} className="group flex items-center justify-center gap-3 rounded-full bg-acid px-7 py-4 text-xs font-bold tracking-[.13em] text-black transition hover:bg-[#dcff83] hover:shadow-[0_0_35px_rgba(206,255,69,.22)]">
              CHECK YOUR DATE <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a href="#dj-lab" className="group flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[.035] px-7 py-4 text-xs font-semibold tracking-[.13em] text-white transition hover:border-violet-300/60 hover:bg-violet-400/10">
              <Volume2 className="h-4 w-4 text-violet-300" /> PLAY THE MINI DJ
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            {["CROWD-FIRST SETS", "YOUR FAVOURITES", "ALL-NIGHT ENERGY"].map((item, index) => (
              <div key={item} className="flex items-center gap-2 text-[9px] font-medium tracking-[.18em] text-white/40">
                <span className="font-mono text-acid/70">0{index + 1}</span> {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:col-span-5 lg:mx-0 lg:max-w-none">
          <div className="relative ml-auto aspect-[.82] max-h-[680px] overflow-hidden rounded-t-[240px] rounded-b-[28px] border border-white/15 bg-violet-950/30 sm:aspect-[.88]">
            <img src="/images/hero-dj.jpg" alt="DJ performing for an energetic nightclub crowd" className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08080b] via-transparent to-violet-900/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#08080b]/40 via-transparent to-transparent" />
            <div className="absolute left-6 top-20 flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              <span className="text-[8px] font-semibold tracking-[.2em]">DJ KR / LIVE</span>
            </div>
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
              <div>
                <p className="text-[9px] tracking-[.24em] text-white/50">BASED IN</p>
                <p className="mt-1 font-display text-lg">SRI LANKA</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] tracking-[.24em] text-white/50">AVAILABLE FOR</p>
                <p className="mt-1 text-sm font-medium">Your next event ↗</p>
              </div>
            </div>
          </div>

          <div className="float-slow absolute -bottom-7 -left-3 flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-[#111117]/90 shadow-2xl backdrop-blur-xl sm:-left-10 sm:h-32 sm:w-32">
            <svg viewBox="0 0 120 120" className="absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)] animate-[spin_18s_linear_infinite]">
              <defs><path id="badge-circle" d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0" /></defs>
              <text className="fill-white/60 text-[8px] tracking-[2.2px]"><textPath href="#badge-circle">BOOK THE ENERGY • FEEL THE BASS • </textPath></text>
            </svg>
            <ArrowDown className="h-6 w-6 -rotate-45 text-acid" />
          </div>
          <div className="absolute -right-3 top-12 h-24 w-1 rounded-full bg-gradient-to-b from-acid to-violet-500 shadow-[0_0_20px_rgba(206,255,69,.4)] sm:-right-5" />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["AFRO HOUSE", "BAILA", "HIP HOP", "EDM", "BOLLYWOOD", "COMMERCIAL", "THROWBACKS"];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-acid py-4 text-black">
      <div className="marquee-track flex">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={`${group}-${item}`} className="flex items-center font-display text-xs font-bold tracking-wider">
                <span className="px-7">{item}</span><Sparkles className="h-4 w-4" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function UnknownDJs({ onBook }: { onBook: (event: string) => void }) {
  return (
    <section id="unknown-djs" className="relative overflow-hidden border-b border-white/10 bg-[#09090d] py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-24 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-violet-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-12 h-[380px] w-[380px] rounded-full bg-acid/[.06] blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <Reveal className="lg:col-span-6">
          <div className="relative mx-auto max-w-[490px]">
            <div className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-acid/20 via-violet-500/20 to-cyan-400/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/20 bg-[#111116] p-3 shadow-[0_30px_90px_rgba(0,0,0,.65)] sm:p-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-white">
                <img
                  src="/images/unknown-djs.png"
                  alt="Unknown DJs masked DJ duo wearing reflective visors and black balaclavas"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pt-1 text-[9px] font-semibold tracking-[.2em] text-white/45">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                  UNKNOWN DJS // OFFICIAL VISUAL
                </span>
                <span className="text-white/30">KR COLLECTIVE</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal><SectionLabel number="01">BEHIND THE VISOR</SectionLabel></Reveal>
          <Reveal delay={1}>
            <h2 className="section-title mt-8 font-display font-semibold uppercase">
              UNKNOWN <span className="text-acid">DJS</span>.<br />
              <span className="text-stroke">ONE FREQUENCY.</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
              Two visors, one sound. Built for club takeovers, high-energy parties and late-night floors where the identity stays masked and the bassline speaks for itself.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["MASKED DUO", "OPEN FORMAT", "CLUB TAKEOVERS", "HIGH ENERGY"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/15 bg-white/[.03] px-3.5 py-1.5 text-[10px] font-medium tracking-[.16em] text-white/60">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onBook("Unknown DJs duo set")}
                className="group flex items-center justify-center gap-3 rounded-full bg-acid px-7 py-4 text-xs font-bold tracking-[.13em] text-black transition hover:bg-[#dcff83] hover:shadow-[0_0_35px_rgba(206,255,69,.22)]"
              >
                BOOK UNKNOWN DJS <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="#events"
                className="flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[.035] px-7 py-4 text-xs font-semibold tracking-[.13em] text-white transition hover:border-violet-300/60 hover:bg-violet-400/10"
              >
                SEE EVENT RATES
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const features = [
    { icon: Disc3, title: "Read the room", copy: "No rigid playlist energy. The set moves with your crowd, moment by moment." },
    { icon: Music2, title: "Your sound, amplified", copy: "Baila, house, hip-hop, throwbacks and everything in between—mixed your way." },
    { icon: Sparkles, title: "Made for your moment", copy: "Your must-play songs, your people and the little details that make it yours." },
  ];
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <Reveal><SectionLabel number="02">THE KR EXPERIENCE</SectionLabel></Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 className="section-title font-display font-semibold uppercase">NOT JUST A PLAYLIST.<br /><span className="text-stroke">A WHOLE MOVIE.</span></h2>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-4">
            <p className="max-w-md leading-7 text-white/50 lg:ml-auto">The right track at the right second. A smooth transition when the energy shifts. A dance floor that feels like it was made for you.</p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index + 1}>
                <article className="group h-full rounded-3xl border border-white/10 bg-white/[.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-acid/30 hover:bg-white/[.045] sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-acid transition group-hover:bg-acid group-hover:text-black"><Icon className="h-5 w-5" /></span>
                    <span className="font-mono text-[10px] text-white/20">0{index + 1}</span>
                  </div>
                  <h3 className="mt-10 font-display text-lg font-medium">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-white/45">{feature.copy}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Events({ onBook }: { onBook: (event: string) => void }) {
  return (
    <section id="events" className="relative border-y border-white/10 bg-[#0b0b0f] py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <Reveal><SectionLabel number="03">PICK YOUR VIBE</SectionLabel></Reveal>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal><h2 className="section-title font-display font-semibold uppercase">One DJ.<br /><span className="text-acid">Every kind</span> of night.</h2></Reveal>
          <Reveal delay={1}><p className="max-w-sm text-sm leading-6 text-white/45">Straightforward starting rates. Tell me what you are planning and I will tailor the sound to your event.</p></Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {EVENT_PACKAGES.map((event, index) => (
            <Reveal key={event.id} delay={index + 1}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#111116] transition duration-500 hover:border-white/30 hover:shadow-[0_25px_70px_rgba(0,0,0,.35)]">
                <div className="relative h-64 overflow-hidden">
                  <img src={event.image} alt={event.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/10 to-black/20" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[9px] tracking-widest backdrop-blur-md">{event.number} / 03</span>
                  <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition group-hover:rotate-45 group-hover:bg-acid group-hover:text-black"><ArrowRight className="h-4 w-4 -rotate-45" /></span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[8px] font-semibold tracking-[.2em] text-white/35">{event.kicker}</p>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium">{event.title}</h3>
                    <div className="text-right">
                      <span className="block text-[8px] tracking-[.18em] text-white/35">LKR</span>
                      <span className="font-display text-xl font-semibold text-acid">{event.price}</span>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-6 text-white/45">{event.copy}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {event.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/45">{tag}</span>)}
                  </div>
                  <button onClick={() => onBook(event.id)} className="mt-7 flex w-full items-center justify-between rounded-xl border border-white/15 px-5 py-4 text-[10px] font-bold tracking-[.15em] transition group-hover:border-acid group-hover:bg-acid group-hover:text-black">
                    BOOK THIS VIBE <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-7 flex items-start gap-3 text-xs leading-5 text-white/35">
          <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />
          <p>Rates are a guide in Sri Lankan Rupees. Your final quote depends on the date, venue, duration and production requirements. Message me for a no-pressure quote.</p>
        </Reveal>
      </div>
    </section>
  );
}

function DJLab() {
  return (
    <section id="dj-lab" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[.09] blur-[150px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal><SectionLabel number="04">THE KR—01 / INTERACTIVE</SectionLabel></Reveal>
            <Reveal delay={1}><h2 className="section-title mt-8 font-display font-semibold uppercase">YOUR HANDS.<br /><span className="text-acid">MY DECK.</span> GO WILD.</h2></Reveal>
          </div>
          <Reveal delay={2} className="lg:col-span-4">
            <p className="max-w-md text-sm leading-6 text-white/45 lg:ml-auto">A tiny taste of the energy. Fire the pads, build a 16-step loop and take control of the filter. No app. No downloads. Just press play.</p>
            <div className="mt-5 flex items-center gap-2 text-[9px] font-semibold tracking-[.18em] text-acid"><Volume2 className="h-4 w-4" /> SOUND ON. HEADPHONES RECOMMENDED.</div>
          </Reveal>
        </div>
        <Reveal delay={2} className="mt-12"><MiniDJ /></Reveal>
      </div>
    </section>
  );
}

function SocialSection() {
  return (
    <section className="px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12">
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[30px] bg-violet-500 px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-[70px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-acid/30 blur-[90px]" />
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[.25em] text-black/55">05 / STAY ON THE FREQUENCY</p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.8vw,4.8rem)] font-semibold uppercase leading-[1.02] tracking-[-.05em] text-black">Follow the<br />late nights.</h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-black/60">Photos, videos, mixes and the moments in between. Come hang out on the other side of the speakers.</p>
          </div>
          <div className="space-y-3">
            {SOCIALS.map((social) => {
              return (
                <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-black/10 bg-black/[.07] p-4 transition hover:bg-black hover:text-white sm:p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-white"><BrandIcon name={social.name} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] font-semibold tracking-[.18em] text-black/45 group-hover:text-white/40">{social.name}</span>
                    <span className="mt-1 block truncate font-display text-sm font-medium">{social.handle}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-black/40 transition group-hover:rotate-45 group-hover:text-acid" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingForm({ selectedEvent }: { selectedEvent: string }) {
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split("T")[0];
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const phone = String(form.get("phone") || "");
    const type = String(form.get("eventType") || "");
    const date = String(form.get("date") || "");
    const venue = String(form.get("venue") || "");
    const details = String(form.get("details") || "Not added");
    const message = `Hi DJ KR Kiranja! I'd like to check your availability.\n\nName: ${name}\nMy phone: ${phone}\nEvent: ${type}\nDate: ${date}\nVenue / city: ${venue}\nDetails: ${details}\n\nPlease send me a quote. Thank you!`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const popup = window.open(url, "_blank");
    if (popup) popup.opener = null;
    else window.location.href = url;
    setSent(true);
    window.setTimeout(() => setSent(false), 6000);
  };

  return (
    <form onSubmit={submit} className="rounded-[26px] border border-white/10 bg-white/[.035] p-5 sm:p-8">
      <div className="mb-7 flex items-center justify-between">
        <div>
          <p className="font-display text-sm font-medium">Tell me about your night</p>
          <p className="mt-1 text-xs text-white/35">Takes less than a minute.</p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-acid/10 text-acid"><Send className="h-4 w-4" /></span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[9px] font-semibold tracking-[.16em] text-white/45">YOUR NAME *</span>
          <input className="booking-input" name="name" type="text" placeholder="e.g. Nimal" autoComplete="name" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-[9px] font-semibold tracking-[.16em] text-white/45">PHONE / WHATSAPP *</span>
          <input className="booking-input" name="phone" type="tel" placeholder="07X XXX XXXX" autoComplete="tel" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-[9px] font-semibold tracking-[.16em] text-white/45">EVENT TYPE *</span>
          <span className="relative block">
            <select className="booking-input appearance-none pr-10" name="eventType" defaultValue={selectedEvent} key={selectedEvent} required>
              <option value="Club night">Club night</option>
              <option value="Unknown DJs duo set">Unknown DJs duo set</option>
              <option value="Wedding">Wedding</option>
              <option value="Private event">Private event</option>
              <option value="Other celebration">Other celebration</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          </span>
        </label>
        <label className="block">
          <span className="mb-2 block text-[9px] font-semibold tracking-[.16em] text-white/45">EVENT DATE *</span>
          <input className="booking-input" name="date" type="date" min={today} required />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[9px] font-semibold tracking-[.16em] text-white/45">VENUE / CITY *</span>
          <input className="booking-input" name="venue" type="text" placeholder="Where is the party?" required />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[9px] font-semibold tracking-[.16em] text-white/45">THE VIBE, SONGS OR ANYTHING ELSE</span>
          <textarea className="booking-input min-h-[105px] resize-y" name="details" placeholder="Approx. guests, start time, must-play songs..." />
        </label>
      </div>
      <button type="submit" className="group mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-acid px-6 py-4 font-display text-[11px] font-bold tracking-wider text-black transition hover:bg-[#ddff8c] hover:shadow-[0_0_30px_rgba(206,255,69,.18)]">
        {sent ? <><Check className="h-4 w-4" /> WHATSAPP OPENED</> : <>CHECK AVAILABILITY ON WHATSAPP <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
      </button>
      <p className="mt-4 text-center text-[10px] leading-4 text-white/30">This opens WhatsApp with your event details ready to send. Your booking is confirmed only after we speak.</p>
    </form>
  );
}

function Booking({ selectedEvent }: { selectedEvent: string }) {
  const [copied, setCopied] = useState(false);
  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText("0718455160");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = "tel:0718455160";
    }
  };
  return (
    <section id="booking" className="relative border-t border-white/10 bg-[#0b0b0f] py-24 sm:py-32">
      <div className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-acid/[.045] blur-[130px]" />
      <div className="relative mx-auto grid max-w-[1500px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <Reveal><SectionLabel number="06">YOUR DATE / MY DECK</SectionLabel></Reveal>
          <Reveal delay={1}><h2 className="section-title mt-8 font-display font-semibold uppercase">GOT A DATE?<br /><span className="text-violet-300">LET’S MAKE</span><br />IT LOUD.</h2></Reveal>
          <Reveal delay={2}>
            <p className="mt-7 max-w-md leading-7 text-white/45">Tell me the date, the place and the kind of energy you want. I will get back to you to talk music, timing and availability.</p>
            <div className="mt-8 space-y-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-4 transition hover:border-acid/40 hover:bg-acid/[.04]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-acid text-black"><MessageCircle className="h-5 w-5" /></span>
                <span className="flex-1"><span className="block text-[9px] tracking-[.16em] text-white/35">FASTEST REPLY</span><span className="mt-1 block font-medium">Chat on WhatsApp</span></span>
                <ArrowRight className="h-4 w-4 text-white/35 transition group-hover:translate-x-1 group-hover:text-acid" />
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-violet-300"><Phone className="h-5 w-5" /></span>
                <a href="tel:0718455160" className="flex-1"><span className="block text-[9px] tracking-[.16em] text-white/35">CALL / WHATSAPP</span><span className="mt-1 block font-medium tracking-wide">{PHONE_DISPLAY}</span></a>
                <button onClick={copyNumber} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/40 transition hover:border-white/30 hover:text-white" aria-label="Copy phone number">
                  {copied ? <Check className="h-4 w-4 text-acid" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <div className="flex items-center gap-3 px-2 pt-2 text-xs text-white/35"><MapPin className="h-4 w-4 text-acid" /> Sri Lanka · Add your venue to discuss travel details.</div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={2} className="lg:col-span-7"><BookingForm selectedEvent={selectedEvent} /></Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  const questions = [
    { q: "How do I lock in my date?", a: "Send your date and event details on WhatsApp. We will confirm availability, the package and the booking details together before your date is locked in." },
    { q: "Can I request my must-play songs?", a: "Absolutely. Send your must-play tracks, favourite genres and any do-not-play songs. The set should sound like your event, not a generic playlist." },
    { q: "Do you bring sound and lighting?", a: "Tell me your venue and expected crowd so we can discuss the right setup. Production requirements can be included in your custom quote." },
    { q: "Can you play at my venue?", a: "Add your venue or city to the booking form. Travel and any related costs can be discussed before your quote is confirmed." },
  ];
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <SectionLabel number="07">GOOD TO KNOW</SectionLabel>
          <h2 className="mt-7 font-display text-3xl font-medium leading-tight sm:text-4xl">Before we<br />turn it up.</h2>
        </div>
        <div className="lg:col-span-8">
          {questions.map((item, index) => (
            <details key={item.q} className="group border-b border-white/10" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left font-display text-sm font-medium marker:content-none sm:text-base">
                {item.q}<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-acid transition group-open:rotate-45"><ArrowRight className="h-3.5 w-3.5 -rotate-45" /></span>
              </summary>
              <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-white/45">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <div className="mx-auto max-w-[1500px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-acid font-display text-xs font-extrabold text-black">KR</span>
            <span><span className="block font-display text-xs">DJ KR KIRANJA</span><span className="mt-1 block text-[9px] tracking-[.16em] text-white/30">YOUR NIGHT. MY FREQUENCY.</span></span>
          </a>
          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => {
              return <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/45 transition hover:border-acid hover:bg-acid hover:text-black"><BrandIcon name={social.name} className="h-4 w-4" /></a>;
            })}
          </div>
          <a href="#home" className="group flex items-center gap-2 text-[9px] font-semibold tracking-[.18em] text-white/35 hover:text-white">BACK TO TOP <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 group-hover:border-acid"><ArrowRight className="h-3.5 w-3.5 -rotate-90" /></span></a>
        </div>
        <div className="mt-9 flex flex-col gap-2 border-t border-white/10 pt-6 text-[9px] tracking-[.12em] text-white/25 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} DJ KR KIRANJA. ALL RIGHTS RESERVED.</span>
          <span>MADE FOR THE LOVE OF LOUD.</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState("Club night");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.09, rootMargin: "0px 0px -35px" },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const goToBooking = (event = "Club night") => {
    setSelectedEvent(event);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen overflow-clip bg-[#08080b] text-[#f4f4ef]">
      <div className="noise pointer-events-none fixed inset-0 z-[100] opacity-[.022]" />
      <Header onBook={() => goToBooking(selectedEvent)} />
      <main>
        <Hero onBook={() => goToBooking(selectedEvent)} />
        <Marquee />
        <UnknownDJs onBook={goToBooking} />
        <Experience />
        <Events onBook={goToBooking} />
        <DJLab />
        <SocialSection />
        <Booking selectedEvent={selectedEvent} />
        <FAQ />
      </main>
      <Footer />
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat with DJ KR Kiranja on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-acid text-black shadow-[0_8px_30px_rgba(206,255,69,.25)] transition hover:scale-105 hover:bg-white sm:bottom-7 sm:right-7 sm:h-14 sm:w-14">
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#08080b] bg-violet-400" />
      </a>
    </div>
  );
}
