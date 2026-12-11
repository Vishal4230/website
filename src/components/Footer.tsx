import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { DollCategory } from '../data/products';

interface FooterProps {
  onSelectCategory: (category: DollCategory) => void;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onSelectCategory, onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="atelier"
      className="scroll-mt-20 border-t border-[#141413]/[0.08] bg-[#F2F1EC]/70 text-[#141413]"
    >
      <div className="mx-auto w-full max-w-[1800px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Brand & Atelier Provenance */}
          <div className="lg:col-span-4">
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#141413]">
              Velan Heritage
            </span>
            <p className="mt-3 sm:mt-4 max-w-sm text-sm leading-[1.7] text-[#575652]">
              An independent South Indian heirloom doll atelier working directly with
              hereditary carvers, clay sculptors, and Kanchipuram handloom weavers.
            </p>
            <div className="mt-5 sm:mt-6 text-xs leading-relaxed text-[#575652]">
              <p className="font-medium text-[#141413]">Kumbakonam Craft Studio</p>
              <p>18 Sarangapani East Street, Kumbakonam, Tamil Nadu 612001</p>
              <p className="mt-2 font-medium text-[#141413]">Chennai Viewing Gallery</p>
              <p>42 Luz Church Road, Mylapore, Chennai 600004</p>
            </div>
          </div>

          {/* Balanced 2-column link group on mobile, seamlessly joins 12-col grid on desktop */}
          <div className="grid grid-cols-2 gap-8 lg:contents">
            {/* Collection Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#141413] uppercase">
                Collection
              </h3>
              <ul className="mt-3.5 sm:mt-4 space-y-2.5 text-sm text-[#575652]">
                {(
                  ['Carved Wood', 'Painted Clay', 'Heirloom Cloth', 'Collector Sets'] as const
                ).map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className="transition-colors hover:text-[#8C1D2C] cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* House Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#141413] uppercase">
                The House
              </h3>
              <ul className="mt-3.5 sm:mt-4 space-y-2.5 text-sm text-[#575652]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('craftsmanship')}
                    className="transition-colors hover:text-[#8C1D2C] cursor-pointer"
                  >
                    Craftsmanship
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('collectors')}
                    className="transition-colors hover:text-[#8C1D2C] cursor-pointer"
                  >
                    Collector Stories
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('collection')}
                    className="transition-colors hover:text-[#8C1D2C] cursor-pointer"
                  >
                    Navaratri Golu Sets
                  </button>
                </li>
                <li>
                  <a
                    href="mailto:atelier@velanheritage.in"
                    className="break-all transition-colors hover:text-[#8C1D2C]"
                  >
                    atelier@velanheritage.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Small-Batch Edition Dispatch Signup */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#141413] uppercase">
              Atelier Dispatch
            </h3>
            <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-[#575652]">
              Receive private notice when seasonal Navaratri Golu editions and numbered
              Marapachi pairs leave the woodshop.
            </p>

            {subscribed ? (
              <div className="mt-4 sm:mt-5 flex items-center gap-2.5 rounded-lg border border-[#1F4B3B]/20 bg-white px-4 py-3 text-sm text-[#1F4B3B]">
                <Check className="h-4 w-4 shrink-0" />
                <span>You are on the Velan Heritage edition list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 sm:mt-5 flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-11 flex-1 min-w-0 rounded-lg border border-[#141413]/15 bg-white px-3.5 text-base sm:text-sm text-[#141413] placeholder:text-[#575652]/70 focus:border-[#8C1D2C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#141413] px-4 text-sm font-medium text-[#FBFBF9] whitespace-nowrap shrink-0 transition-colors hover:bg-[#8C1D2C] cursor-pointer"
                >
                  <span>Join</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Bottom Row */}
        <div className="mt-10 sm:mt-14 flex flex-col items-start justify-between gap-2.5 sm:gap-4 border-t border-[#141413]/[0.08] pt-6 sm:pt-8 text-xs text-[#575652] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Velan Heritage. All rights reserved.</p>
          <p>Insured Pan-India &amp; International Shipping · Cash on Delivery Available</p>
        </div>
      </div>
    </footer>
  );
}
