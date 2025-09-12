import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";

export default function HeroCreativeProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ourRef = useRef<HTMLHeadingElement>(null);
  const creativeRef = useRef<HTMLHeadingElement>(null);
  const processRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [maxMovement, setMaxMovement] = useState({ our: 200, process: -200 });

  // Detect when section comes into view
  const isInView = useInView(titleRef, {
    once: true,
    margin: "-100px",
  });

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Calculate maximum movement before collision
  useEffect(() => {
    const calculateMaxMovement = () => {
      if (!ourRef.current || !creativeRef.current || !processRef.current)
        return;

      const ourRect = ourRef.current.getBoundingClientRect();
      const creativeRect = creativeRef.current.getBoundingClientRect();
      const processRect = processRef.current.getBoundingClientRect();

      const ourMaxMove = Math.max(0, creativeRect.left - ourRect.right - 10);
      const processMaxMove = Math.min(
        0,
        creativeRect.right - processRect.left + 10
      );

      setMaxMovement({
        our: Math.min(ourMaxMove, isMobile ? 100 : 200),
        process: Math.max(processMaxMove, isMobile ? -100 : -200),
      });
    };

    calculateMaxMovement();
    window.addEventListener("resize", calculateMaxMovement);

    return () => window.removeEventListener("resize", calculateMaxMovement);
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const ourTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [0, maxMovement.our]
  );

  const processTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [0, maxMovement.process]
  );

  return (
    <div className="w-full min-h-screen bg-[url('/images/hero-creative-process.webp')] bg-cover bg-center flex items-center justify-between relative">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="w-full lg:hidden text-6xl text-center flex flex-col text-white justify-center items-center"
      >
        <h1>Our</h1>
        <h1 className="my-2">Creative</h1>
        <h1>Process</h1>
      </motion.div>
      <div
        ref={containerRef}
        className="w-full px-2 hidden lg:px-6 xl:px-24 lg:flex items-center justify-between"
      >
        <motion.h1
          ref={ourRef}
          className="relative text-white text-[60px] md:text-[80px] whitespace-nowrap md:translate-x-0"
          style={{
            x: ourTransform,
            transformOrigin: "left center",
          }}
        >
          Our...
        </motion.h1>

        <h1
          ref={creativeRef}
          className="relative text-white text-[60px] md:text-[80px] z-10"
        >
          Creative
        </h1>

        <motion.h1
          ref={processRef}
          className="relative text-white text-[60px] md:text-[80px] whitespace-nowrap md:translate-x-0"
          style={{
            x: processTransform,
            transformOrigin: "right center",
          }}
        >
          ...Process
        </motion.h1>
      </div>
    </div>
  );
}
