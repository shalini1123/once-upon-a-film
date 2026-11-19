import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { BRANDS, ARTISTS } from "@/data/collaborators";
import { media } from "@/data/films";

export function CollaboratorTickers() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={`collaborator-tickers ${paused ? "tickers-paused" : ""}`} aria-label="Brands, organisations and artists">
      <div className="brand-ticker">
        <div className="flex justify-between items-center gap-4 px-5 md:px-10 mb-6">
          <h2 className="mono text-xs">Brands &amp; organisations</h2>
          <button type="button" className="flex items-center justify-center gap-2 min-h-11 min-w-11 text-xs" onClick={() => setPaused(!paused)} aria-label={paused ? "Play tickers" : "Pause tickers"} aria-pressed={paused}>
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            <span className="hidden sm:inline">{paused ? "Play" : "Pause"}</span>
          </button>
        </div>
        <div className="ticker-window">
          <div className="ticker-track brand-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="ticker-group" aria-hidden={copy === 1 ? true : undefined}>
                {BRANDS.map((brand, i) => (
                  <li key={`${brand.logo}-${i}`} className="brand-tile">
                    <img src={media(`logos/${brand.logo}.png`)} alt="" width="144" height="64" loading="eager" decoding="async" />
                    <span>{brand.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <div className="artist-ticker">
        <h2 className="mono text-xs text-primary px-5 md:px-10 mb-6">Artists</h2>
        <div className="ticker-window">
          <div className="ticker-track artist-track">
            {[0, 1, 2, 3].map((copy) => (
              <ul key={copy} className="ticker-group" aria-hidden={copy > 0 ? true : undefined}>
                {ARTISTS.map((name) => (
                  <li key={name} className="artist-name"><span>{name}</span><span aria-hidden="true" className="serif italic text-primary">&amp;</span></li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
