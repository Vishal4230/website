import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DOLL_PRODUCTS, HERO_IMAGE, formatINR, type DollProduct } from '../data/products';
import { BlurFade, MagneticButton, SafeImage, SMOOTH_EASE } from './ui/MotionPrimitives';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onExploreCraft: () => void;
  onSelectProduct: (product: DollProduct) => void;
}

const FEATURED_SPOTLIGHTS = [
  {
    label: 'The Atelier Trio',
    region: 'Thanjavur & Kumbakonam',
    image: HERO_IMAGE,
    productId: 'velan-curated-golu-ensemble',
  },
  {
    label: 'Natya Dancer',
    region: 'Thanjavur Clay Guild',
    image: DOLL_PRODUCTS[0].image,
    productId: DOLL_PRODUCTS[0].id,
  },
  {
    label: 'Marapachi Pair',
    region: 'Seasoned Rosewood',
    image: DOLL_PRODUCTS[1].image,
    productId: DOLL_PRODUCTS[1].id,
  },
];

const HALLMARKS = [
  { metric: '42', label: 'Master Artisan Families' },
  { metric: '14 Days', label: 'Average Hand-Carving Time' },
  { metric: '100%', label: 'Natural Timber, Clay & Silk' },
  { metric: 'Signed', label: 'Numbered Provenance Card' },
];

export function HeroSection({
  onExploreCollection,
  onExploreCraft,
  onSelectProduct,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const currentSpotlight = FEATURED_SPOTLIGHTS[activeIndex];
  const linkedProduct =
    DOLL_PRODUCTS.find((p) => p.id === currentSpotlight.productId) ?? DOLL_PRODUCTS[0];

  return (
    <section id="top" className="relative overflow-hidden bg-[#FBFBF9]">
      <div className="mx-auto w-full max-w-[1800px] px-4 pt-5 pb-2 sm:px-6 sm:pt-7 lg:px-10 lg:pt-8 xl:px-14">
        {/* Balanced 2-column split with items-stretch so text & studio photography match heights cleanly */}
        <div className="grid grid-cols-1 items-stretch gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
            <div>
              <BlurFade immediate delay={0.02} yOffset={10}>
                <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#8C1D2C] uppercase">
                  Kumbakonam &amp; Thanjavur Atelier
                </p>
              </BlurFade>

              <BlurFade immediate delay={0.08} yOffset={14}>
                <h1 className="mt-3 sm:mt-4 max-w-2xl font-serif text-[clamp(2.25rem,4.3vw,4.65rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#141413] text-balance">
                  Heirloom dolls, sculpted by hand.
                </h1>
              </BlurFade>

              <BlurFade immediate delay={0.14} yOffset={14}>
                <p className="mt-4 sm:mt-6 max-w-lg text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#575652]">
                  Velan Heritage preserves South India’s living doll-making guilds. Each
                  figure is hand-carved from seasoned rosewood or alluvial clay, painted
                  with stone-ground mineral pigments, and draped in genuine Kanchipuram
                  silk.
                </p>
              </BlurFade>

              <BlurFade immediate delay={0.2} yOffset={12}>
                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <MagneticButton
                    variant="primary"
                    onClick={onExploreCollection}
                    className="h-11 sm:h-12 px-5 sm:px-6"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={onExploreCraft}
                    className="inline-flex h-11 items-center gap-1.5 px-2.5 text-sm font-medium text-[#141413] underline decoration-[#141413]/25 underline-offset-4 transition-colors duration-200 hover:decoration-[#8C1D2C] hover:text-[#8C1D2C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D2C]"
                  >
                    <span>Read Our Craft</span>
                  </button>
                </div>
              </BlurFade>
            </div>

            {/* Quiet Edition Switcher anchored to bottom of left column */}
            <BlurFade
              immediate
              delay={0.26}
              yOffset={10}
              className="mt-7 sm:mt-10 lg:mt-12 pt-5 sm:pt-7 border-t border-[#141413]/[0.08]"
            >
              <div className="flex items-center justify-between text-xs text-[#575652]">
                <span>Preview Editions</span>
                <span className="tabular-nums">
                  0{activeIndex + 1} / 0{FEATURED_SPOTLIGHTS.length}
                </span>
              </div>

              <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
                {FEATURED_SPOTLIGHTS.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.productId}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group relative min-w-[144px] sm:min-w-0 shrink-0 rounded-lg px-3 py-2.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8C1D2C] ${
                        isSelected
                          ? 'bg-[#F2F1EC] text-[#141413]'
                          : 'bg-transparent text-[#575652] hover:bg-[#F2F1EC]/60 hover:text-[#141413]'
                      }`}
                    >
                      <span className="block truncate text-xs font-semibold">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-[#575652]">
                        {item.region}
                      </span>
                      {isSelected && (
                        <motion.span
                          layoutId="hero-edition-underline"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-x-3 bottom-0 h-[2px] bg-[#8C1D2C]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </BlurFade>
          </div>

          {/* Right Full-Height Studio Photography Showcase */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[560px] xl:min-h-[620px] w-full overflow-hidden rounded-2xl border border-[#141413]/[0.08] bg-[#F2F1EC]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSpotlight.productId}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.03 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.99 }
                  }
                  transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                  className="h-full w-full"
                >
                  <SafeImage
                    src={currentSpotlight.image}
                    alt={`${linkedProduct.name} handcrafted by ${linkedProduct.artisanName}`}
                    title={linkedProduct.name}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Measured bottom contrast scrim for crisp interactive caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-40 bg-gradient-to-t from-[#141413]/82 via-[#141413]/38 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-end sm:gap-4 sm:p-6 lg:p-7">
                <div className="min-w-0">
                  <p className="truncate text-[11px] sm:text-xs text-[#F2F1EC]/85">
                    {linkedProduct.category} · {linkedProduct.origin}
                  </p>
                  <h2 className="mt-0.5 sm:mt-1 font-serif text-xl sm:text-[26px] lg:text-[28px] font-semibold leading-tight text-white">
                    {linkedProduct.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(linkedProduct)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#FBFBF9] px-3.5 sm:px-4 text-xs sm:text-sm font-medium text-[#141413] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="tabular-nums">{formatINR(linkedProduct.price)}</span>
                  <span aria-hidden="true" className="text-[#141413]/30">
                    /
                  </span>
                  <span>View Piece</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8C1D2C]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Atelier Provenance Strip below Hero Split */}
        <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-x-5 gap-y-5 border-y border-[#141413]/[0.08] py-5 sm:py-7 lg:grid-cols-4 lg:gap-8">
          {HALLMARKS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-sans text-xl sm:text-2xl lg:text-[26px] font-semibold tracking-tight text-[#141413] tabular-nums">
                {item.metric}
              </span>
              <span className="mt-0.5 sm:mt-1 text-xs sm:text-sm leading-snug text-[#575652]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
