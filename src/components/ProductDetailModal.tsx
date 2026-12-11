import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Gift,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { type DollProduct, formatINR } from '../data/products';
import { MagneticButton, SafeImage, SMOOTH_EASE } from './ui/MotionPrimitives';

interface ProductDetailModalProps {
  product: DollProduct | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (
    product: DollProduct,
    variantId: string,
    quantity: number,
    giftWrap: boolean
  ) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [focusIndex, setFocusIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'care' | null>('specs');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setFocusIndex(0);
      setQuantity(1);
      setGiftWrap(false);
      setOpenAccordion('specs');
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.price + (activeVariant?.priceDelta ?? 0);
  const totalLinePrice = (unitPrice + (giftWrap ? 350 : 0)) * quantity;
  const activeFocus = product.galleryFocus[focusIndex] ?? product.galleryFocus[0];

  const handleAdd = () => {
    if (!activeVariant) return;
    onAddToCart(product, activeVariant.id, quantity, giftWrap);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdp-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 lg:p-10"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#141413]/55 backdrop-blur-xs"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.99 }}
          transition={{ duration: 0.3, ease: SMOOTH_EASE }}
          className="relative z-10 flex h-full max-h-[100dvh] w-full max-w-[1120px] flex-col overflow-hidden bg-[#FBFBF9] sm:h-auto sm:max-h-[90vh] sm:rounded-2xl sm:border sm:border-[#141413]/10 shadow-2xl"
        >
          {/* Top Modal Close Bar */}
          <div className="flex items-center justify-between border-b border-[#141413]/[0.08] px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-2 text-xs text-[#575652]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.origin}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline">{product.editionNote}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#575652] transition-colors hover:bg-[#F2F1EC] hover:text-[#141413] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D2C]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Split Content */}
          <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
            {/* Left Gallery Column */}
            <div className="flex flex-col justify-between bg-[#F2F1EC] p-4 sm:p-7 lg:col-span-6 lg:sticky lg:top-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE7DF]">
                <SafeImage
                  src={product.image}
                  alt={`${product.name} — ${activeFocus.label}`}
                  title={product.name}
                  className="transition-transform duration-700 ease-out"
                  style={{
                    transform: `scale(${activeFocus.scale})`,
                    objectPosition: activeFocus.objectPosition,
                    transformOrigin: activeFocus.objectPosition,
                  }}
                />
              </div>

              {/* Interactive Macro Inspection Framing Tabs */}
              <div className="mt-3.5 sm:mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="no-scrollbar flex w-full sm:w-auto items-center gap-1 overflow-x-auto rounded-lg bg-[#FBFBF9] p-1 border border-[#141413]/[0.06]">
                  {product.galleryFocus.map((view, idx) => {
                    const isSelected = idx === focusIndex;
                    return (
                      <button
                        key={view.label}
                        type="button"
                        onClick={() => setFocusIndex(idx)}
                        className={`flex-1 sm:flex-none rounded-md px-3 py-2 sm:py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#141413] text-[#FBFBF9]'
                            : 'text-[#575652] hover:text-[#141413]'
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-[#575652] tabular-nums">
                  Height {product.heightCm} cm · {product.weightGrams} g
                </span>
              </div>

              {/* Artisan Attribution Footer inside Gallery */}
              <div className="mt-4 sm:mt-6 border-t border-[#141413]/[0.08] pt-3.5 sm:pt-4 text-xs text-[#575652]">
                <span className="font-medium text-[#141413]">Master Craftsperson:</span>{' '}
                {product.artisanName} · Handcrafted over {product.craftDays} days
              </div>
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="flex flex-col p-4 pb-6 sm:p-8 lg:col-span-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2
                    id="pdp-title"
                    className="font-serif text-[28px] sm:text-[34px] font-semibold leading-tight text-[#141413]"
                  >
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#575652]">{product.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Remove from saved' : 'Save doll'}
                  aria-pressed={isWishlisted}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#141413]/12 text-[#141413] transition-colors hover:bg-[#F2F1EC] cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isWishlisted ? 'fill-[#8C1D2C] text-[#8C1D2C]' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Price + Rating + Availability Row (Clean Unboxed Metadata) */}
              <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#141413]/[0.08] pb-4 sm:pb-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold text-[#141413] tabular-nums">
                    {formatINR(unitPrice)}
                  </span>
                  <span className="text-xs text-[#575652]">Inclusive of all taxes</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#575652]">
                  <span className="inline-flex items-center gap-1 font-medium text-[#141413] tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-[#9A7432] text-[#9A7432]" />
                    {product.rating.toFixed(1)}
                  </span>
                  <span>({product.reviewCount} reviews)</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      product.availability === 'Limited Run'
                        ? 'font-medium text-[#8C1D2C]'
                        : 'text-[#1F4B3B] font-medium'
                    }
                  >
                    {product.availability}
                  </span>
                </div>
              </div>

              <p className="mt-4 sm:mt-5 text-sm leading-[1.7] text-[#575652]">
                {product.description}
              </p>

              {/* Variant Selector */}
              <div className="mt-5 sm:mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#141413]">
                    Finish &amp; Drape Edition
                  </span>
                  <span className="text-[#575652]">{activeVariant?.name}</span>
                </div>

                <div className="mt-2.5 space-y-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#8C1D2C] bg-[#8C1D2C]/[0.04]'
                            : 'border-[#141413]/10 bg-white hover:border-[#141413]/25'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                            style={{ backgroundColor: variant.swatchHex }}
                          />
                          <div className="min-w-0">
                            <span className="block text-sm font-medium text-[#141413]">
                              {variant.name}
                            </span>
                            <span className="block truncate text-xs text-[#575652]">
                              {variant.finishDetail}
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-medium text-[#575652] tabular-nums">
                          {variant.priceDelta === 0
                            ? 'Included'
                            : variant.priceDelta > 0
                              ? `+${formatINR(variant.priceDelta)}`
                              : formatINR(variant.priceDelta)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Keepsake Gift Wrap */}
              <label className="mt-4 sm:mt-5 flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#141413]/10 bg-white px-3.5 sm:px-4 py-3 transition-colors hover:border-[#141413]/25">
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="h-4 w-4 shrink-0 rounded accent-[#8C1D2C]"
                  />
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-[#141413]">
                      <Gift className="h-3.5 w-3.5 shrink-0 text-[#8C1D2C]" />
                      <span className="truncate">Khadi Cloth &amp; Cedar Box</span>
                    </span>
                    <span className="block text-xs text-[#575652]">
                      Handwritten brass-wax sealed gift card
                    </span>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-[#141413] tabular-nums">
                  +{formatINR(350)}
                </span>
              </label>

              {/* Contiguous Quantity + Primary Add to Bag Bar (Sticky on Mobile) */}
              <div className="sticky bottom-0 z-20 -mx-4 mt-6 flex items-center gap-2.5 border-t border-[#141413]/[0.08] bg-[#FBFBF9]/95 px-4 py-3.5 backdrop-blur-md sm:static sm:mx-0 sm:gap-3 sm:border-t-0 sm:bg-transparent sm:p-0">
                <div className="inline-flex h-12 shrink-0 items-center rounded-lg border border-[#141413]/15 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-full w-10 items-center justify-center text-[#141413] hover:bg-[#F2F1EC] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 sm:w-10 text-center text-sm font-semibold text-[#141413] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="inline-flex h-full w-10 items-center justify-center text-[#141413] hover:bg-[#F2F1EC] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <MagneticButton
                  variant="primary"
                  onClick={handleAdd}
                  className="h-12 flex-1 min-w-0 px-4 sm:px-6"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <span>Add to Bag</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatINR(totalLinePrice)}</span>
                    </>
                  )}
                </MagneticButton>
              </div>

              {/* Quiet Fulfillment Commitments */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 border-y border-[#141413]/[0.08] py-4 text-xs text-[#575652] sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 shrink-0 text-[#8C1D2C]" />
                  <span>Free insured shipping on orders above ₹5,000</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#8C1D2C]" />
                  <span>Cash on Delivery &amp; signed authenticity card</span>
                </div>
              </div>

              {/* Specifications & Care Accordions */}
              <div className="mt-4 divide-y divide-[#141413]/[0.08]">
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'specs' ? null : 'specs')
                    }
                    className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-[#141413] cursor-pointer"
                  >
                    <span>Materials &amp; Dimensions</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#575652] transition-transform duration-200 ${
                        openAccordion === 'specs' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'specs' && (
                    <div className="pb-4 text-xs leading-relaxed text-[#575652] space-y-1.5">
                      <p>
                        <strong className="font-medium text-[#141413]">Materials:</strong>{' '}
                        {product.materialSummary}
                      </p>
                      <p className="tabular-nums">
                        <strong className="font-medium text-[#141413]">Dimensions:</strong>{' '}
                        {product.heightCm} cm height · Approx. {product.weightGrams} g weight
                      </p>
                      <p>
                        <strong className="font-medium text-[#141413]">Origin:</strong>{' '}
                        {product.origin}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'care' ? null : 'care')
                    }
                    className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold text-[#141413] cursor-pointer"
                  >
                    <span>Heirloom Care &amp; Preservation</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#575652] transition-transform duration-200 ${
                        openAccordion === 'care' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'care' && (
                    <p className="pb-4 text-xs leading-relaxed text-[#575652]">
                      {product.careInstructions}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
