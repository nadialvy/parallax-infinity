import { motion } from "motion/react";

export default function HeroMedia() {
  return (
    <>
      <section className="min-h-screen flex flex-col justify-between py-8 px-4 lg:px-6">
        <h1 className="font-family-inter font-semibold text-end md:text-9xl text-primary-brown lg:w-[80%] self-end lg:leading-32 max-md:text-6xl max-lg:w-[90%] max-lg:leading-20">
          {"Articles and Awards Reflecting Our Commitment"
            .split(" ")
            .map((text, i) => (
              <motion.span
                initial={{
                  y: 100,
                  opacity: 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
                className="inline-block lg:mx-3 max-lg:mx-2"
              >
                {text}
                {"  "}
              </motion.span>
            ))}
        </h1>

        <motion.p
          initial={{
            x: -500,
            opacity: 0,
          }}
          animate={{
            x: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1.5,
          }}
          className="italic font-family-helvetica text-primary-brown xl:w-[40%] lg:w-[70%] "
        >
          Discover published articles, press highlights, and recognitions that
          showcase our pursuit of timeless interior design.
        </motion.p>
      </section>
      <img src="/images/contact.png" alt="assets" />
    </>
  );
}
