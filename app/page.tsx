import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { GameDemo } from "@/components/GameDemo";
import { HowToPlay } from "@/components/HowToPlay";
import { GameModes } from "@/components/GameModes";
import { Boosters } from "@/components/Boosters";
import { RescueAdventure } from "@/components/RescueAdventure";
import { Themes } from "@/components/Themes";
import { Rewards } from "@/components/Rewards";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { DownloadCTA } from "@/components/DownloadCTA";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <GameDemo />
        <HowToPlay />
        <ScreenshotGallery />
        <GameModes />
        <Boosters />
        <RescueAdventure />
        <Themes />
        <Rewards />
        <DownloadCTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
