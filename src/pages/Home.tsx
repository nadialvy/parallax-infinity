import { motion } from "motion/react";

function Home() {
  return (
    <div>
      {/* hero section */}
      <div className="w-full">
        <div className="w-full min-h-screen bg-[url('./assets/images/hero.webp')] bg-cover bg-center flex flex-col items-center justify-end relative">
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Content */}
          <div
            className="w-full px-4 lg:px-12 relative z-10"
          >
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
    </div>
  );
}

export default Home;
