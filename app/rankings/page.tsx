import type { Metadata } from "next";
import RankTable from "@/components/RankTable";

export const metadata: Metadata = { title: "District rankings" };

export default function Page() {
  return (
    <>
      <h1>District rankings</h1>
      <p className="lead">Sort all 64 districts by any column, or show one division.</p>
      <RankTable />
    </>
  );
}
