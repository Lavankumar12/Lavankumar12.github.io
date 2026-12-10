import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'secondary' | 'amber';
  className?: string;
  type?: 'button' | 'submit';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'primary',
  className = '',
  type = 'button',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 18, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 18, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.34;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.34;
    rawX.set(dx);
    rawY.set(dy);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const styles =
    variant === 'primary'
      ? 'bg-[#4272FF] text-white border border-[#4272FF] shadow-[0_10px_28px_-6px_rgba(66,114,255,0.45)] hover:bg-[#2F5EF5]'
      : variant === 'amber'
        ? 'bg-[#FFB343] text-slate-950 border border-[#FFB343] shadow-[0_10px_26px_-6px_rgba(255,179,67,0.45)] hover:bg-[#FFA624]'
        : 'bg-white text-slate-900 border border-slate-300 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.16)] hover:border-[#FF7E42] hover:text-[#EA580C]';

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      whileHover={reducedMotion ? undefined : { scale: 1.04 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 450, damping: 22 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold cursor-pointer select-none ${styles} ${className}`}
    >
      {/* Tactile Gloss Sweep on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.div>
  );

  const isFullWidth = className.includes('w-full');

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={isFullWidth ? 'block w-full' : 'inline-block'}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={isFullWidth ? 'block w-full' : 'inline-block'}
    >
      {inner}
    </button>
  );
};
