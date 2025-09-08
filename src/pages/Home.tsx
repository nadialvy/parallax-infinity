import clsx from "clsx";
import { motion, useInView } from "motion/react";
import { useState, useRef } from "react";
import { introductionData } from "../data/introduction-data";

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentSection = introductionData[currentIndex];

  const introSectionRef = useRef(null);
  const isInView = useInView(introSectionRef, {
    once: true,
    margin: "-100px",
  });

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? introductionData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === introductionData.length - 1 ? 0 : prev + 1
    );
  };
  return (
    <div>
      {/* hero section */}
      <div className="w-full">
        <div className="w-full min-h-screen bg-[url('/public/images/hero.webp')] bg-cover bg-center flex flex-col items-center justify-end relative">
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
      <div className="w-full" ref={introSectionRef}>
        <div className="w-full min-h-screen bg-[url('/public/images/introduction.webp')] bg-cover bg-center flex flex-col items-center justify-between relative">
          <div></div>
          <motion.div
            key={currentSection.id}
            className="flex gap-x-10 items-start justify-center w-full max-w-[800px]"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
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
    </div>
  );
}

export default Home;
