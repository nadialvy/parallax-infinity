import { motion, useScroll, useSpring, useTransform } from "motion/react";
import React, { useRef } from "react";

export default function CreativeProcess() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
  });

  const snapProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 15,
  });

  const opacity = {
    creative: useTransform(snapProgress, [0, 0.25], [0, 1]),
    transparency: useTransform(snapProgress, [0.25, 0.5], [0, 1]),
    respect: useTransform(snapProgress, [0.5, 0.75], [0, 1]),
    versality: useTransform(snapProgress, [0.75, 0.9], [0, 1]),
  };

  const y = {
    creative: useTransform(snapProgress, [0, 0.25], [100, 0]),
    transparency: useTransform(snapProgress, [0.25, 0.5], [100, 0]),
    respect: useTransform(snapProgress, [0.5, 0.75], [100, 0]),
    versality: useTransform(snapProgress, [0.75, 0.9], [100, 0]),
  };

  return (
    <section ref={ref} className="min-h-[500vh] bg-primary-beige px-4 lg:px-6">
      <div className="flex justify-between sticky lg:py-8 xl:py-12 2xl:pt-14 top-0 py-4">
        <div className="xl:space-y-8 lg:space-y-4 sticky">
          <h3 className=" font-family-helvetica md:text-6xl whitespace-nowrap max-md:text-3xl">
            Our Creative Process
          </h3>

          <div className=" xl:w-[70%]">
            <motion.div
              className="border-b py-5 space-y-2"
              style={{
                opacity: opacity.creative,
                y: y.creative,
              }}
            >
              <h3 className="md:text-2xl">Creativity</h3>
              <p className="font-light text-primary-brown/80">
                Instead of following trends, we let ourselves be guided by
                context and inspired by the potential of each space, discovering
                new ways to create memorable experiences.
              </p>
            </motion.div>

            <motion.div
              className="border-b py-5 space-y-2"
              style={{
                opacity: opacity.transparency,
                y: y.transparency,
              }}
            >
              <h3 className="md:text-2xl">Transparency</h3>
              <p className="font-light text-primary-brown/80">
                We communicate intentions, timelines, and budgets with clarity,
                so you can have a complete understanding of how your vision will
                come to life.
              </p>
            </motion.div>

            <motion.div
              className="border-b py-5 space-y-2"
              style={{
                opacity: opacity.respect,
                y: y.respect,
              }}
            >
              <h3 className="md:text-2xl">Respect</h3>
              <p className="font-light text-primary-brown/80">
                We treat every space we design with the same care we would give
                our own home, honoring the purpose and identity of each place.
              </p>
            </motion.div>

            <motion.div
              className="border-b py-5 space-y-2"
              style={{
                opacity: opacity.versality,
                y: y.versality,
              }}
            >
              <h3 className="md:text-2xl">Versatility</h3>
              <p className="font-light text-primary-brown/80">
                For us, versatility is not only about adaptability, but also the
                ability to transform each space in harmony with the lifestyle
                and personality of the client.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="flex items-end justify-end mr-10 mb-5 relative lg:w-[600px] max-md:hidden">
          <motion.img
            src="/images/creative/creative-1.png"
            alt="assets"
            className="lg:w-[90%] xl:w-full 2xl:w-[80%] float-end absolute"
            style={{
              opacity: opacity.creative,
              y: y.creative,
            }}
          />
          <motion.img
            src="/images/creative/creative-2.png"
            alt="assets"
            className="lg:w-[90%] xl:w-full 2xl:w-[80%] float-end absolute"
            style={{
              opacity: opacity.transparency,
              y: y.transparency,
            }}
          />
          <motion.img
            src="/images/creative/creative-3.png"
            alt="assets"
            className="lg:w-[90%] xl:w-full 2xl:w-[80%] float-end absolute"
            style={{
              opacity: opacity.respect,
              y: y.respect,
            }}
          />
          <motion.img
            src="/images/creative/creative-4.png"
            alt="assets"
            className="lg:w-[90%] xl:w-full 2xl:w-[80%] float-end absolute"
            style={{
              opacity: opacity.versality,
              y: y.versality,
            }}
          />
        </div>
      </div>
    </section>
  );
}
