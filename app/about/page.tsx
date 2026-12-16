import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sources" };

export default function Page() {
  return (
    <section className="card prose">
      <h1>Sources and notes</h1>
      <ul>
        <li>Map boundaries: <a href="https://www.geoboundaries.org">geoBoundaries</a> (CC BY 4.0).</li>
        <li>District, upazila and union names, websites, coordinates: <a href="https://github.com/nuhil/bangladesh-geocode">Bangladesh GeoCode</a>.</li>
        <li>Upazila areas: Bangladesh Bureau of Statistics, via the same dataset (CC BY-IGO).</li>
        <li>District area, 2022 census population and year established: <a href="https://en.wikipedia.org/wiki/Districts_of_Bangladesh">Wikipedia</a>, checked December 2026.</li>
        <li>New 2026 upazilas: <a href="https://www.dhakatribune.com/bangladesh/development/414062/nicar-approves-three-new-upazilas-one-police">Dhaka Tribune</a> and <a href="https://www.thedailystar.net/news/governance/news/govt-approves-bogura-city-corporation-five-new-upazilas-four-districts-4170111">The Daily Star</a>.</li>
      </ul>
      <p>Union and city corporation lists may not show the latest administrative changes. Municipalities (pourashavas) are not included. For official use, confirm with the Local Government Division or BBS.</p>
    </section>
  );
}
