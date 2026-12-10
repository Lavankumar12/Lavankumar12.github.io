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

  // Smooth depth parallax as the slide enters, settles at center (0.5), and exits
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [48, 0, -48]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.955, 1, 0.955]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0.2, 0.92, 1, 0.92, 0.2]
  );

  return (
    <div
      ref={slideRef}
      id={`slide-${id}`}
      className="md:h-[100dvh] md:w-full md:snap-start md:snap-always md:flex md:items-center md:pt-14 md:pb-12 overflow-hidden"
    >
      <motion.div
        style={reducedMotion ? undefined : { y, scale, opacity }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
