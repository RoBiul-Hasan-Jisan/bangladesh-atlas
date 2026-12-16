"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { DISTRICTS, DIVISIONS, DIVISION_COLORS, VIEWBOX, density, fmt } from "@/lib/data";
import type { Summary } from "@/lib/types";

type Mode = "division" | "population" | "density" | "area";
const METRIC: Record<Exclude<Mode, "division">, (d: Summary) => number> = {
  population: (d) => d.population, density, area: (d) => d.areaKm2,
};

export default function Explorer() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [division, setDivision] = useState("All");
  const [mode, setMode] = useState<Mode>("division");
  const [hover, setHover] = useState<Summary | null>(null);
  const [tilt3d, setTilt3d] = useState(true);
  const [spinning, setSpinning] = useState(false);

  // roulette: jump the highlight around, slow down, then open the winner
  const surprise = () => {
    if (spinning) return;
    setSpinning(true);
    let step = 0;
    const tick = () => {
      const d = DISTRICTS[Math.floor(Math.random() * DISTRICTS.length)];
      setHover(d);
      if (++step < 18) window.setTimeout(tick, 50 + step * step);
      else window.setTimeout(() => router.push(`/district/${d.slug}/`), 700);
    };
    tick();
  };

  const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
    e.currentTarget.style.setProperty("--rx", `${22 - ((e.clientY - r.top) / r.height - 0.5) * 16}deg`);
  };

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return DISTRICTS.filter((d) =>
      (division === "All" || d.division === division) &&
      (d.name.toLowerCase().includes(s) || d.bn.includes(s)));
  }, [q, division]);
  const visible = new Set(list.map((d) => d.slug));

  // colour by rank, so very large districts do not wash out the rest
  const order = useMemo(() => {
    if (mode === "division") return new Map<string, number>();
    const sorted = [...DISTRICTS].sort((a, b) => METRIC[mode](a) - METRIC[mode](b));
    return new Map(sorted.map((d, i) => [d.slug, i / (sorted.length - 1)]));
  }, [mode]);

  const fill = (d: Summary) =>
    mode === "division"
      ? DIVISION_COLORS[d.division]
      : `color-mix(in srgb, #006a4e ${Math.round(12 + (order.get(d.slug) ?? 0) * 88)}%, #e8f3ee)`;

  return (
    <div className="explorer">
      <section className="card mapcard">
        <div className="chips" role="group" aria-label="Colour the map by">
          {(["division", "population", "density", "area"] as Mode[]).map((m) => (
            <button key={m} className={mode === m ? "chip on" : "chip"} onClick={() => setMode(m)}>{m}</button>
          ))}
          <button className={tilt3d ? "chip on" : "chip"} aria-pressed={tilt3d} onClick={() => setTilt3d(!tilt3d)}>3D</button>
          <button className="chip hot" onClick={surprise} disabled={spinning}>🎲 Surprise me</button>
        </div>
        <div className={tilt3d ? "stage tilt" : "stage"} onPointerMove={onTilt}>
        <svg viewBox={VIEWBOX} className="map" role="group" aria-label="Map of Bangladesh districts">
          {tilt3d && [14, 10, 6, 2].map((z) => (
            <g key={z} className="depth" transform={`translate(0 ${z})`} aria-hidden="true">
              {DISTRICTS.map((d) => <path key={d.slug} d={d.outline} />)}
            </g>
          ))}
          {DISTRICTS.map((d, i) => (
            <path
              style={{ animationDelay: `${i * 18}ms` }}
              key={d.slug} d={d.outline} fill={fill(d)} fillRule="evenodd"
              data-on={hover?.slug === d.slug || undefined}
              className={visible.has(d.slug) ? "district" : "district dim"}
              tabIndex={0} role="link" aria-label={d.name}
              onMouseEnter={() => setHover(d)} onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(d)} onBlur={() => setHover(null)}
              onClick={() => router.push(`/district/${d.slug}/`)}
              onKeyDown={(e) => e.key === "Enter" && router.push(`/district/${d.slug}/`)}
            />
          ))}
          {hover && <text x={hover.center[0]} y={hover.center[1]} className="maplabel">{hover.name}</text>}
        </svg>
        </div>
        <p className="hint" aria-live="polite">
          {hover
            ? `${hover.name} (${hover.bn}) · ${fmt(hover.population)} people · ${fmt(hover.areaKm2)} km² · ${fmt(density(hover))}/km²`
            : mode === "division" ? "Hover or tap a district." : `Darker means higher ${mode}.`}
        </p>
        {mode === "division" && (
          <div className="legend">
            {DIVISIONS.map((v) => <span key={v}><i style={{ background: DIVISION_COLORS[v] }} />{v}</span>)}
          </div>
        )}
      </section>

      <aside className="card">
        <label htmlFor="q" className="label">Search for a district</label>
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Sylhet or সিলেট"
          onKeyDown={(e) => e.key === "Enter" && list[0] && router.push(`/district/${list[0].slug}/`)} />
        <select value={division} onChange={(e) => setDivision(e.target.value)} aria-label="Filter by division">
          <option value="All">All divisions</option>
          {DIVISIONS.map((v) => <option key={v}>{v}</option>)}
        </select>
        <ul className="list">
          {list.map((d) => (
            <li key={d.slug}>
              <Link href={`/district/${d.slug}/`} onMouseEnter={() => setHover(d)} onMouseLeave={() => setHover(null)}>
                <span><i style={{ background: DIVISION_COLORS[d.division] }} />{d.name} <small>{d.bn}</small></span>
                <small>{d.upazilaCount} upazilas</small>
              </Link>
            </li>
          ))}
          {list.length === 0 && <li className="hint">No district matches “{q}”.</li>}
        </ul>
      </aside>
    </div>
  );
}
