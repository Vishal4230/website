import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COLLECTOR_TESTIMONIALS,
  CRAFT_STEPS,
  DOLL_PRODUCTS,
  type DollProduct,
} from '../data/products';
import { BlurFade, SafeImage, SMOOTH_EASE } from './ui/MotionPrimitives';

interface CraftsmanshipSectionProps {
  onSelectProduct: (product: DollProduct) => void;
}

const GUILD_HALLMARKS = [
  'Thanjavur Thalaiyatti Guild',
  'Kanchipuram Korvai Silk Looms',
  'Reclaimed Chettinad Teak',
  'Natural Mineral Earth Pigments',
  'Tamarind-Seed Makku Finish',
  'Signed Provenance Certificates',
  'Organic Kapok Cotton Fill',
  'Small-Batch Heirloom Editions',
];

export function CraftsmanshipSection({ onSelectProduct }: CraftsmanshipSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = CRAFT_STEPS[activeStepIndex];

  // Pair each craft stage with a matching macro crop of our authentic studio photography
  const stageVisuals = [
    {
      src: DOLL_PRODUCTS[1].image,
      alt: 'Seasoned rosewood carving detail on Marapachi heirloom dolls',
      position: '50% 35%',
      caption: 'Seasoned rosewood carved by hand in Kumbakonam',
    },
    {
      src: DOLL_PRODUCTS[3].image,
      alt: 'Mineral pigment brushwork on Carved Veena Maestro',
      position: '50% 42%',
      caption: 'Hand-ground mineral indigo, ochre, and cinnabar pigments',
    },
    {
      src: DOLL_PRODUCTS[2].image,
      alt: 'Authentic miniature Kanchipuram silk drape on Meenakshi doll',
      position: '50% 68%',
      caption: 'Miniature pavadai tailored from genuine Kanchipuram silk looms',
    },
  ];

  const activeVisual = stageVisuals[activeStepIndex];

  return (
    <>
      {/* Subtle Compositor-Only Craft Provenance Marquee Strip */}
      <div
        aria-label="Velan Heritage craft hallmarks"
        className="overflow-hidden border-y border-[#141413]/[0.08] bg-[#F2F1EC]/65 py-4"
      >
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...GUILD_HALLMARKS, ...GUILD_HALLMARKS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-10 text-xs font-medium tracking-[0.08em] text-[#575652] whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#9A7432]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Craftsmanship & Process Editorial Section */}
      <section
        id="craftsmanship"
        className="scroll-mt-20 bg-[#FBFBF9] py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-start gap-9 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Process Selector */}
            <div className="lg:col-span-6">
              <BlurFade>
                <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#8C1D2C] uppercase">
                  Atelier Craftsmanship
                </p>
                <h2 className="mt-2 sm:mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.1] text-[#141413] text-balance">
                  Every figure passes through six pairs of hands before leaving our guild.
                </h2>
                <p className="mt-3.5 sm:mt-4 max-w-xl text-sm sm:text-[15px] leading-[1.7] text-[#575652]">
                  We work directly with hereditary sculptors, natural pigment makers, and
                  Kanchipuram weavers across Tamil Nadu—preserving slow techniques that no
                  factory mould can replicate.
                </p>
              </BlurFade>

              {/* Interactive 3-Stage Process Tabs */}
              <div className="mt-7 sm:mt-10 space-y-2 border-t border-[#141413]/[0.08] pt-5 sm:pt-6">
                {CRAFT_STEPS.map((stage, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={`group w-full rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D2C] ${
                        isActive
                          ? 'bg-[#F2F1EC] text-[#141413]'
                          : 'bg-transparent text-[#575652] hover:bg-[#F2F1EC]/55 hover:text-[#141413]'
                      }`}
                    >
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <span className="font-serif text-xl sm:text-2xl font-semibold text-[#141413]">
                          {stage.title}
                        </span>
                        <span className="shrink-0 text-xs font-medium text-[#8C1D2C] tabular-nums">
                          {stage.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#575652]">
                        {stage.subtitle} · {stage.origin}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Narrative & Notes */}
              <div className="mt-5 sm:mt-6 min-h-[150px] px-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.step}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                  >
                    <p className="text-sm sm:text-[15px] leading-[1.7] text-[#141413]/85">
                      {currentStep.description}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-[#575652]">
                      {currentStep.materialNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C1D2C]"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Synchronized Studio Macro Showcase */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-[#141413]/[0.08] bg-[#F2F1EC]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStepIndex}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                      className="h-full w-full"
                    >
                      <SafeImage
                        src={activeVisual.src}
                        alt={activeVisual.alt}
                        className="h-full w-full object-cover"
                        style={{ objectPosition: activeVisual.position }}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#141413]/[0.06] bg-white px-4 py-3.5 sm:px-6 sm:py-4 text-xs text-[#575652]">
                  <span className="leading-snug">{activeVisual.caption}</span>
                  <span className="shrink-0 font-medium text-[#141413] tabular-nums">
                    Stage {currentStep.step} / 03
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Adjacent Collector Proof & Testimonials (Claim-to-Proof Adjacency) */}
          <div
            id="collectors"
            className="scroll-mt-20 mt-14 border-t border-[#141413]/[0.08] pt-12 sm:mt-20 sm:pt-16"
          >
            <div className="flex flex-col justify-between gap-3 sm:gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#8C1D2C] uppercase">
                  Collector Notes
                </p>
                <h2 className="mt-1.5 sm:mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#141413] text-balance">
                  Treasured in homes across India and abroad.
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#575652] tabular-nums">
                4.94 / 5 average rating across 257 verified collector deliveries
              </p>
            </div>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 md:gap-8">
              {COLLECTOR_TESTIMONIALS.map((item) => {
                const referencedDoll = DOLL_PRODUCTS.find(
                  (p) => p.name === item.edition
                );
                return (
                  <article
                    key={item.name}
                    className="flex flex-col justify-between rounded-xl border border-[#141413]/[0.08] bg-white p-5 sm:p-6"
                  >
                    <p className="text-sm leading-[1.72] text-[#141413]/85">
                      “{item.quote}”
                    </p>

                    <div className="mt-5 sm:mt-6 border-t border-[#141413]/[0.06] pt-4">
                      <p className="text-sm font-semibold text-[#141413]">{item.name}</p>
                      <p className="mt-0.5 text-xs text-[#575652]">{item.role}</p>
                      {referencedDoll && (
                        <button
                          type="button"
                          onClick={() => onSelectProduct(referencedDoll)}
                          className="mt-3 inline-flex items-center text-xs font-medium text-[#8C1D2C] hover:underline cursor-pointer"
                        >
                          Collected: {item.edition} →
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
