"use client";

import { useState } from "react";
import { fmt } from "@/lib/data";
import type { District } from "@/lib/types";

export default function DistrictDetail({ district: d }: { district: District }) {
  const [active, setActive] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const rows = d.upazilas.filter((u) =>
    !s || [u.name, u.bn, ...u.unions.flatMap((x) => [x.name, x.bn])].some((n) => n.toLowerCase().includes(s)));
  const activeName = d.upazilas.find((u) => u.id === active)?.name;

  const select = (id: string) => {
    setActive(id);
    setQ("");
    requestAnimationFrame(() => {
      const el = document.getElementById(`u-${id}`) as HTMLDetailsElement | null;
      if (el) { el.open = true; el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    });
  };

  return (
    <div className="explorer">
      <section className="card mapcard">
        <h2>Upazila map</h2>
        <svg viewBox={d.viewBox} className="map">
          {d.shapes.map((p, i) => (
            <path key={i} d={p.d} fillRule="evenodd"
              className={`upz ${p.upazilaId ? "" : "urban"} ${p.upazilaId && p.upazilaId === active ? "sel" : ""}`}
              onClick={() => p.upazilaId && select(p.upazilaId)}>
              <title>{p.name}</title>
            </path>
          ))}
        </svg>
        <p className="hint">
          {activeName ? `Selected: ${activeName}. ` : "Tap an upazila. "}
          Grey areas are city police areas or units not matched to the list. Some newer upazilas are drawn inside their older area.
        </p>
      </section>

      <section className="card">
        <h2>Upazilas and unions</h2>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search upazila or union" aria-label="Search upazila or union" />
        <div className="list tall">
          {rows.map((u) => (
            <details key={u.id} id={`u-${u.id}`} className={u.id === active ? "sel" : ""}
              onToggle={(e) => e.currentTarget.open && setActive(u.id)}>
              <summary>
                <span>{u.name} <small>{u.bn}</small> {u.isNew && <em className="badge">NEW 2026</em>}</span>
                <small>{u.unions.length ? `${u.unions.length} unions` : ""}{u.areaKm2 ? ` · ${fmt(Math.round(u.areaKm2))} km²` : ""}</small>
              </summary>
              {u.isNew && <p className="hint">Created from {u.parent}. Its unions are still listed under the parent upazila.</p>}
              {u.unions.length > 0 && <ul className="unions">{u.unions.map((x, i) => <li key={i}>{x.name} <small>{x.bn}</small></li>)}</ul>}
              {!u.unions.length && !u.isNew && <p className="hint">No unions listed.</p>}
              {u.website && <p><a href={`https://${u.website}`} target="_blank" rel="noreferrer">Official website</a></p>}
            </details>
          ))}
          {rows.length === 0 && <p className="hint">Nothing matches “{q}”.</p>}
        </div>
      </section>
    </div>
  );
}
