import { Star } from "lucide-react";
import {
  useInView,
  useScroll,
  useTransform,
  motion,
  useSpring,
  easeInOut,
} from "motion/react";
import React, { useEffect, useRef } from "react";
import { achievements } from "../data/achievement";
import clsxm from "../lib/clsxm";

export default function OurAchievement({
  setBg,
}: {
  setBg?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref);

  const { scrollYProgress } = useScroll({
    target: ref,
  });

  //   animetion content
  const opacity01 = useTransform(scrollYProgress, [0.05, 0.2], [1, 0]);
  const y01 = useTransform(scrollYProgress, [0.05, 0.25], [0, -50], {
    ease: easeInOut,
  });

  const opacity02 = useTransform(scrollYProgress, [0, 0.2, 0.7], [0, 1, 0]);
  const y02 = useTransform(scrollYProgress, [0, 0.25], [100, 0], {
    ease: easeInOut,
  });

  const opacity03 = useTransform(scrollYProgress, [0.4, 0.75], [0, 1]);
  const y03 = useTransform(scrollYProgress, [0.4, 0.75], [100, 0]);

  const snapProgressDiv = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 20,
  });

  const div1Y = useTransform(
    snapProgressDiv,
    [0, 0.25, 0.5, 0.75],
    ["0%", "-100%", "-100%", "-200%"],
    {
      ease: easeInOut,
    }
  );

  function getMotion(i: number) {
    switch (i) {
      case 0:
        return { opacity: opacity01, y: y01 };
      case 1:
        return { opacity: opacity02, y: y02 };
      case 2:
        return { opacity: opacity03, y: y03 };
    }
  }

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.25, 0.75],
    ["rgba(246, 241, 235, 0)", "rgba(246, 241, 235, 1)", "#403A34", "#4E574B"]
  );

  const textColor50 = useTransform(
    scrollYProgress,
    [0, 0.25],
    ["#483C1E", "#F7F4ED"]
  );

  const textColor100 = useTransform(
    scrollYProgress,
    [0, 0.25],
    ["#483C1E", "#E5DDC6"]
  );

  useEffect(() => {
    if (setBg) {
      if (isInView) setBg(false);
      else setBg(true);
    }
  }, [isInView, setBg]);

  return (
    <motion.section
      ref={ref}
      className="min-h-[300vh] px-4"
      style={{ backgroundColor }}
    >
      <div className="min-h-screen pzx-4 lg:px-6 md:py-8 md:pt-12 max-md:pt-4 max-md:py-4 sticky top-0">
        <motion.h5
          style={{
            color: textColor100,
          }}
          className="md:text-3xl text-yellow-warm-700 font-extralight font-family-inter max-md:text-2xl"
        >
          / Our Achievement
        </motion.h5>

        <div className="flex justify-between items-stretch mt-5 lg:flex-row max-lg:flex-col-reverse">
          {/* content description */}
          <div className="flex flex-col justify-between relative min-h-[250px] md:mt-10 max-lg:mt-3">
            {achievements.map((ach, i) => {
              const motionProps = getMotion(i);
              return (
                <motion.div
                  key={i}
                  style={motionProps}
                  className="absolute top-0 left-0 right-0 h-full max-md:bottom-0 "
                >
                  <div className="relative h-32">
                    <h1 className="flex items-start md:text-5xl max-md:text-2xl w-[400px] xl:w-[500px] 2xl:w-[600px]">
                      <motion.span
                        style={{ color: textColor50 }}
                        className="text-yellow-warm-700 text-2xl lg:mr-2"
                      >
                        0{i + 1}
                      </motion.span>
                      <motion.span
                        style={{
                          color: textColor100,
                        }}
                        className="ml-3 lg:mt-3 md:whitespace-nowrap"
                      >
                        {ach.title}
                      </motion.span>
                    </h1>
                  </div>

                  {/* spec */}
                  <div className="w-full h-fit  absolute bottom-0">
                    <table className="lg:w-[500px] xl:w-[600px] text-sm textyellowarm font-family-inter">
                      <tbody>
                        <tr className="align-top">
                          <motion.td
                            style={{
                              color: textColor100,
                            }}
                            className=" font-bold w-24 py-2 max-md:py-1 md:text-base"
                          >
                            YEAR
                          </motion.td>
                          <motion.td
                            style={{
                              color: textColor100,
                            }}
                            className=" w-6 md:pt-2"
                          >
                            :
                          </motion.td>
                          <motion.td
                            style={{
                              color: textColor100,
                            }}
                            className=" py-2 max-md:py-1 md:text-base font-light"
                          >
                            {ach.year}
                          </motion.td>
                        </tr>
                        <tr className="align-top">
                          <motion.td
                            style={{
                              color: textColor100,
                            }}
                            className=" font-bold py-2 max-md:py-1 md:text-base"
                          >
                            PROJECT
                          </motion.td>
                          <motion.td
                            style={{ color: textColor100 }}
                            className="md:text-base md:pt-2"
                          >
                            :
                          </motion.td>
                          <motion.td
                            style={{
                              color: textColor100,
                            }}
                            className=" py-2 max-md:py-1 md:text-base font-light"
                          >
                            {ach.project}
                          </motion.td>
                        </tr>
                        <tr className="align-top">
                          <motion.td
                            style={{
                              color: textColor100,
                            }}
                            className=" font-bold py-2 max-md:py-1 md:text-base"
                          >
                            DETAILS
                          </motion.td>
                          <motion.td
                            style={{ color: textColor100 }}
                            className="md:text-base md:pt-2"
                          >
                            :
                          </motion.td>
                          <motion.td
                            style={{
                              color: textColor100,
                            }}
                            className=" py-2 max-md:py-1 text-justify md:text-base font-light"
                          >
                            {ach.detail}
                          </motion.td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* image sectionn */}
          <div
            className={clsxm(
              "lg:w-[400px] lg:h-[400px] xl:w-[550px] xl:h-[550px] md:w-full md:h-[400px] relative flex items-end max-md:h-[400px] overflow-hidden border z-20",
              "flex flex-col overflow-y-hidden"
            )}
          >
            {/* <div> */}
            <motion.div
              style={{
                y: div1Y,
                backgroundImage: `url(${achievements[0].imageDesktop})`,
              }}
              transition={{
                ease: "easeInOut",
              }}
              className="w-full lg:min-h-[400px] xl:min-h-[550px] max-md:min-h-[400px] bg-center bg-cover md:w-full md:min-h-[400px] "
            ></motion.div>
            <motion.div
              style={{
                y: div1Y,
                backgroundImage: `url(${achievements[1].imageDesktop})`,
              }}
              transition={{
                ease: "easeInOut",
              }}
              className="w-full lg:min-h-[400px] xl:min-h-[550px] max-md:min-h-[400px] bg-center bg-cover md:w-full md:min-h-[400px] "
            ></motion.div>
            <motion.div
              style={{
                y: div1Y,
                backgroundImage: `url(${achievements[2].imageDesktop})`,
              }}
              transition={{
                ease: "easeInOut",
              }}
              className="w-full lg:min-h-[400px] xl:min-h-[550px] max-md:min-h-[400px] bg-center bg-cover md:w-full md:min-h-[400px] "
            ></motion.div>
            {/* </div> */}

            {achievements.map((ac, i) => {
              const motionProps = getMotion(i);
              return (
                <motion.div
                  className="bg-primary-beige m-5 float-end p-3 space-y-4 z-40 absolute bottom-0 left-0 right-0"
                  style={motionProps}
                >
                  <div className="flex justify-between">
                    <div className="flex gap-1 items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={20} />
                      ))}
                    </div>
                    <h3 className="font-semibold text-yellow-warm-900">
                      {ac.author}
                    </h3>
                  </div>
                  <h5 className="font-light text-yellow-warm-900 md:text-xl max-md:text-sm">
                    "{ac.comment}"
                  </h5>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
