import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, amount: 0.15 };

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div", ...rest }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  );
};

const lineVariants = {
  hidden: { y: "108%" },
  show: (i) => ({ y: "0%", transition: { duration: 1.05, delay: i * 0.12, ease: [0.76, 0, 0.24, 1] } }),
};

// Masked line-by-line reveal; observer lives on the unclipped outer wrapper.
export const MaskLines = ({ lines, className = "", lineClassName = "", delay = 0, onMount = false, renderLine }) => {
  const trigger = onMount ? { animate: "show" } : { whileInView: "show", viewport: VIEW };
  return (
    <motion.span className={`block ${className}`} initial="hidden" {...trigger} transition={{ delayChildren: delay }}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span custom={i + delay * 8} variants={lineVariants} className={`block ${lineClassName}`}>
            {renderLine ? renderLine(line, i) : line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};
