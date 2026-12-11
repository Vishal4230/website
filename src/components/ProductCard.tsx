import React from 'react';
import { Heart, Plus, Check } from 'lucide-react';
import { type DollProduct, formatINR } from '../data/products';
import { SafeImage, SpotlightCard } from './ui/MotionPrimitives';

interface ProductCardProps {
  product: DollProduct;
  isWishlisted: boolean;
  justAdded: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: DollProduct) => void;
  onSelect: (product: DollProduct) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  justAdded,
  onToggleWishlist,
  onQuickAdd,
  onSelect,
}: ProductCardProps) {
  return (
    <SpotlightCard className="h-full">
      {/* Uniform 4:3 Studio Product Photography Container (70% visual dominance) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F1EC]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`View details for ${product.name}`}
          className="block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8C1D2C]"
        >
          <SafeImage
            src={product.image}
            alt={`${product.name} — ${product.subtitle}`}
            title={product.name}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {/* Quiet Wishlist Affordance */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from saved pieces`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute top-3.5 right-3.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FBFBF9]/90 text-[#141413] backdrop-blur-sm transition-colors duration-200 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D2C]"
        >
          <Heart
            className={`h-4 w-4 transition-colors duration-200 ${
              isWishlisted ? 'fill-[#8C1D2C] text-[#8C1D2C]' : 'text-[#141413]/75'
            }`}
          />
        </button>

        {/* Subtle Desktop Hover Quick-Add Action Bar */}
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 z-20 hidden translate-y-2 opacity-0 transition-all duration-200 ease-out md:flex group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product);
            }}
            className={`pointer-events-auto inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-xs font-medium tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D2C] ${
              justAdded
                ? 'bg-[#1F4B3B] text-white'
                : 'bg-[#141413]/92 text-[#FBFBF9] backdrop-blur-sm hover:bg-[#8C1D2C]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Quick Add — {formatINR(product.price)}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Uniform Editorial Metadata Area (Zero Pill Badges, Identical Field Order) */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Clean unboxed metadata with typographic separator */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#575652]">
            <span className="truncate">
              {product.category} · {product.origin.split(',')[0]}
            </span>
            <span
              className={`shrink-0 font-medium ${
                product.availability === 'Limited Run'
                  ? 'text-[#8C1D2C]'
                  : 'text-[#575652]'
              }`}
            >
              {product.availability}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="mt-2 block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D2C]"
          >
            <h3 className="font-serif text-[20px] sm:text-[21px] font-semibold leading-snug text-[#141413] transition-colors duration-200 group-hover:text-[#8C1D2C]">
              {product.name}
            </h3>
          </button>

          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#575652]">
            {product.subtitle}
          </p>
        </div>

        {/* Baseline-Aligned Price & Actions Row */}
        <div className="mt-4 sm:mt-5 flex items-center justify-between gap-3 border-t border-[#141413]/[0.06] pt-3.5 sm:pt-4">
          <span className="text-[15px] font-semibold text-[#141413] tabular-nums">
            {formatINR(product.price)}
          </span>

          {/* Desktop Inspect link */}
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="hidden md:inline-block text-xs font-medium text-[#575652] transition-colors duration-200 hover:text-[#8C1D2C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inspect Craft →
          </button>

          {/* Mobile Touch Quick-Add + View */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="inline-flex h-9 items-center rounded-lg border border-[#141413]/12 px-3 text-xs font-medium text-[#141413] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Details
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              className={`inline-flex h-9 items-center gap-1 rounded-lg px-3.5 text-xs font-medium text-[#FBFBF9] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                justAdded ? 'bg-[#1F4B3B]' : 'bg-[#8C1D2C]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
