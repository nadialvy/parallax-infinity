import clsx from "clsx";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

export type FAQProps = {
  question: string;
  answer: string;
};

export default function FAQItem({ question, answer }: FAQProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="mb-4 relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <hr className="border-t-[1.6px] border-dashed border-yellow-warm-900" />
      <div className="flex w-full mt-1 justify-between items-center cursor-pointer hover:opacity-80 transition-opacity">
        <p
          className={clsx(
            "font-family-inter text-[16px] lg:text-[26px] mt-2 font-light text-yellow-warm-900 transition-all duration-500",
            isHovered && "px-4"
          )}
        >
          {question}
        </p>
        <div className="relative w-8 h-8 flex items-center justify-center">
          <motion.div
            className="relative w-6 h-6"
            animate={{
              rotate: isHovered ? 180 : 0,
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <motion.div className="absolute scale-[60%] top-1/2 left-0 w-full h-0.5 bg-yellow-warm-900 transform -translate-y-1/2" />
            <motion.div
              className="absolute left-1/2 scale-[60%] top-0 w-0.5 h-full bg-yellow-warm-900 transform -translate-x-1/2"
              animate={{
                opacity: isHovered ? 0 : 1,
                scaleY: isHovered ? 0 : 1,
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
                delay: isHovered ? 0.1 : 0,
              }}
            />
          </motion.div>
        </div>
      </div>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <motion.p
              className="text-[14px] lg:text-[18px] font-light font-family-inter text-yellow-warm-900 pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, x: 17 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {answer}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
