import { motion, useScroll, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { introductionData } from "../data/introduction-data";
import clsx from "clsx";
import AboutStudio from "../containers/AboutStudio";
import CreativeWorks from "../containers/CreativeWorks";
import clsxm from "../lib/clsxm";

function Home() {
  const [background, setBackground] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentSection = introductionData[currentIndex];

  const introSectionRef = useRef(null);

  // Use scroll detection to change content based on scroll position
  const { scrollYProgress } = useScroll({
    target: introSectionRef,
    offset: ["start start", "end end"],
  });

  // Update current index based on scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (progress) => {
      // Calculate which section should be active based on scroll progress. Since we have 3 sections (300vh), each section takes 1/3 of the progress
      let sectionIndex;

      if (progress >= 0.9) {
        // If we're near the end, show the last section
        sectionIndex = introductionData.length - 1;
      } else {
        // Calculate based on progress with better distribution
        sectionIndex = Math.floor(progress * introductionData.length);
        // Ensure we don't exceed bounds
        sectionIndex = Math.max(
          0,
          Math.min(sectionIndex, introductionData.length - 1)
        );
      }

      setCurrentIndex(sectionIndex);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  const handlePrev = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      scrollToSection(newIndex);
    }
  };

  const handleNext = () => {
    if (currentIndex < introductionData.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      scrollToSection(newIndex);
    }
  };

  const scrollToSection = (sectionIndex: number) => {
    if (introSectionRef.current) {
      const sectionElement = introSectionRef.current as HTMLElement;
      const rect = sectionElement.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const sectionTop = rect.top + currentScrollY;

      // Calculate target scroll position based on section index
      // Each section represents 1/3 of the 300vh (100vh each)
      const sectionHeight =
        sectionElement.offsetHeight / introductionData.length;
      const targetScrollY = sectionTop + sectionIndex * sectionHeight;

      window.scrollTo({
        top: targetScrollY,
        behavior: "smooth",
      });
    }
  };
  return (
    <div
      className={clsxm(
        "duration-200 transition-colors",
        background ? "bg-primary-brown" : "bg-primary-beige"
      )}
    >
      {/* hero section */}
      <div className="w-full">
        <div className="w-full min-h-screen bg-[url('/images/hero.webp')] bg-cover bg-center flex flex-col items-center justify-end relative">
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Content */}
          <div className="w-full px-4 lg:px-12 relative z-10">
            <motion.p
              className="uppercase font-family-inter font-light text-xs text-center text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Where Vision takes Shape
            </motion.p>
            <motion.p
              className="text-center text-balance uppercase text-white text-[18px] lg:text-[34px] font-light font-family-helvetica mt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              We create custom interior concepts for homes and businesses
              worldwide, merging refined luxury with practical design.
            </motion.p>
          </div>
          <motion.div
            className="flex justify-between w-full px-4 py-5 relative z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-[10px] lg:text-xs text-white italic font-family-inter">
              CONTACT US
            </p>
            <p className="text-[10px] lg:text-xs text-white italic font-family-inter">
              PORTFOLIO
            </p>
          </motion.div>
        </div>
      </div>

      {/* introduction section */}
      <div className="w-full h-[300vh]" ref={introSectionRef}>
        <div className="w-full h-screen sticky top-0 left-0 right-0 bg-[url('/images/introduction.webp')] bg-cover bg-center flex flex-col items-center justify-between">
          <div></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection.id}
              className="flex gap-x-10 items-start justify-center w-full max-w-[800px]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <p className="font-light text-[20px] font-family-inter text-yellow-warm-700">
                {currentSection.number}
              </p>
              <div>
                <p className="font-light text-[20px] font-family-inter text-yellow-warm-700">
                  {currentSection.title}
                </p>
                <p className="font-family-inter font-light mt-4 text-5xl text-yellow-warm-900">
                  {currentSection.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex px-6 py-5 w-full justify-between">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={clsx(
                "flex gap-x-4 w-[128px] items-center justify-between border border-yellow-warm-700 rounded-full h-[31px] px-4",
                currentIndex === 0
                  ? "opacity-30 cursor-not-allowed"
                  : "hover:bg-yellow-warm-300 hover:cursor-pointer transition-all duration-300 ease-in-out hover:shadow-md transform hover:-translate-y-1"
              )}
            >
              <img src="/icons/arrow.svg" alt="arrow" className="w-4 h-4" />
              <p className="italic text-xs text-yellow-warm-700">Prev</p>
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === introductionData.length - 1}
              className={clsx(
                "flex gap-x-4 w-[128px] items-center justify-between border border-yellow-warm-700 rounded-full h-[31px] px-4",
                currentIndex === introductionData.length - 1
                  ? "opacity-30 cursor-not-allowed"
                  : "hover:bg-yellow-warm-300 hover:cursor-pointer transition-all duration-300 ease-in-out hover:shadow-md transform hover:-translate-y-1"
              )}
            >
              <p className="italic text-xs text-yellow-warm-700">Next</p>
              <img
                src="/icons/arrow.svg"
                alt="arrow"
                className="w-4 h-4 rotate-180"
              />
            </button>
          </div>
        </div>
      </div>
      {/* About Anith Studio section */}
      <AboutStudio />

      {/* Our Creative Works */}
      <CreativeWorks setBg={setBackground} />

      <div className="min-h-screen"></div>
    </div>
  );
}

export default Home;
