import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 30,
};

export const SPRING_SMOOTH = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 28,
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 16 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#1D4ED8]"
    />
  );
}

interface PopValueProps {
  valueKey: string | number;
  children: ReactNode;
  className?: string;
}

export function PopValue({ valueKey, children, className }: PopValueProps) {
  return (
    <motion.span
      key={valueKey}
      initial={{ opacity: 0.55, y: 3, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
      className={`inline-block ${className ?? ''}`}
    >
      {children}
    </motion.span>
  );
}
