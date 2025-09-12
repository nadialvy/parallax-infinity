import { AnimatePresence, motion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { introductionData } from "../data/introduction-data";
import clsx from "clsx";

export default function Introduction() {
  const introSectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentSection = introductionData[currentIndex];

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
    <div className="w-full h-[300vh]" ref={introSectionRef}>
      <div className="w-full px-4 lg:px-0 h-screen sticky top-0 left-0 right-0 bg-[url('/images/introduction.webp')] bg-cover bg-center flex flex-col items-center justify-between">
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
            <p className="font-light text-[12px] lg:text-[20px] font-family-inter text-yellow-warm-700">
              {currentSection.number}
            </p>
            <div>
              <p className="font-light text-[12px] lg:text-[20px] font-family-inter text-yellow-warm-700">
                {currentSection.title}
              </p>
              <p className="font-family-inter font-light mt-4 text-[30px] lg:text-5xl text-yellow-warm-900">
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
  );
}
