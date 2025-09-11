import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function AboutStudio() {
  const imageRef = useRef(null);
  const divRef = useRef(null);

  useGSAP(() => {
    [imageRef.current, divRef.current].forEach((el) => {
      gsap.fromTo(
        el,
        {
          y: "100px",
          opacity: 0,
        },
        {
          y: "0px",
          opacity: 1,
          duration: 0.5,
          ease: "power1.in",
          scrollTrigger: {
            trigger: el,
            start: "30% 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section className="min-h-screen flex lg:justify-between items-center px-4 lg:px-6 flex-col lg:flex-row py-8 max-lg:space-y-12 lg:space-x-8 2xl:space-x-24 xl:space-x-20">
      <img
        ref={imageRef}
        src="./images/studio-1.png"
        alt="assets"
        className="max-lg:w-full w-[60%] "
      />

      <div className="space-y-2" ref={divRef}>
        <h3 className="font-family-helvetica font-semibold text-yellow-warm-900 text-2xl md:text-4xl">
          Anith Design Studio
        </h3>
        <p className="text-yellow-warm-900/50 font-family-inter text-lg md:text-xl">
          We craft interiors that blend timeless elegance with modern
          functionality, creating spaces that feel personal, refined, and
          enduring.
        </p>

        <div className="bg-[#f9f5ef]">
          <ul className="list-disc list-inside space-y-2 font-family-inter text-yellow-warm-900/50 text-lg md:text-xl">
            <li>Thoughtful, Client-Centered Design</li>
            <li>Precision In Every Detail</li>
            <li>Spaces That Inspire And Last</li>
          </ul>
        </div>

        <img
          src="./images/studio-2.png"
          alt="assets"
          className="w-[80%] lg:w-full mx-auto my-8"
        />
      </div>
    </section>
  );
}
