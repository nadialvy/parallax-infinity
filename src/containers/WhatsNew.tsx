import WhatsNewItem, {
  type WhatsNewItemProps,
} from "../components/WhatsNewItem";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const whatsNewData: WhatsNewItemProps[] = [
  {
    image: "/images/whats-new/1.webp",
    type: "PENTHOUSE",
    title: "Skyview Penthouse Offers Unmatched Luxury and Breathtaking Views",
    url_direction: "/projects/modern-minimalist-apartment",
  },
  {
    image: "/images/whats-new/2.webp",
    type: "CONDO",
    title:
      "Urban Oasis Condo Blends Modern Design with Comfort and Convenience",
    url_direction: "/events/interior-design-workshop",
  },
  {
    image: "/images/whats-new/3.webp",
    type: "appartment",
    title: "Serenity Lake Apartment Is a True Statement of Refined Taste",
    url_direction: "/collaborations/local-artisans",
  },
  {
    image: "/images/whats-new/2.webp",
    type: "Project",
    title: "A Modern Minimalist Apartment in the Heart of the City",
    url_direction: "/projects/modern-minimalist-apartment",
  },
  {
    image: "/images/whats-new/3.webp",
    type: "Event",
    title: "Join Us for an Exclusive Interior Design Workshop",
    url_direction: "/events/interior-design-workshop",
  },
  {
    image: "/images/whats-new/1.webp",
    type: "Collaboration",
    title: "Partnering with Local Artisans for Unique Home Decor",
    url_direction: "/collaborations/local-artisans",
  },
];

export default function WhatsNew() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [measurements, setMeasurements] = useState<{
    leadPad: number;
    endPad: number;
    maxShift: number;
    mounted: boolean;
  }>({
    leadPad: 0,
    endPad: 0,
    maxShift: 0,
    mounted: false,
  });

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });

  const horizontalProgress = useTransform(scrollYProgress, [0, 0.85], [0, 1]);

  const unpinProgress = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  const xRaw = useTransform(
    horizontalProgress,
    [0, 1],
    [0, -measurements.maxShift]
  );
  const x = useSpring(xRaw, { stiffness: 100, damping: 20 });

  // Text fade animation based on horizontal scroll progress
  const textOpacity = useTransform(
    horizontalProgress,
    [0, 0.3, 0.45, 0.7],
    [1, 1, 0.5, 0]
  );
  const textX = useTransform(horizontalProgress, [0, 0.15, 0.5], [0, -10, -15]);

  // Viewport positioning for unpinning effect with lighter spring animation
  const viewportYRaw = useTransform(
    unpinProgress,
    [0, 1],
    [0, -100]
  );
  const viewportY = useSpring(viewportYRaw, { stiffness: 800, damping: 80 });

  useEffect(() => {
    const calculateMeasurements = () => {
      if (!viewportRef.current || !railRef.current) return;

      const viewportW = viewportRef.current.clientWidth;
      const firstCard = railRef.current.querySelector(
        "[data-card]"
      ) as HTMLElement;

      if (!firstCard) return;

      const firstCardW = firstCard.getBoundingClientRect().width;
      const leadPad = Math.max(0, viewportW - firstCardW);

      // Calculate total rail width
      const gap = 24;
      const cardWidth = firstCardW;
      const totalCardsWidth = cardWidth * whatsNewData.length;
      const totalGapsWidth = gap * (whatsNewData.length - 1);
      const railWidth = leadPad + totalCardsWidth + totalGapsWidth;

      // Calculate maxShift to stop when last card is fully visible
      // We want the last card to be completely in view when unpinning starts
      const maxShift = Math.max(0, railWidth - viewportW);

      setMeasurements({
        leadPad,
        endPad: 0,
        maxShift,
        mounted: true,
      });
    };
    calculateMeasurements();
    const handleResize = () => calculateMeasurements();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full bg-primary-brown">
      {/* WRAPPER: ruang scroll (bukan sticky) */}
      <div
        ref={wrapperRef}
        style={{
          height: `${(whatsNewData.length + 5) * 100}vh`,
          position: "relative",
          overflow: "visible",
        }}
      >
        {/* VIEWPORT: yang sticky with conditional transform */}
        <motion.div
          ref={viewportRef}
          className="sticky top-0 h-screen overflow-hidden"
          style={{ y: viewportY }}
        >
          {/* Desktop layout: background text layers behind the cards */}
          <motion.div
            className="hidden md:flex absolute inset-0 z-0 flex-col justify-between"
            style={{ opacity: textOpacity, x: textX }}
          >
            <div className="px-8 pt-12 pb-8">
              <h1 className="text-7xl/15 text-white mb-4 font-light font-family-helvetica">
                What's New <br /> At Anith
              </h1>
            </div>
            <div className="px-8 py-10">
              <p className="max-w-[500px] text-white/50 font-family-inter font-light text-[22px]">
                Catch up on the most recent happenings at our studio — where
                creativity, innovation, and design excellence come together.
              </p>
            </div>
          </motion.div>

          {/* Mobile layout: text above and below cards */}
          <div className="md:hidden flex flex-col h-full">
            <div className="px-5 pt-8 pb-6 flex-shrink-0">
              <h1 className="text-[44px]/10 text-white mb-2 font-light font-family-helvetica">
                What's New at <br /> Anith
              </h1>
            </div>
            <div className="flex-1 min-h-0" />
            <div className="px-5 pt-6 pb-8 flex-shrink-0">
              <p className="text-white/50 font-family-inter font-light text-[14px]">
                Catch up on the most recent happenings at our studio — where
                creativity, innovation, and design excellence come together.
              </p>
            </div>
          </div>

          {/* Scrolling cards - shared between mobile and desktop */}
          <div className="absolute inset-0 z-10 flex items-center">
            <motion.div
              ref={railRef}
              className="flex items-center gap-2"
              style={{
                x,
                willChange: "transform",
              }}
            >
              {/* Leading spacer */}
              <div style={{ width: measurements.leadPad }} aria-hidden />

              {/* Cards - render first card immediately, others after measurement */}
              {whatsNewData.map((item, index) => {
                if (!measurements.mounted && index > 0) return null;

                return (
                  <div
                    key={index}
                    data-card
                    className="flex-shrink-0 w-[360px] md:w-[380px] lg:w-[400px]"
                  >
                    <WhatsNewItem {...item} />
                  </div>
                );
              })}

              {/* Trailing spacer to ensure last card is fully visible */}
              <div style={{ width: measurements.endPad }} aria-hidden />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
