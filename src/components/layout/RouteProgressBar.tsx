import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Thin cyan loading bar at the very top of the viewport.
 * Fires on every route change, mimics NProgress behaviour.
 */
export default function RouteProgressBar() {
  const [location] = useLocation();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setLoading(true);
    setProgress(0);

    // Quick ramp to 80 % then hold
    const ramp = setInterval(() => {
      setProgress((p) => {
        if (p >= 80) { clearInterval(ramp); return 80; }
        return p + Math.random() * 18;
      });
    }, 80);

    // Complete after transition duration
    const done = setTimeout(() => {
      clearInterval(ramp);
      setProgress(100);
      setTimeout(() => setLoading(false), 300);
    }, 500);

    return () => {
      clearInterval(ramp);
      clearTimeout(done);
    };
  }, [location]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-[999] h-[2px] pointer-events-none"
          style={{ background: "var(--gis-surface)" }}
        >
          <motion.div
            className="h-full"
            style={{
              width: `${progress}%`,
              background:
                "linear-gradient(90deg, var(--brand-primary), rgba(230,180,6,0.7))",
              boxShadow: "0 0 10px var(--brand-primary), 0 0 20px rgba(211,168,6,0.5)",
              transition: "width 0.12s linear",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
