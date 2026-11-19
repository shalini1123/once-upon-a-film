import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, ArrowUpRight, Menu, X } from "lucide-react";
import { FILMS, REEL_ORDER, SEGMENT, CATEGORY_LABEL, Category, Film, byId, media, poster } from "@/data/films";
import { FilmModal, BriefModal } from "@/components/modals";
import { STUDIO_EMAIL, enquiryLink } from "@/data/contact";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

const pad = (n: number) => String(n).padStart(2, "0");
const GENESIS = "Once Upon a Film is a creative studio rooted in storytelling. We string together scripts, concepts, design and strategy to produce moving visuals that drive impact. Born from a childhood ambition, we have morphed into a trusted creative partner for brands, institutions and the government.";

function Nav({ onBrief }: { onBrief: () => void }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [["Work", "#work"], ["Studio", "#studio"], ["Founder", "#founder"]];
  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${solid || open ? "bg-background/90 backdrop-blur-md" : "bg-gradient-to-b from-black/60 to-transparent"}`}>
      <nav className="site-nav flex items-center justify-between px-5 md:px-10 h-20" aria-label="Main">
        <a href="#top" className="flex items-center gap-3" data-testid="link-home">
          <img src={media("logo.jpg")} alt="Once Upon a Film logo" className="h-11 w-11 object-cover" />
          <span className="mono text-xs hidden sm:block">Once Upon a Film</span>
        </a>
        <div className="hidden md:flex items-center gap-10 text-sm">
          {links.map(([l, h]) => <a key={h} href={h} className="relative py-1 after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-primary after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform" data-testid={`link-${l.toLowerCase()}`}>{l}</a>)}
          <button onClick={onBrief} className="border border-primary text-primary px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="button-contact">Contact</button>
        </div>
        <button className="md:hidden h-11 w-11 grid place-items-center" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} data-testid="button-menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div id="mobile-navigation" className="mobile-navigation md:hidden px-5 pb-8 flex flex-col gap-3 text-3xl font-semibold">
          {links.map(([l, h]) => <a key={h} href={h} className="min-h-12 flex items-center" onClick={() => setOpen(false)}>{l}</a>)}
          <button onClick={() => { setOpen(false); onBrief(); }} className="text-left text-primary">Contact</button>
        </div>
      )}
    </header>
  );
}

function Hero({ onWatch }: { onWatch: (f: Film) => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.current?.pause(); setPlaying(false); }
  }, []);
  const film = byId(REEL_ORDER[idx]);
  const seek = (i: number) => { if (!v.current) return; v.current.currentTime = i * SEGMENT + 0.05; setIdx(i); v.current.play().catch(() => {}); };
  const toggle = () => { const el = v.current; if (!el) return; el.paused ? el.play().catch(() => {}) : el.pause(); };

  return (
    <section id="top" className="showreel relative flex flex-col overflow-hidden bg-black" aria-label="Showreel">
      <video
        ref={v} src="/api/media/showreel.mp4" poster={media("fitness.jpg")}
        autoPlay muted loop playsInline preload="auto"
        onTimeUpdate={(e) => setIdx(Math.min(REEL_ORDER.length - 1, Math.floor(e.currentTarget.currentTime / SEGMENT)))}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        className="absolute inset-0 w-full h-full object-cover" data-testid="video-showreel" aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-black/40" />
      <div className="showreel-content relative mt-auto px-5 md:px-10 pb-8 md:pb-10">
        <p className="mono text-xs text-primary mb-4">Showreel — now showing {pad(idx + 1)}</p>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-6 lg:gap-8 items-end">
          <div className="min-w-0">
            <h1 className="sr-only">Once Upon a Film — a creative studio rooted in storytelling</h1>
            <p key={film.id} className="reel-title animate-in fade-in slide-in-from-bottom-4 duration-700 text-[clamp(2rem,7vw,6.5rem)] leading-[0.98] font-bold tracking-[-0.03em] max-w-5xl" aria-live="polite" data-testid="text-reel-title">
              {film.title}
            </p>
            <p className="mt-3 text-lg"><span className="serif italic text-2xl text-primary">for</span> {film.client}{film.note ? `, ${film.note}` : ""}</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => onWatch(film)} className="group flex items-center justify-center gap-3 bg-primary text-primary-foreground px-5 py-4 font-semibold hover:bg-foreground transition-colors min-h-14" data-testid="button-watch-reel">
              <Play className="h-4 w-4 fill-current" />Watch the film
            </button>
            <button onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"} className="h-14 w-14 shrink-0 grid place-items-center border border-white/30 hover:border-primary hover:text-primary transition-colors" data-testid="button-reel-pause">{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
          </div>
        </div>
        <ol className="mt-6 md:mt-8 grid grid-cols-5 sm:grid-cols-10 gap-x-3 gap-y-1" aria-label="Showreel chapters">
          {REEL_ORDER.map((id, i) => (
            <li key={id}>
              <button onClick={() => seek(i)} aria-label={`Chapter ${i + 1}: ${byId(id).title}`} aria-current={i === idx} className="group w-full min-h-11 text-left py-2" data-testid={`button-segment-${i + 1}`}>
                <span className="block h-[3px] bg-white/20 overflow-hidden">
                  {i < idx && <span className="block h-full bg-primary/70" />}
                  {i === idx && <span key={`${id}-${playing}`} className="block h-full bg-primary origin-left" style={{ animation: playing ? `seg ${SEGMENT}s linear forwards` : "none", transform: playing ? undefined : "scaleX(.5)" }} />}
                </span>
                <span className={`mono text-[10px] md:text-xs mt-2 block transition-colors ${i === idx ? "text-primary" : "text-white/50 group-hover:text-white"}`}>{pad(i + 1)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Genesis() {
  return (
    <section id="studio" className="relative px-5 md:px-10 py-28 md:py-44 overflow-hidden">
      <img src={media("logo.jpg")} alt="" aria-hidden className="drift absolute -right-24 top-16 w-[420px] opacity-[0.07] rotate-6 hidden md:block" />
      <p className="reveal mono text-xs text-primary mb-10">Genesis — Chapter one</p>
      <p className="reveal text-[clamp(1.7rem,3.6vw,3.4rem)] leading-[1.12] tracking-[-0.02em] max-w-6xl font-medium" data-testid="text-genesis">
        {GENESIS}
      </p>
      <div className="reveal mt-12 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
        {[["Scripts", "Words first. Every film starts as a story worth telling."], ["Concepts", "The idea that makes a brief impossible to ignore."], ["Design", "A visual language built for the frame and the feed."], ["Strategy", "Films that know who they are for and what they must move."]].map(([t, d], i) => (
          <div key={t} className="bg-background p-8 group hover:bg-card transition-colors">
            <span className="mono text-xs text-muted-foreground">{pad(i + 1)}</span>
            <h3 className="text-3xl font-semibold mt-10 group-hover:text-primary transition-colors">{t}</h3>
            <p className="text-muted-foreground mt-3">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Card({ f, i, onOpen, big }: { f: Film; i: number; onOpen: (f: Film) => void; big?: boolean }) {
  return (
    <button onClick={() => onOpen(f)} className={`film-card reveal group text-left block w-full min-w-0 ${big ? "md:col-span-2" : ""}`} data-testid={`card-film-${f.id}`} aria-label={`Play ${f.title} for ${f.client}`}>
      <div className={`relative overflow-hidden bg-card ${big ? "aspect-[16/8]" : "aspect-video"}`}>
        <img src={poster(f.id)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
        <span className="absolute top-3 left-3 right-3 w-fit max-w-[calc(100%-1.5rem)] mono text-[9px] sm:text-[11px] bg-black/50 backdrop-blur px-2 py-1">{pad(i + 1)} — {CATEGORY_LABEL[f.category]}</span>
        <span className="film-play absolute bottom-4 right-4 h-11 w-11 md:h-14 md:w-14 rounded-full bg-primary text-primary-foreground grid place-items-center scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-500">
          <Play className="h-5 w-5 fill-current ml-0.5" />
        </span>
      </div>
      <div className="pt-5 flex justify-between gap-3 md:gap-6">
        <div className="min-w-0 break-words">
          <p className="mono text-xs text-primary">{f.client}{f.note ? ` · ${f.note}` : ""}</p>
          <h3 className={`${big ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"} font-semibold tracking-tight mt-2 group-hover:translate-x-1 transition-transform`}>{f.title}</h3>
        </div>
        <ArrowUpRight className="h-6 w-6 shrink-0 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all" />
      </div>
    </button>
  );
}

function Work({ onOpen, filter, setFilter, list }: { onOpen: (f: Film) => void; filter: Category | "all"; setFilter: (c: Category | "all") => void; list: Film[] }) {
  const opts: [Category | "all", string][] = [["all", "All films"], ...(Object.entries(CATEGORY_LABEL) as [Category, string][])];
  return (
    <section id="work" className="px-5 md:px-10 py-24 md:py-32 border-t border-border">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-14">
        <h2 className="reveal text-[clamp(3rem,9vw,9rem)] leading-[0.85] font-bold tracking-[-0.04em]">The <span className="serif italic font-normal text-primary">screening</span><br />room</h2>
        <div role="group" aria-label="Filter films" className="flex flex-wrap gap-2">
          {opts.map(([k, l]) => {
            const n = k === "all" ? FILMS.length : FILMS.filter((f) => f.category === k).length;
            return (
              <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k} data-testid={`button-filter-${k}`}
                className={`min-h-11 px-3 sm:px-4 py-2.5 text-sm border transition-colors ${filter === k ? "bg-primary text-primary-foreground border-primary" : "border-white/20 hover:border-primary hover:text-primary"}`}>
                {l} <span className="mono text-[10px] opacity-70 ml-1">{pad(n)}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div key={filter} className="grid md:grid-cols-2 gap-x-8 gap-y-10 md:gap-y-16">
        {list.map((f, i) => <Card key={f.id} f={f} i={i} onOpen={onOpen} big={i === 0} />)}
      </div>
    </section>
  );
}

function Marquee() {
  const names = FILMS.map((f) => f.client).filter((c, i, a) => a.indexOf(c) === i && c !== "Festival promo");
  const row = [...names, ...names];
  return (
    <div className="py-10 border-y border-border overflow-hidden bg-primary text-primary-foreground" aria-label="Clients and collaborators">
      <div className="marquee flex gap-14 whitespace-nowrap w-max">
        {row.map((n, i) => <span key={i} className="text-4xl md:text-6xl font-bold tracking-tight flex items-center gap-14">{n}<span className="serif italic font-normal">&amp;</span></span>)}
      </div>
    </div>
  );
}

function Founder() {
  return (
    <section id="founder" className="px-5 md:px-10 py-24 md:py-40 grid md:grid-cols-12 gap-10 items-center">
      <div className="md:col-span-5 relative reveal">
        <img src={media("shalini-1.jpeg")} alt="Shalini Poddar, seated in a cream suit" className="w-full aspect-[4/5] object-cover" />
        <span className="absolute -bottom-4 -left-4 md:-left-6 bg-primary text-primary-foreground mono text-xs px-4 py-2">Founder &amp; Producer</span>
      </div>
      <div className="md:col-span-7 md:pl-10">
        <p className="reveal mono text-xs text-primary">The person behind the camera</p>
        <h2 className="reveal text-[clamp(3rem,8vw,7.5rem)] leading-[0.88] font-bold tracking-[-0.04em] mt-5" data-testid="text-founder-name">Shalini<br /><span className="serif italic font-normal">Poddar</span></h2>
        <p className="reveal mt-8 text-xl text-muted-foreground max-w-xl">Founder &amp; Producer of Once Upon a Film. A studio born from a childhood ambition — and built, one film at a time, into a creative partner for brands, institutions and the government.</p>
        <img src={media("shalini-2.jpeg")} alt="Shalini Poddar, standing with arms folded" className="reveal mt-12 w-full max-w-md aspect-[3/2] object-cover object-[50%_25%]" />
      </div>
    </section>
  );
}

function Closing({ onBrief }: { onBrief: () => void }) {
  return (
    <section id="contact" className="relative px-5 md:px-10 py-28 md:py-44 border-t border-border text-center overflow-hidden">
      <p className="reveal mono text-xs text-primary">Fade in</p>
      <h2 className="reveal text-[clamp(3rem,10vw,10rem)] leading-[0.85] font-bold tracking-[-0.04em] mt-6">Every story<br />starts with <span className="serif italic font-normal text-primary">you.</span></h2>
      <p className="reveal mt-8 text-lg text-muted-foreground max-w-lg mx-auto">Have a story in mind? Let’s make it a film.<br /><a href={enquiryLink()} className="text-primary underline underline-offset-4">{STUDIO_EMAIL}</a></p>
      <button onClick={onBrief} className="reveal mt-10 inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-5 text-lg font-semibold hover:bg-foreground transition-colors" data-testid="button-start-brief">Start a project brief <ArrowUpRight className="h-5 w-5" /></button>
    </section>
  );
}

export default function Home() {
  useReveal();
  const [film, setFilm] = useState<Film | null>(null);
  const [brief, setBrief] = useState(false);
  const [filter, setFilter] = useState<Category | "all">("all");
  const list = useMemo(() => (filter === "all" ? FILMS : FILMS.filter((f) => f.category === filter)), [filter]);
  const modalList = list.some((f) => f.id === film?.id) ? list : FILMS;
  return (
    <main className="min-h-[100dvh]">
      <Nav onBrief={() => setBrief(true)} />
      <Hero onWatch={setFilm} />
      <Genesis />
      <Marquee />
      <Work onOpen={setFilm} filter={filter} setFilter={setFilter} list={list} />
      <Founder />
      <Closing onBrief={() => setBrief(true)} />
      <footer className="px-5 md:px-10 py-10 border-t border-border flex flex-col md:flex-row gap-6 justify-between items-center">
        <div className="flex items-center gap-3"><img src={media("logo.jpg")} alt="Once Upon a Film" className="h-12 w-12" /><span className="mono text-xs">Once Upon a Film</span></div>
        <p className="mono text-[11px] text-muted-foreground text-center md:text-right leading-6 break-words"><a href={enquiryLink()} className="inline-flex min-h-11 items-center hover:text-primary">{STUDIO_EMAIL}</a><br className="md:hidden" /> · © {new Date().getFullYear()} Once Upon a Film</p>
      </footer>
      <FilmModal film={film} list={modalList} onChange={setFilm} />
      <BriefModal open={brief} onOpenChange={setBrief} />
    </main>
  );
}
