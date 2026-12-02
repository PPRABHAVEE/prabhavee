"use client";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Img from "@/components/site/Img";

const PER = 9;

const band = (e) => String(e.yearSort);

function Lightbox({ gal, onClose }) {
  const [i, setI] = useState(gal.i);
  const closeRef = useRef(null);
  const n = gal.photos.length;
  const step = useCallback((d) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Tab") {
        const f = [...document.querySelectorAll(".lb button")];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      } else if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; prevFocus?.focus?.(); };
  }, [onClose, step]);

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={`Photos: ${gal.title}`} onClick={onClose}>
      <div className="lb-in" onClick={(e) => e.stopPropagation()}>
        <img src={gal.photos[i]} alt={`${gal.title}, photo ${i + 1} of ${n}`} />
        <div className="lb-bar">
          <span>{gal.title}<small>{i + 1} / {n}</small></span>
          <span className="lb-btns">
            {n > 1 ? <><button type="button" onClick={() => step(-1)} aria-label="Previous photo">‹</button><button type="button" onClick={() => step(1)} aria-label="Next photo">›</button></> : null}
            <button type="button" ref={closeRef} onClick={onClose} aria-label="Close photos">Close</button>
          </span>
        </div>
      </div>
    </div>
  );
}

function Tile({ ev, onOpen }) {
  const links = [
    ...ev.links.map((l) => ({ href: l, label: l.startsWith("/") ? "View programme" : l.includes("youtube") ? "Watch" : "Read more" })),
    ...(ev.doc ? [{ href: ev.doc.href, label: ev.doc.label }] : []),
  ];
  const photos = ev.photos && ev.photos.length ? ev.photos : ev.photo ? [ev.photo] : [];
  return (
    <article className={`ev${photos.length ? " has-ph" : ""}`}>
      <div className="ph ph--none" aria-hidden="true"><span>P/</span><em>{ev.category}</em></div>
      {photos.length ? (
        <button type="button" className="ph" onClick={(e) => onOpen({ photos, i: 0, title: ev.title }, e.currentTarget)} aria-label={`View ${photos.length} ${photos.length === 1 ? "photo" : "photos"}: ${ev.title}`}>
          <Img src={photos[0]} alt="" sizes="(max-width: 620px) 100vw, (max-width: 1180px) 50vw, 420px" />
          {photos.length > 1 ? <span className="ph-n">{photos.length} photos</span> : <span className="ph-n">View photo</span>}
        </button>
      ) : null}
      <div className="ev-body">
        <div className="meta">
          {ev.upcoming ? <span className="badge">UPCOMING</span> : null}
          <span className="yr">{ev.year}</span><span>{ev.type}</span>
        </div>
        <h3 title={ev.title}>{ev.title}</h3>
        {ev.description ? <p className="ev-description">{ev.description}</p> : null}
        <div className="ev-foot">
          <p className="role"><span>Role</span>{ev.role}</p>
          {links.length ? <div className="links">{links.map((l) => <a key={l.href} href={l.href} {...(l.href.startsWith("/programmes") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{l.label}</a>)}</div> : null}
        </div>
      </div>
    </article>
  );
}

export default function EventsExplorer({ events }) {
  const cats = useMemo(() => [...new Set(events.map((e) => e.category))].sort(), [events]);
  const years = useMemo(() => [...new Set(events.flatMap((e) => e.year.match(/20\d\d/g) || []))].sort().reverse(), [events]);
  const counts = useMemo(() => events.reduce((m, e) => ({ ...m, [e.category]: (m[e.category] || 0) + 1 }), {}), [events]);
  const [cat, setCat] = useState("");
  const [year, setYear] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [gal, setGal] = useState(null);
  const closeGal = useCallback(() => setGal(null), []);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("cat")) setCat(p.get("cat"));
    if (p.get("year")) setYear(p.get("year"));
  }, []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const ordered = events.map((e, i) => [e, i]).sort(([a, i], [b, j]) => (b.upcoming - a.upcoming) || (b.yearSort - a.yearSort) || (i - j)).map(([e]) => e);
    return ordered.filter((e) =>
      (!cat || e.category === cat) &&
      (!year || (e.year.match(/20\d\d/g) || []).includes(year)) &&
      (!s || `${e.title} ${e.type} ${e.role}`.toLowerCase().includes(s)));
  }, [events, cat, year, q]);

  const pages = Math.max(1, Math.ceil(list.length / PER));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PER, cur * PER);
  const go = (p) => { setPage(p); document.getElementById("ev-grid")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const reset = (fn) => (e) => { fn(e.target.value); setPage(1); };

  return (
    <div className="wrap">
      {gal ? <Lightbox gal={gal} onClose={closeGal} /> : null}
      <div className="evf">
        <div className="evf-row">
          <div className="evf-field evf-field--type"><label htmlFor="f-cat">Type of engagement</label>
            <select id="f-cat" value={cat} onChange={reset(setCat)}><option value="">All types ({events.length})</option>{cats.map((c) => <option key={c} value={c}>{c} ({counts[c]})</option>)}</select></div>
          <div className="evf-field"><label htmlFor="f-year">Year</label>
            <select id="f-year" value={year} onChange={reset(setYear)}><option value="">All years</option>{years.map((y) => <option key={y}>{y}</option>)}</select></div>
          <div className="evf-field evf-field--grow"><label htmlFor="f-q">Search</label>
            <input id="f-q" type="search" value={q} onChange={reset(setQ)} placeholder="Forum, role, organisation" /></div>
          <div className="evf-count" aria-live="polite"><b>{list.length}</b><span>{list.length === 1 ? "engagement" : "engagements"}</span></div>
          {cat || year || q ? <button type="button" className="evf-reset" onClick={() => { setCat(""); setYear(""); setQ(""); setPage(1); }}>Clear filters</button> : null}
        </div>
      </div>
      <div className="ev-grid" id="ev-grid">{shown.map((e, i) => (
        <Fragment key={e.n}>
          {i === 0 || band(shown[i - 1]) !== band(e) ? <h3 className="ev-year"><span>{band(e)}</span></h3> : null}
          <Tile ev={e} onOpen={setGal} />
        </Fragment>
      ))}</div>
      {list.length === 0 ? <p className="empty">No engagements match these filters.</p> : null}
      {pages > 1 ? (
        <div className="pager" aria-label="Pages">
          <button type="button" disabled={cur === 1} onClick={() => go(cur - 1)}>Previous</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button type="button" key={n} aria-label={`Page ${n}`} aria-current={n === cur ? "true" : undefined} onClick={() => go(n)}>{n}</button>
          ))}
          <button type="button" disabled={cur === pages} onClick={() => go(cur + 1)}>Next</button>
        </div>
      ) : null}
    </div>
  );
}
