import SmoothScrolling from "../components/SmoothScrolling";
import HeroContact from "../containers/HeroContact";
import Form from "../containers/Form";
import Footer from "../containers/Footer";

export default function Contact() {
  return (
    <SmoothScrolling>
      <HeroContact />
      <Form />
      <Footer />
    </SmoothScrolling>
  );
}
