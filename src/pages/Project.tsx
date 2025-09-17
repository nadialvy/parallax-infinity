import React, { useState } from "react";
import { ListProject } from "../data/project-pages";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

export default function Project() {
  const [state, setState] = useState(0);

  return (
    <section className="relative h-screen bg-black">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={state}
            className="absolute inset-0 bg-cover bg-center bg-black/50 bg-blend-multiply"
            style={{
              backgroundImage: `url(${ListProject[state].image})`,
            }}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 1,
              ease: [0.25, 1, 0.5, 1],
            }}
          />
        </AnimatePresence>
      </div>

      {/* Scrollable Content */}
      <div className="relative z-10 h-full px-4 lg:px-6 py-12 space-y-8 overflow-y-auto scroll-smooth overflow-x-hidden scrollbar-hidden max-md:flex max-md:flex-col max-md:justify-center">
        {ListProject.map((proj, i) => (
          <Link
            to={"/"}
            key={i}
            className="md:my-8 block duration-200 transition-opacity hover:opacity-70 max-md:my-2 w-fit"
          >
            <motion.h1
              className="text-yellow-warm-50 md:text-6xl font-family-inter font-extralight max-md:text-3xl"
              onMouseEnter={() => setState(i)}
            >
              {proj.title}{" "}
              <span className="text-xl align-top font-medium">
                ( {i + 1 < 10 ? "0" + (i + 1) : i + 1} )
              </span>
            </motion.h1>
          </Link>
        ))}
      </div>
    </section>
  );
}
