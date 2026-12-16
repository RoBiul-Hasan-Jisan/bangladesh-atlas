import type { Metadata } from "next";
import Game from "@/components/Game";

export const metadata: Metadata = { title: "Find the district" };

export default function Page() {
  return (
    <>
      <h1><span className="glow">Find the district</span> 🎯</h1>
      <p className="lead">10 rounds. Tap the right district. Faster answers and streaks score more.</p>
      <Game />
    </>
  );
}
