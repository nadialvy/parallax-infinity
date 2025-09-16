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
import WhatsNew from "../containers/WhatsNew";
import Form from "../containers/Form";
import SmoothScrolling from "../components/SmoothScrolling";
import OurAchievement from "../containers/OurAchievements";
import CreativeProcess from "../containers/CreativeProcess";
import ParallaxGrid from "../containers/ParallaxGrid";

function Home() {
  const [background, setBackground] = useState(false);

  return (
    <SmoothScrolling>
      <div
        className={clsxm(
          "duration-200 transition-colors",
          background ? "bg-primary-brown" : "bg-primary-beige"
        )}
      >
        <Hero />
        <Introduction />
        <AboutStudio bg={background} />
        <CreativeWorks setBg={setBackground} />
        <OurWorks bg={background} />
        <OurAchievement setBg={setBackground} />
        <HeroCreativeProcess />
        <CreativeProcess />
        <FAQ />
        <CommercialInterrior />
        <WhatsNew />
        <Form />
        <ParallaxGrid />

        {/* <div className="min-h-screen bg-primary-beige"></div> */}
      </div>
    </SmoothScrolling>
  );
}

export default Home;
