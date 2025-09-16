"use client";
import { ReactLenis } from "@studio-freight/react-lenis";
import React from "react";

interface SmoothScrollingProps {
  children: React.ReactNode;
}

function SmoothScrolling({ children }: SmoothScrollingProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.04,
        duration: 5,
        smoothWheel: true,
        // smoothTouch: true,
        wheelMultiplier: 1.1,
        touchMultiplier: 1.2,
        infinite: false,
        // ease: (t) => 1 - (1 - t) ** 4,
      }}
    >
      <div>{children}</div>
    </ReactLenis>
  );
}

export default SmoothScrolling;
