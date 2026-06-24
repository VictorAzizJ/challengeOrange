import { CuratorNote } from "@/components/lobby/CuratorNote";
import { Hero } from "@/components/lobby/Hero";
import { LobbySection } from "@/components/lobby/LobbySection";
import { TileMosaic } from "@/components/lobby/TileMosaic";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <TileMosaic />
        <Hero />
      </section>
      <LobbySection />
      <CuratorNote />
    </main>
  );
}
