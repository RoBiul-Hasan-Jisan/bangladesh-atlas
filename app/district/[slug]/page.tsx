import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import data from "@/data/districts.json";
import DistrictDetail from "@/components/DistrictDetail";
import { DIVISION_COLORS, TOTALS, density, fmt, rankOf } from "@/lib/data";
import type { District } from "@/lib/types";

const ALL = data as unknown as District[];
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ALL.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = ALL.find((x) => x.slug === slug);
  return d ? { title: `${d.name} District`, description: `${d.name} (${d.bn}): upazilas, unions, area and population.` } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const i = ALL.findIndex((x) => x.slug === slug);
  const d = ALL[i];
  if (!d) notFound();

  const unions = d.upazilas.reduce((s, u) => s + u.unions.length, 0);
  const peers = ALL.filter((x) => x.division === d.division);
  const share = ((d.population / TOTALS.population) * 100).toFixed(1);
  const prev = ALL[(i + ALL.length - 1) % ALL.length];
  const next = ALL[(i + 1) % ALL.length];
  const facts: [string, string, string?][] = [
    ["Population (2022)", fmt(d.population), `#${rankOf(d.slug, (x) => x.population)} of 64`],
    ["Area", `${fmt(d.areaKm2)} km²`, `#${rankOf(d.slug, (x) => x.areaKm2)} of 64`],
    ["Density", `${fmt(density(d))}/km²`, `#${rankOf(d.slug, density)} of 64`],
    ["Upazilas", String(d.upazilas.length)],
    ["Unions listed", fmt(unions)],
    ["District since", String(d.established)],
  ];

  return (
    <article>
      <p className="crumbs"><Link href="/">Map</Link> / {d.division} Division / {d.name}</p>
      <h1>{d.name} District <span className="bn">{d.bn}</span></h1>
      <p className="lead">
        <b style={{ color: DIVISION_COLORS[d.division] }}>●</b> {d.name} is one of {peers.length} districts in {d.division} Division
        ({d.divisionBn}). It holds {share}% of the national population on {fmt(d.areaKm2)} km², and has {d.upazilas.length} upazilas.
      </p>
      <div className="stats">
        {facts.map(([k, v, r]) => (
          <div key={k} className="stat"><b>{v}</b><span>{k}{r ? ` · ${r}` : ""}</span></div>
        ))}
      </div>

      <DistrictDetail district={d} />

      <div className="grid2">
        <section className="card">
          <h2>Quick facts</h2>
          <dl>
            <dt>District headquarters office location</dt>
            <dd><a href={`https://www.google.com/maps?q=${d.lat},${d.lon}`} target="_blank" rel="noreferrer">{d.lat.toFixed(4)}° N, {d.lon.toFixed(4)}° E</a></dd>
            <dt>Official website</dt>
            <dd><a href={`https://${d.website}`} target="_blank" rel="noreferrer">{d.website}</a></dd>
            <dt>City corporations</dt>
            <dd>{d.cityCorporations.length ? d.cityCorporations.map((c) => `${c.name} (${c.bn})`).join(", ") : "None listed"}</dd>
          </dl>
          <p><Link href={`/compare/?a=${d.slug}`}>Compare {d.name} with another district →</Link></p>
        </section>
        <section className="card">
          <h2>Neighbouring districts</h2>
          <div className="chips">
            {d.neighbours.map((s) => (
              <Link key={s} className="chip" href={`/district/${s}/`}>{ALL.find((x) => x.slug === s)?.name}</Link>
            ))}
          </div>
          <p className="hint">Worked out from the map boundaries.</p>
        </section>
      </div>
      <p className="pager">
        <Link href={`/district/${prev.slug}/`}>← {prev.name}</Link>
        <Link href={`/district/${next.slug}/`}>{next.name} →</Link>
      </p>
    </article>
  );
}
