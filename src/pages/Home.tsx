import { useState } from "react";
import AboutStudio from "../containers/AboutStudio";
import CreativeWorks from "../containers/CreativeWorks";
import clsxm from "../lib/clsxm";
import Introduction from "../containers/Introduction";
import Hero from "../containers/Hero";
import HeroCreativeProcess from "../containers/HeroCreativeProcess";
import FAQ from "../containers/FAQ";
import CommercialInterrior from "../containers/CommercialInterrior";
import OurWorks from "../containers/OurWorks";

function Home() {
  const [background, setBackground] = useState(false);

  return (
    <div
      className={clsxm(
        "duration-200 transition-colors",
        background ? "bg-primary-brown" : "bg-primary-beige"
      )}
    >
      <Hero />
      <Introduction />
      <AboutStudio />
      <CreativeWorks setBg={setBackground} />
      <OurWorks />
      <HeroCreativeProcess />
      <FAQ />
      <CommercialInterrior />

      <div className="min-h-screen"></div>
    </div>
  );
}

export default Home;
