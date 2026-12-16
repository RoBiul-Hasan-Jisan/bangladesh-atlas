"use client";

import { useEffect, useState } from "react";
import { DISTRICTS, VIEWBOX } from "@/lib/data";
import type { Summary } from "@/lib/types";

const ROUNDS = 10, SECONDS = 15, KEY = "bd-atlas-best";

const shuffle = () => {
  const a = [...DISTRICTS];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, ROUNDS);
};

export default function Game() {
  const [queue, setQueue] = useState<Summary[]>([]);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [picked, setPicked] = useState<string | null>(null); // "" = time ran out
  const [best, setBest] = useState(0);

  const target = queue[round];
  const over = queue.length > 0 && round >= ROUNDS;
  const answered = picked !== null;
  const right = answered && picked === target?.slug;

  useEffect(() => {
    try { setBest(Number(localStorage.getItem(KEY)) || 0); } catch { /* storage blocked */ }
  }, []);

  useEffect(() => {
    if (!target || answered) return;
    if (left <= 0) { setPicked(""); setStreak(0); return; }
    const t = window.setTimeout(() => setLeft(left - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left, target, answered]);

  useEffect(() => {
    if (!over || score <= best) return;
    setBest(score);
    try { localStorage.setItem(KEY, String(score)); } catch { /* storage blocked */ }
  }, [over, score, best]);

  const start = () => { setQueue(shuffle()); setRound(0); setScore(0); setStreak(0); setLeft(SECONDS); setPicked(null); };
  const next = () => { setRound(round + 1); setLeft(SECONDS); setPicked(null); };
  const pick = (slug: string) => {
    if (!target || answered) return;
    setPicked(slug);
    if (slug === target.slug) { setScore(score + 100 + left * 10 + streak * 25); setStreak(streak + 1); }
    else setStreak(0);
  };

  return (
    <section className="card game">
      <div className="hud">
        <span>Round <b>{Math.min(round + 1, ROUNDS)}/{ROUNDS}</b></span>
        <span>Score <b>{score}</b></span>
        <span>Streak <b>{streak} 🔥</b></span>
        <span>Best <b>{best}</b></span>
      </div>
      {!target && (
        <div className="ask">
          {over && <h2>Final score: {score}</h2>}
          <button className="chip hot big" onClick={start}>{over ? "Play again" : "Start game"}</button>
        </div>
      )}
      {target && (
        <div className="ask" aria-live="polite">
          <h2>Where is <em>{target.name}</em> <span className="bn">{target.bn}</span>?</h2>
          {!answered && <div className="timer"><i style={{ width: `${(left / SECONDS) * 100}%` }} /></div>}
          {answered && (
            <p>
              {right ? "✅ Correct!" : picked ? `❌ That was ${DISTRICTS.find((d) => d.slug === picked)?.name}.` : "⏰ Time is up."}{" "}
              <button className="chip on" onClick={next}>{round + 1 === ROUNDS ? "See result" : "Next →"}</button>
            </p>
          )}
        </div>
      )}
      <svg viewBox={VIEWBOX} className="map" role="group" aria-label="Game map">
        {DISTRICTS.map((d, i) => (
          <path key={d.slug} d={d.outline} fillRule="evenodd" tabIndex={target ? 0 : -1} role="button" aria-label={`Area ${i + 1}`}
            className={`district play ${answered && d.slug === target?.slug ? "good" : answered && d.slug === picked ? "bad" : ""}`}
            onClick={() => pick(d.slug)} onKeyDown={(e) => e.key === "Enter" && pick(d.slug)} />
        ))}
      </svg>
    </section>
  );
}
