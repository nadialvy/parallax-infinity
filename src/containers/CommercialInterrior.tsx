import { motion } from "motion/react";

export default function CommercialInterrior() {
  const logos = Array.from({ length: 10 }, (_, i) => (
    <img
      key={i}
      src="/images/logoipsum.webp"
      alt="logo"
      className="w-64 mx-8 flex-shrink-0"
    />
  ));

  return (
    <div className="w-full pt-10 pb-28 bg-primary-beige overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        <div className="flex">{logos}</div>
        <div className="flex">{logos}</div>
      </motion.div>

      <div className="w-full h-screen mt-20 px-4 flex items-center justify-center relative">
        <video
          src="/videos/best-commercial-interrior.mp4"
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-8 left-8 z-10">
          <h2 className="text-[40px]/13 lg:text-[60px]/13 font-light text-white font-family-inter">
            Best <br /> Commercial <br /> Interrior
          </h2>
        </div>
      </div>
    </div>
  );
}
