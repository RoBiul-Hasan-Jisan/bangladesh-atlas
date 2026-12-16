import Explorer from "@/components/Explorer";
import CountUp from "@/components/CountUp";
import { TOTALS } from "@/lib/data";

export default function Home() {
  const stats = [
    [TOTALS.divisions, "Divisions"], [TOTALS.districts, "Districts"],
    [TOTALS.upazilas, "Upazilas"], [TOTALS.unions, "Unions listed"],
  ] as const;
  return (
    <>
      <section className="hero">
        <p className="eyebrow">People&apos;s Republic of Bangladesh · গণপ্রজাতন্ত্রী বাংলাদেশ</p>
        <h1 className="glow">Bangladesh 64 Districts and Upazila Atlas</h1>
        <p className="lead">
          Select a district on the map, or search in English or বাংলা, to see its profile,
          upazilas, unions, city corporations and upazila map.
        </p>
        <div className="stats">
          {stats.map(([n, label]) => (
            <div key={label} className="stat"><b><CountUp to={n} /></b><span>{label}</span></div>
          ))}
          <div className="stat"><b><CountUp to={TOTALS.population / 1e6} decimals={1} />M</b><span>People (2022 census, district sum)</span></div>
        </div>
      </section>
      <Explorer />
    </>
  );
}
