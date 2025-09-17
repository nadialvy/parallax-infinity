import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { OurWorksContent } from "../data/our-works";
import { useRef } from "react";
import clsxm from "../lib/clsxm";
import { clsx } from "clsx";

export default function OurWorks({ bg }: { bg: boolean }) {
  //   const content = OurWorksContent[0];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const snapProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 50,
  });

  const x = useTransform(
    snapProgress,
    [0, 1],
    ["0%", `-${(OurWorksContent.length - 1) * 102}%`]
  );

  return (
    <section
      ref={ref}
      className={clsx("relative", bg && "text-yellow-warm-50")}
      style={{
        height: `${OurWorksContent.length * 100}vh`,
      }}
    >
      <div className="sticky top-0">
        <div className="flex overflow-hidden space-x-4 lg:space-x-6">
          {OurWorksContent.map((content, i) => (
            <motion.div
              key={i}
              className={clsxm("h-full flex flex-col flex-1 min-w-full ")}
              style={{
                x,
              }}
            >
              <div
                className="w-full z-20 relative h-[50vh] lg:h-[40vh] xl:h-[50vh] max-md:hidden"
                style={{
                  backgroundImage: `url("${content.imageDesktop}")`,
                }}
              />

              {/* content container */}
              <div className="px-4 lg:px-6 flex flex-col justify-between max-md:h-screen py-4 h-[50vh] lg:h-[60vh] xl:h-[50vh]">
                {/* title description */}
                <div className="max-lg:flex-col justify-start lg:justify-between items-start lg:flex-row flex space-x-6">
                  <h1 className="md:text-7xl max-lg:text-3xl max-md:w-[50%] ">
                    {content.title}
                  </h1>

                  <div
                    className="w-full z-20 relative max-[350px]:h-[100px] h-[300px] mt-5 md:hidden bg-center"
                    style={{
                      backgroundImage: `url("${content.image}")`,
                    }}
                  />

                  <p className="lg:w-[60%] xl:w-[50%] md:text-2xl max-md:text-lg font-family-inter font-light max-md:mt-3 md:mt-0">
                    {content.description}
                  </p>
                </div>

                {/* content bawah */}
                <div className="flex justify-between md:items-center mt-14 md:mt-32 max-md:flex-col items-start max-md:space-y-2 md:space-y-0 ">
                  <h3 className="">
                    <span className="font-bold">LOCATION : </span>
                    {content.location}
                  </h3>

                  <h3 className=" flex space-x-1">
                    <span className="font-bold">SIZE : </span>
                    <span className="flex items-start">
                      <span>{content.size}M</span>
                      <span className="text-xs">2</span>
                    </span>
                  </h3>

                  <h3 className="">
                    <span className="font-bold">TYPE : </span>
                    {content.type}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
