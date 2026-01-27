import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const MouseGlow = () => {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const hideCursor = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseleave", hideCursor);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Large glow effect */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-30"
        style={{
          background: `radial-gradient(600px circle at ${cursorXSpring}px ${cursorYSpring}px, hsla(9, 89%, 64%, 0.15), transparent 40%)`,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Secondary glow */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-30"
        style={{
          background: `radial-gradient(300px circle at ${cursorXSpring}px ${cursorYSpring}px, hsla(347, 89%, 64%, 0.1), transparent 40%)`,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Small cursor glow */}
      <motion.div
        className="pointer-events-none fixed w-8 h-8 rounded-full z-40 mix-blend-screen hidden md:block"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          x: "-50%",
          y: "-50%",
          background: "radial-gradient(circle, hsla(9, 89%, 64%, 0.6) 0%, transparent 70%)",
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
};

export default MouseGlow;