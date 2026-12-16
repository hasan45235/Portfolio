"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Soft coloured light behind the page. The three glows drift at different
// speeds as you scroll, which gives the page depth without any images.
export default function Backdrop() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const blueY = useTransform(scrollYProgress, [0, 1], ["0vh", "-40vh"]);
  const indigoY = useTransform(scrollYProgress, [0, 1], ["0vh", "35vh"]);
  const amberY = useTransform(scrollYProgress, [0, 1], ["15vh", "-30vh"]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -right-48 -top-48 h-[760px] w-[760px] rounded-full"
        // Gradients (not blur filters) keep this cheap to paint
        style={{
          ...(reduce ? {} : { y: blueY }),
          background: "radial-gradient(closest-side, rgba(124,196,255,0.16), transparent)",
        }}
      />
      <motion.div
        className="absolute -left-56 top-[38%] h-[700px] w-[700px] rounded-full"
        style={{
          ...(reduce ? {} : { y: indigoY }),
          background: "radial-gradient(closest-side, rgba(110,100,255,0.13), transparent)",
        }}
      />
      <motion.div
        className="absolute -bottom-40 right-[8%] h-[640px] w-[640px] rounded-full"
        style={{
          ...(reduce ? {} : { y: amberY }),
          background: "radial-gradient(closest-side, rgba(255,200,87,0.07), transparent)",
        }}
      />
    </div>
  );
}
