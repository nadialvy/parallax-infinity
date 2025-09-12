import { useState } from "react";
import AboutStudio from "../containers/AboutStudio";
import CreativeWorks from "../containers/CreativeWorks";
import clsxm from "../lib/clsxm";
import Introduction from "../containers/Introduction";
import Hero from "../containers/Hero";
import HeroCreativeProcess from "../containers/HeroCreativeProcess";

function Home() {
  const [background, setBackground] = useState(false);

  return (
    <div
      className={clsxm(
        "duration-200 transition-colors",
        background ? "bg-primary-brown" : "bg-primary-beige"
      )}
    >
      {/* hero section */}
      <Hero />

      {/* introduction section */}
      <Introduction />

      {/* About Anith Studio section */}
      <AboutStudio />

      {/* Our Creative Works */}
      <CreativeWorks setBg={setBackground} />

      <HeroCreativeProcess />
      <div className="min-h-screen"></div>
    </div>
  );
}

export default Home;
