import { useState } from "react";
import * as D from "@radix-ui/react-dialog";
import { X, ChevronLeft, ChevronRight, Mail } from "lucide-react";
import { Film, filmSrc, poster } from "@/data/films";
import { STUDIO_EMAIL, enquiryLink } from "@/data/contact";

const overlay = "fixed inset-0 z-50 bg-[hsl(195_30%_3%/0.92)] backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0";

export function FilmModal({ film, list, onChange }: { film: Film | null; list: Film[]; onChange: (f: Film | null) => void }) {
  const i = film ? list.findIndex((f) => f.id === film.id) : -1;
  const go = (d: number) => list.length && onChange(list[(i + d + list.length) % list.length]);
  return (
    <D.Root open={!!film} onOpenChange={(o) => !o && onChange(null)}>
      <D.Portal>
        <D.Overlay className={overlay} />
        <D.Content
          className="film-dialog fixed inset-0 z-50 flex flex-col justify-center px-4 md:px-12 py-6 outline-none overflow-y-auto"
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        >
          {film && (
            <>
              <div className="flex shrink-0 items-start justify-between gap-3 md:gap-6 mb-4 max-w-6xl w-full mx-auto">
                <div className="min-w-0 break-words">
                  <p className="mono text-xs text-primary">{film.client}{film.note ? ` — ${film.note}` : ""}</p>
                  <D.Title className="text-xl sm:text-2xl md:text-4xl font-semibold tracking-tight mt-1">{film.title}</D.Title>
                  <D.Description className="sr-only">Full film playback with sound and controls.</D.Description>
                </div>
                <D.Close aria-label="Close film" data-testid="button-close-film" className="shrink-0 h-11 w-11 grid place-items-center rounded-full border border-white/20 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                  <X className="h-5 w-5" />
                </D.Close>
              </div>
              <div className="film-dialog-player max-w-6xl w-full mx-auto flex justify-center shrink-0">
                <video key={film.id} src={filmSrc(film.id)} poster={poster(film.id)} controls autoPlay playsInline preload="metadata" className="block w-auto h-auto max-w-full object-contain bg-black" data-testid="video-film" />
              </div>
              <div className="max-w-6xl w-full mx-auto flex shrink-0 justify-between gap-2 mt-4 mono text-xs">
                <button onClick={() => go(-1)} className="flex min-h-11 items-center gap-2 py-2 hover:text-primary transition-colors" data-testid="button-prev-film"><ChevronLeft className="h-4 w-4" />Previous</button>
                <span className="text-muted-foreground self-center">{String(i + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</span>
                <button onClick={() => go(1)} className="flex min-h-11 items-center gap-2 py-2 hover:text-primary transition-colors" data-testid="button-next-film">Next<ChevronRight className="h-4 w-4" /></button>
              </div>
            </>
          )}
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

const TYPES = ["Brand film", "Public awareness campaign", "Institutional / government film", "Series or long-form", "Not sure yet"];
const empty = { name: "", organisation: "", type: TYPES[0], timeline: "", story: "" };

export function BriefModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [f, setF] = useState(() => {
    try { return { ...empty, ...JSON.parse(localStorage.getItem("ouaf-brief") || "{}") }; } catch { return empty; }
  });
  const [saved, setSaved] = useState(false);
  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setSaved(false); };
  const valid = f.name.trim() && f.story.trim();

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    try { localStorage.setItem("ouaf-brief", JSON.stringify(f)); } catch { /* Email remains available when browser storage is disabled. */ }
    const text = `ONCE UPON A FILM — PROJECT BRIEF\n${new Date().toDateString()}\n\nName: ${f.name}\nOrganisation: ${f.organisation || "-"}\nProject type: ${f.type}\nTimeline: ${f.timeline || "-"}\n\nThe story:\n${f.story}\n`;
    window.location.href = enquiryLink(`Project enquiry from ${f.name.trim()} — Once Upon a Film`, text);
    setSaved(true);
  };

  const field = "w-full min-w-0 max-w-full bg-transparent border-0 border-b border-white/20 focus:border-primary focus:outline-none py-3 text-base md:text-lg placeholder:text-white/30 transition-colors";
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className={overlay} />
        <D.Content className="brief-dialog fixed z-50 inset-x-0 bottom-0 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:max-w-2xl max-h-[92dvh] overflow-y-auto overscroll-contain bg-card border-t-4 md:border-4 border-primary p-5 md:p-10 outline-none">
          <div className="flex justify-between items-start">
            <p className="mono text-xs text-primary">Scene 01 — The brief</p>
            <D.Close aria-label="Close brief" data-testid="button-close-brief" className="h-11 w-11 shrink-0 -mt-2 -mr-2 grid place-items-center rounded-full hover:bg-white/10"><X className="h-5 w-5" /></D.Close>
          </div>
          <D.Title className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mt-3">Tell us the story <span className="serif italic text-primary">you want told.</span></D.Title>
          <D.Description className="mt-4 text-muted-foreground">
            Tell us about your project, or email <a href={enquiryLink()} className="text-primary underline">{STUDIO_EMAIL}</a> directly. The button opens your email app with your brief ready to review. You’ll need to press Send there.
          </D.Description>
          <form onSubmit={save} className="mt-8 grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block"><span className="mono text-[11px] text-muted-foreground">Your name *</span><input required value={f.name} onChange={set("name")} className={field} data-testid="input-name" /></label>
              <label className="block"><span className="mono text-[11px] text-muted-foreground">Organisation</span><input value={f.organisation} onChange={set("organisation")} className={field} data-testid="input-organisation" /></label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block"><span className="mono text-[11px] text-muted-foreground">What are we making</span>
                <select value={f.type} onChange={set("type")} className={field + " [&>option]:bg-card"} data-testid="select-type">{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
              <label className="block"><span className="mono text-[11px] text-muted-foreground">Timeline</span><input value={f.timeline} onChange={set("timeline")} placeholder="e.g. launch in March" className={field} data-testid="input-timeline" /></label>
            </div>
            <label className="block"><span className="mono text-[11px] text-muted-foreground">The story *</span>
              <textarea required rows={4} value={f.story} onChange={set("story")} placeholder="Who needs to feel what, and why now?" className={field + " resize-none"} data-testid="input-story" /></label>
            <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <p className="text-sm text-primary min-h-5" role="status" data-testid="status-brief">{saved ? "Email requested. Review and send it in your email app. If nothing opened, use the email link above." : ""}</p>
              <button type="submit" disabled={!valid} data-testid="button-save-brief" className="inline-flex shrink-0 items-center justify-center gap-3 bg-primary text-primary-foreground px-6 py-4 font-semibold disabled:opacity-40 hover:bg-foreground transition-colors">
                <Mail className="h-4 w-4" />Email project brief
              </button>
            </div>
          </form>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
