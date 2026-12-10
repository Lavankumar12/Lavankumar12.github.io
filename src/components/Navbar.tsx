import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onNavigate: (slideIndex: number) => void;
  activeSlide: number;
}

const SLIDE_NAV = [
  { index: 0, label: 'Home' },
  { index: 1, label: 'About' },
  { index: 2, label: 'Skills' },
  { index: 3, label: 'Projects' },
  { index: 4, label: 'Experience' },
  { index: 5, label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSlide }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (idx: number) => {
    setMobileOpen(false);
    onNavigate(idx);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-900/[0.07] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-16 lg:px-8">
          {/* Brand */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleLinkClick(0)}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#4272FF] to-[#0891B2] font-display text-xs font-bold text-white shadow-sm">
              LK
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-slate-900">
              Lavan Kumar
            </span>
          </motion.button>

          {/* Sticky Pill Slide Switcher on Desktop & Tablet */}
          <nav
            aria-label="Slide Navigation"
            className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 p-1 md:flex"
          >
            {SLIDE_NAV.map((item) => {
              const active = activeSlide === item.index;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.index)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none ${
                    active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#4272FF] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Sticky CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <MagneticButton
                variant="amber"
                onClick={() => handleLinkClick(5)}
                className="!px-4 !py-1.5 !text-xs"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-sm md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-14 z-40 border-b border-slate-200 bg-white/95 px-5 py-5 backdrop-blur-xl shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {SLIDE_NAV.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.index)}
                  className={`rounded-xl px-4 py-2.5 text-left font-display text-base font-semibold transition-colors ${
                    activeSlide === item.index
                      ? 'bg-[#4272FF]/10 text-[#4272FF]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  0{item.index + 1} · {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
