import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ParallaxSlideProps {
  id: string;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
  children: React.ReactNode;
}

export const ParallaxSlide: React.FC<ParallaxSlideProps> = ({
  id,
  scrollContainerRef,
  children,
}) => {
  const slideRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: slideRef,
    offset: ['start end', 'end start'],
  });

  // Smooth depth parallax (y + subtle scale) while keeping text 100% crisp & opaque
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -32]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.98]);

  return (
    <div
      ref={slideRef}
      id={`slide-${id}`}
      className="md:h-[100dvh] md:w-full md:snap-start md:snap-always md:flex md:items-center md:pt-14 md:pb-12 overflow-hidden"
    >
      <motion.div
        style={reducedMotion ? undefined : { y, scale }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
