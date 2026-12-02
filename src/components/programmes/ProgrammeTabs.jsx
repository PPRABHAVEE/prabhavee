"use client";
import { useEffect, useState } from "react";

// One page, seven tabs. Every panel is in the HTML (inactive ones are hidden), and each tab has its own #link.
export default function ProgrammeTabs({ tabs }) {
  const [cur, setCur] = useState(tabs[0].id);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (tabs.some((t) => t.id === id)) { setCur(id); document.getElementById("pg-tabs")?.scrollIntoView(); }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  const pick = (id) => { setCur(id); window.history.replaceState(null, "", `#${id}`); };
  const onKey = (e, i) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = tabs[(i + d + tabs.length) % tabs.length];
    pick(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div id="pg-tabs">
      <div className="pg-tablist" role="tablist" aria-label="Programme information">
        {tabs.map((t, i) => (
          <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={cur === t.id} aria-controls={`panel-${t.id}`} tabIndex={cur === t.id ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, i)}>
            <span className="pg-tab-ic" aria-hidden="true">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={cur !== t.id} className="pg-panel">
          <div className="wrap">{t.body}</div>
        </div>
      ))}
    </div>
  );
}
