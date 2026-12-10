import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { Navbar } from './components/Navbar';
import { ParallaxSlide } from './components/ParallaxSlide';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechConstellation } from './components/TechConstellation';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';

const SLIDES = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export function App() {
  const [isSlideMode, setIsSlideMode] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Subtle background dot-grid parallax linked to the vertical snap scroll container
  const { scrollYProgress } = useScroll({
    container: isSlideMode ? scrollContainerRef : undefined,
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsSlideMode(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIdx));
      setActiveSlide(clamped);

      if (isSlideMode) {
        const slideEl = document.getElementById(`slide-${SLIDES[clamped].id}`);
        slideEl?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      } else {
        const el = document.getElementById(SLIDES[clamped].id);
        el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [isSlideMode, reducedMotion]
  );

  // Sync activeSlide indicator with scroll-snap position on PC & Tablet
  useEffect(() => {
    if (!isSlideMode) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const observers: IntersectionObserver[] = [];
    SLIDES.forEach((s, idx) => {
      const el = document.getElementById(`slide-${s.id}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSlide(idx);
        },
        { root: container, threshold: 0.55 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [isSlideMode]);

  // Keyboard navigation for PC & Tablet
  useEffect(() => {
    if (!isSlideMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[data-modal-open="true"]')) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToSlide(activeSlide + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(activeSlide - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSlideMode, activeSlide, goToSlide]);

  // Mobile scroll spy
  useEffect(() => {
    if (isSlideMode) return;
    const observers: IntersectionObserver[] = [];
    SLIDES.forEach((s, idx) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSlide(idx);
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [isSlideMode]);

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 light-canvas-bg"
      />
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none fixed inset-0 z-0 dot-grid-light will-change-transform"
      />

      <Navbar onNavigate={goToSlide} activeSlide={activeSlide} />

      {isSlideMode ? (
        /* PC & Tablet: Vertical Full-Page Scroll Snap + Parallax Scroll Transition */
        <>
          <main
            ref={scrollContainerRef}
            className="no-scrollbar relative z-10 h-[100dvh] w-full overflow-y-auto snap-y snap-mandatory scroll-smooth"
          >
            <ParallaxSlide id="hero" scrollContainerRef={scrollContainerRef}>
              <HeroSection
                onExploreWork={() => goToSlide(3)}
                onContact={() => goToSlide(5)}
              />
            </ParallaxSlide>

            <ParallaxSlide id="about" scrollContainerRef={scrollContainerRef}>
              <AboutSection />
            </ParallaxSlide>

            <ParallaxSlide id="skills" scrollContainerRef={scrollContainerRef}>
              <TechConstellation />
            </ParallaxSlide>

            <ParallaxSlide id="projects" scrollContainerRef={scrollContainerRef}>
              <ProjectsSection />
            </ParallaxSlide>

            <ParallaxSlide
              id="experience"
              scrollContainerRef={scrollContainerRef}
            >
              <ExperienceSection />
            </ParallaxSlide>

            <ParallaxSlide id="contact" scrollContainerRef={scrollContainerRef}>
              <ContactSection onBackToTop={() => goToSlide(0)} />
            </ParallaxSlide>
          </main>

          {/* Sticky Bottom Slide Controller Dock */}
          <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1.5 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)] backdrop-blur-xl">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              disabled={activeSlide === 0}
              onClick={() => goToSlide(activeSlide - 1)}
              aria-label="Previous slide"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-[#4272FF] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronUp className="h-4 w-4" />
            </motion.button>

            <div className="flex items-center gap-1.5 px-1.5">
              {SLIDES.map((s, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Slide ${idx + 1}: ${s.label}`}
                    className={`h-2 rounded-full transition-all ${
                      active
                        ? 'w-7 bg-[#4272FF]'
                        : 'w-2 bg-slate-300 hover:bg-[#FF7E42]'
                    }`}
                  />
                );
              })}
            </div>

            <span className="hidden font-mono text-[11px] font-semibold text-slate-600 sm:inline px-1">
              0{activeSlide + 1} / 0{SLIDES.length} · {SLIDES[activeSlide].label}
            </span>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              disabled={activeSlide === SLIDES.length - 1}
              onClick={() => goToSlide(activeSlide + 1)}
              aria-label="Next slide"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-[#4272FF] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronDown className="h-4 w-4" />
            </motion.button>
          </div>
        </>
      ) : (
        /* Mobile: Smooth Scrollable Vertical Layout with Sticky Bottom Quick-Nav */
        <>
          <main className="relative z-10 pt-16 pb-28 space-y-4">
            <HeroSection
              onExploreWork={() => goToSlide(3)}
              onContact={() => goToSlide(5)}
            />
            <AboutSection />
            <TechConstellation />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection onBackToTop={() => goToSlide(0)} />
          </main>

          <nav
            aria-label="Mobile Quick Navigation"
            className="fixed bottom-3 left-3 right-3 z-40 flex items-center justify-between rounded-full border border-slate-200/90 bg-white/92 p-1.5 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] backdrop-blur-xl md:hidden"
          >
            {SLIDES.map((s, idx) => {
              const active = activeSlide === idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`relative flex-1 rounded-full py-1.5 text-[10px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-slate-600'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#4272FF]"
                    />
                  )}
                  <span className="relative z-10">
                    {s.label === 'Experience' ? 'Exp' : s.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </>
      )}
    </div>
  );
}

export default App;
