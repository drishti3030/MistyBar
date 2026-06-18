"use client";

import { useRef } from "react";
import { motion, useInView, type UseInViewOptions } from "framer-motion";

type FadeDirection = "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn";

interface FadeInProps {
  children: React.ReactNode;
  direction?: FadeDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  margin?: UseInViewOptions["margin"];
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

const variants = {
  fadeUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
  },
  fadeRight: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
  },
};

export default function FadeIn({
  children,
  direction = "fadeUp",
  delay = 0,
  duration = 0.6,
  once = true,
  className = "",
  margin = "-80px",
  onClick,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin });

  const { initial, animate } = variants[direction];

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? animate : initial}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
