"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

type Row = [name: string, bn: string, level: number, where: string, slug: string];
const LEVEL = ["District", "Upazila", "Union"];

/** Ctrl/⌘+K search over every district, upazila and union */
export default function Palette() {
  const router = useRouter();
  const box = useRef<HTMLDialogElement>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const open = () => {
    setQ(""); setSel(0);
    box.current?.showModal();
    // loaded only when first needed
    if (!rows.length) import("@/data/search.json").then((m) => setRows(m.default as unknown as Row[]));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!box.current?.open) open(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    const starts: Row[] = [], has: Row[] = [];
    for (const r of rows) {
      const n = r[0].toLowerCase();
      if (n.startsWith(s) || r[1].startsWith(s)) starts.push(r);
      else if (n.includes(s) || r[1].includes(s)) has.push(r);
    }
    return [...starts, ...has].slice(0, 30);
  }, [q, rows]);

  const go = (r: Row) => { box.current?.close(); router.push(`/district/${r[4]}/`); };

  return (
    <>
      <button className="chip search" onClick={open}>🔍 Search <kbd>Ctrl K</kbd></button>
      <dialog ref={box} className="palette" aria-label="Search all places" onClick={(e) => e.target === box.current && box.current?.close()}>
        <input autoFocus value={q} placeholder="Any district, upazila or union…"
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((i) => Math.min(i + 1, results.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((i) => Math.max(i - 1, 0)); }
            if (e.key === "Enter" && results[sel]) go(results[sel]);
          }} />
        <ul>
          {results.map((r, i) => (
            <li key={i}>
              <button className={i === sel ? "on" : ""} onClick={() => go(r)}
                ref={(el) => { if (i === sel) el?.scrollIntoView({ block: "nearest" }); }}>
                <span>{r[0]} <small>{r[1]}</small></span>
                <small>{LEVEL[r[2]]}{r[2] ? ` · ${r[3]}` : ""}</small>
              </button>
            </li>
          ))}
        </ul>
        {!results.length && <p className="hint">{!q ? "Type a name in English or বাংলা." : rows.length ? "No match." : "Loading…"}</p>}
      </dialog>
    </>
  );
}
