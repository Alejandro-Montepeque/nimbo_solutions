import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { Services } from "./components/Services";
import { MissionVision } from "./components/MissionVision";
import { WhyNimbo } from "./components/WhyNimbo";
import { Process } from "./components/Process";
import { Models } from "./components/Models";
import { Faq } from "./components/Faq";
import { QuoteCta } from "./components/QuoteCta";
import { Footer } from "./components/Footer";
import { useTheme } from "./lib/theme";

export function App() {
  const { toggle } = useTheme();
  return (
    <>
      <Nav onToggleTheme={toggle} />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <MissionVision />
        <WhyNimbo />
        <Process />
        <Models />
        <Faq />
        <QuoteCta />
      </main>
      <Footer />
    </>
  );
}
