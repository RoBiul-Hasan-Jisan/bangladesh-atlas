import summary from "@/data/summary.json";
import type { Summary } from "./types";

export const VIEWBOX: string = summary.viewBox;
export const DISTRICTS = summary.districts as unknown as Summary[];

export const DIVISIONS = [...new Set(DISTRICTS.map((d) => d.division))].sort();

export const DIVISION_COLORS: Record<string, string> = {
  Barishal: "#2a9d8f", Chattogram: "#e76f51", Dhaka: "#c9a227", Khulna: "#4c956c",
  Mymensingh: "#8e6bbf", Rajshahi: "#d1495b", Rangpur: "#3a7ca5", Sylhet: "#7f9c2f",
};

export const density = (d: { population: number; areaKm2: number }) => Math.round(d.population / d.areaKm2);
export const fmt = (n: number) => n.toLocaleString("en-IN");

export const TOTALS = {
  divisions: DIVISIONS.length,
  districts: DISTRICTS.length,
  upazilas: DISTRICTS.reduce((s, d) => s + d.upazilaCount, 0),
  unions: DISTRICTS.reduce((s, d) => s + d.unionCount, 0),
  population: DISTRICTS.reduce((s, d) => s + d.population, 0),
};

/** 1 = largest */
export const rankOf = (slug: string, value: (d: Summary) => number) =>
  [...DISTRICTS].sort((a, b) => value(b) - value(a)).findIndex((d) => d.slug === slug) + 1;
