import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import clsxm from "../lib/clsxm";

export default function CreativeWorks({
  setBg,
}: {
  setBg: Dispatch<SetStateAction<boolean>>;
}) {
  const textRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState(false);

  useGSAP(() => {
    const el = textRef.current;

    gsap.fromTo(
      el,
      { opacity: 1, x: 1000 },
      {
        opacity: 1,
        x: -1000,
        duration: 3,
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          end: "bottom -100%",
          scrub: true,
          onUpdate: (self) => {
            if (self.progress >= 0.25) {
              setState(true);
              setBg(true);
            } else {
              setState(false);
              setBg(false);
            }
          },
        },
        ease: "sine.inOut",
      }
    );
  }, []);

  return (
    <section className="text-center py-8 xl:py-16 2xl:py-20 overflow-hidden">
      <h1
        className={clsxm(
          "font-semibold  text-5xl lg:text-9xl duration-200 transition-colors whitespace-nowrap",
          state ? "text-primary-beige" : "text-yellow-warm-900"
        )}
        ref={textRef}
      >
        Our Creative Works
      </h1>
    </section>
  );
}
