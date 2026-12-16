"use client";

import { useEffect, useState } from "react";
import { DISTRICTS, density, fmt } from "@/lib/data";
import type { Summary } from "@/lib/types";

const METRICS: [string, (d: Summary) => number][] = [
  ["Population (2022)", (d) => d.population], ["Area (km²)", (d) => d.areaKm2],
  ["Density (per km²)", density], ["Upazilas", (d) => d.upazilaCount], ["Unions listed", (d) => d.unionCount],
];

function km(a: Summary, b: Summary) {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export default function Compare() {
  const [a, setA] = useState("dhaka");
  const [b, setB] = useState("chattogram");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("a");
    if (wanted && DISTRICTS.some((d) => d.slug === wanted)) {
      setA(wanted);
      if (wanted === "chattogram") setB("dhaka");
    }
  }, []);

  const da = DISTRICTS.find((d) => d.slug === a)!;
  const db = DISTRICTS.find((d) => d.slug === b)!;
  const picker = (value: string, set: (v: string) => void, label: string) => (
    <select value={value} onChange={(e) => set(e.target.value)} aria-label={label}>
      {DISTRICTS.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
    </select>
  );

  return (
    <section className="card">
      <div className="toolbar">{picker(a, setA, "First district")}<b>vs</b>{picker(b, setB, "Second district")}</div>
      <p className="distance">📍 <b>{fmt(Math.round(km(da, db)))} km</b> between the district headquarters, in a straight line</p>
      {METRICS.map(([label, get]) => {
        const max = Math.max(get(da), get(db), 1);
        return (
          <div key={label} className="cmp">
            <h3>{label}</h3>
            {[da, db].map((d, i) => (
              <div key={i} className="barrow">
                <span>{d.name}</span>
                <div><i className={i ? "bar alt" : "bar"} style={{ width: `${(get(d) / max) * 100}%` }} /></div>
                <b>{fmt(get(d))}</b>
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}
