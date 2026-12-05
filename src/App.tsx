import { TopStatusBar } from './components/TopStatusBar';
import { HeroSection } from './components/HeroSection';
import { MediaFeedSection } from './components/MediaFeedSection';
import { RantTerminal } from './components/RantTerminal';
import { LoreSection } from './components/LoreSection';
import { TokenomicsSection } from './components/TokenomicsSection';
import { HowToBuySection } from './components/HowToBuySection';
import { FooterSection } from './components/FooterSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#070B11] text-[#EDF2F7]">
      {/* Ultra-subtle CRT scanline overlay */}
      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none fixed inset-0 z-50 opacity-55"
      />

      <TopStatusBar />

      <main>
        <HeroSection />
        <MediaFeedSection />
        <RantTerminal />
        <LoreSection />
        <TokenomicsSection />
        <HowToBuySection />
      </main>

      <FooterSection />
    </div>
  );
}
