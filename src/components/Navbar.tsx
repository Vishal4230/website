import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { SMOOTH_EASE } from './ui/MotionPrimitives';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'collection', label: 'Collection' },
  { id: 'craftsmanship', label: 'Craftsmanship' },
  { id: 'collectors', label: 'Collectors' },
  { id: 'atelier', label: 'Atelier' },
];

export function Navbar({ cartCount, onOpenCart, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('collection');
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      // Live scroll-spy for active section underline
      const offset = 180;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    onNavigate(sectionId);
  };

  const highlightedId = hoveredLink ?? activeSection;

  return (
    <header className="sticky top-0 z-40 w-full pt-2 sm:pt-2.5 transition-all duration-300">
      <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div
          className={`relative w-full overflow-hidden rounded-2xl border transition-all duration-300 ${
            scrolled
              ? 'border-[#141413]/[0.11] bg-[#FBFBF9]/88 backdrop-blur-xl shadow-[0_10px_34px_-12px_rgba(20,20,19,0.12)]'
              : 'border-[#141413]/[0.07] bg-[#FBFBF9]/95 backdrop-blur-md shadow-[0_2px_12px_-4px_rgba(20,20,19,0.05)]'
          }`}
        >
        {/* Subtle top warm brass hairline shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9A7432]/35 to-transparent"
        />

        <div className="flex h-14 sm:h-[60px] items-center justify-between gap-3 md:gap-8 px-3.5 sm:px-7">
          {/* Zone 1: Single-line brand wordmark with bespoke Velan crest */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D2C]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-[20px] w-[20px] sm:h-6 sm:w-6 shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
            >
              <rect
                x="12"
                y="2.2"
                width="13.8"
                height="13.8"
                rx="2"
                transform="rotate(45 12 2.2)"
                stroke="#9A7432"
                strokeWidth="1.25"
              />
              <path
                d="M12 6.2L15.8 12L12 17.8L8.2 12L12 6.2Z"
                fill="#8C1D2C"
              />
              <circle cx="12" cy="12" r="1.45" fill="#FBFBF9" />
            </svg>
            <span className="font-serif text-[20px] sm:text-[23px] font-semibold tracking-[0.015em] text-[#141413] transition-colors duration-200 group-hover:text-[#8C1D2C]">
              Velan Heritage
            </span>
          </a>

          {/* Zone 2: 4 clean typography nav links with 21st.dev spring-gliding underline */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredLink(null)}
            className="hidden md:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isHighlighted = highlightedId === link.id;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onMouseEnter={() => setHoveredLink(link.id)}
                  onFocus={() => setHoveredLink(link.id)}
                  onBlur={() => setHoveredLink(null)}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-2 text-[13.5px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D2C] ${
                    isHighlighted || isActive
                      ? 'text-[#141413]'
                      : 'text-[#575652] hover:text-[#141413]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isHighlighted && (
                    <motion.span
                      layoutId="velan-nav-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#8C1D2C] to-[#9A7432]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 sleek primary action (Shopping Bag) + compact mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              onClick={onOpenCart}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="group relative inline-flex h-10 items-center gap-2 sm:gap-2.5 overflow-hidden rounded-full bg-[#8C1D2C] px-4 sm:px-5 text-[13px] font-medium tracking-[0.02em] text-[#FBFBF9] whitespace-nowrap shrink-0 shadow-[0_2px_10px_-2px_rgba(140,29,44,0.4)] transition-colors duration-200 hover:bg-[#6E1420] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D2C]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <ShoppingBag
                className="relative z-10 h-4 w-4 text-[#F2E4C9]"
                aria-hidden="true"
              />
              <span className="relative z-10">Bag</span>
              <AnimatePresence mode="popLayout" initial={false}>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                    className="relative z-10 flex items-center gap-2 tabular-nums text-[#F2E4C9]"
                  >
                    <span aria-hidden="true" className="h-3 w-px bg-white/30" />
                    <span>{cartCount}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#141413]/12 bg-white text-[#141413] transition-colors hover:bg-[#F2F1EC] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Real-time Scroll Progress Hairline (compositor-only scaleX) */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="h-[1.5px] w-full origin-left bg-gradient-to-r from-[#8C1D2C] via-[#9A7432] to-[#8C1D2C]/80"
          />
        )}

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              aria-label="Mobile navigation"
              className="md:hidden border-t border-[#141413]/[0.08] bg-[#FBFBF9] px-4 py-3"
            >
              <div className="flex flex-col gap-0.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleLinkClick(link.id)}
                      className={`flex h-11 items-center justify-between rounded-xl px-3.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F2F1EC] text-[#8C1D2C]'
                          : 'text-[#141413] hover:bg-[#F2F1EC]/70'
                      }`}
                    >
                      <span>{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
