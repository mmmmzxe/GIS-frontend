import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import type { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

const variants = {
  initial: { opacity: 0, y: 18, filter: "blur(4px)" },
  enter:   { opacity: 1, y: 0,  filter: "blur(0px)" },
  exit:    { opacity: 0, y: -12, filter: "blur(2px)" },
};

export default function PageTransition({ children }: PageTransitionProps) {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location}
        variants={variants}
        initial="initial"
        animate="enter"
        exit="exit"
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
