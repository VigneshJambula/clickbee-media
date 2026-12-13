import { motion, useMotionValue, useSpring } from "framer-motion";

export const Magnetic = ({ children, strength = 0.25, className = "" }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(Math.max(-8, Math.min(8, (e.clientX - r.left - r.width / 2) * strength)));
    y.set(Math.max(-8, Math.min(8, (e.clientY - r.top - r.height / 2) * strength)));
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.div className={`inline-block ${className}`} style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.div>
  );
};

// Gentle 3D tilt toward the cursor.
export const Tilt = ({ children, max = 5, className = "" }) => {
  const rx = useSpring(0, { stiffness: 150, damping: 18 });
  const ry = useSpring(0, { stiffness: 150, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  };
  const reset = () => { rx.set(0); ry.set(0); };
  return (
    <div className={`[perspective:1200px] ${className}`}>
      <motion.div className="h-full" style={{ rotateX: rx, rotateY: ry }} onMouseMove={onMove} onMouseLeave={reset}>
        {children}
      </motion.div>
    </div>
  );
};
