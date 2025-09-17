import SmoothScrolling from "../components/SmoothScrolling";
import HeroMedia from "../containers/HeroMedia";
import Introduction from "../containers/Introduction";
import OurAchievement from "../containers/OurAchievements";
import Footer from "../containers/Footer";

export default function Media() {
  return (
    <SmoothScrolling>
      <HeroMedia />
      <Introduction />

      <OurAchievement />
      <Footer />
    </SmoothScrolling>
  );
}
