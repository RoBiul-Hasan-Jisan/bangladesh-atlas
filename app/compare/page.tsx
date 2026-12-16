import type { Metadata } from "next";
import Compare from "@/components/Compare";

export const metadata: Metadata = { title: "Compare districts" };

export default function Page() {
  return (
    <>
      <h1>Compare two districts</h1>
      <Compare />
    </>
  );
}
