"use client";

import Link from "next/link";
import { useState } from "react";
import { DISTRICTS, DIVISIONS, density, fmt } from "@/lib/data";
import type { Summary } from "@/lib/types";

const COLS: { key: string; label: string; get: (d: Summary) => number }[] = [
  { key: "population", label: "Population", get: (d) => d.population },
  { key: "area", label: "Area km²", get: (d) => d.areaKm2 },
  { key: "density", label: "Density /km²", get: density },
  { key: "upazilas", label: "Upazilas", get: (d) => d.upazilaCount },
  { key: "unions", label: "Unions", get: (d) => d.unionCount },
];

export default function RankTable() {
  const [sort, setSort] = useState("population");
  const [asc, setAsc] = useState(false);
  const [division, setDivision] = useState("All");
  const col = COLS.find((c) => c.key === sort)!;
  const rows = DISTRICTS.filter((d) => division === "All" || d.division === division)
    .sort((a, b) => (asc ? 1 : -1) * (col.get(a) - col.get(b)));
  const max = Math.max(...rows.map(col.get), 1);

  const download = () => {
    const csv = ["District,Division,Population,Area km2,Density,Upazilas,Unions",
      ...rows.map((d) => [d.name, d.division, ...COLS.map((c) => c.get(d))].join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "bangladesh-districts.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <section className="card">
      <div className="toolbar">
        <select value={division} onChange={(e) => setDivision(e.target.value)} aria-label="Division">
          <option value="All">All divisions</option>
          {DIVISIONS.map((v) => <option key={v}>{v}</option>)}
        </select>
        <button className="chip" onClick={download}>Download CSV</button>
      </div>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>#</th><th>District</th><th>Division</th>
              {COLS.map((c) => (
                <th key={c.key} aria-sort={sort === c.key ? (asc ? "ascending" : "descending") : "none"}>
                  <button onClick={() => { if (sort === c.key) setAsc(!asc); else { setSort(c.key); setAsc(false); } }}>
                    {c.label}{sort === c.key ? (asc ? " ▲" : " ▼") : ""}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((d, i) => (
              <tr key={d.slug}>
                <td>{i + 1}</td>
                <td><Link href={`/district/${d.slug}/`}>{d.name}</Link></td>
                <td>{d.division}</td>
                {COLS.map((c) => (
                  <td key={c.key} className="num"
                    style={sort === c.key ? { background: `linear-gradient(90deg, var(--tint) ${(c.get(d) / max) * 100}%, transparent 0)` } : undefined}>
                    {fmt(c.get(d))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
