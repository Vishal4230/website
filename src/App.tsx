import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import {
  DOLL_PRODUCTS,
  type CartItem,
  type DollCategory,
  type DollProduct,
  type OrderRecord,
} from './data/products';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { Footer } from './components/Footer';
import {
  AnimatedFilterTabs,
  BlurFade,
  SMOOTH_EASE,
} from './components/ui/MotionPrimitives';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const STORAGE_CART_KEY = 'velan_heritage_cart_v1';
const STORAGE_WISHLIST_KEY = 'velan_heritage_wishlist_v1';
const STORAGE_LAST_ORDER_KEY = 'velan_heritage_last_order_v1';

const CATEGORIES: DollCategory[] = [
  'All',
  'Carved Wood',
  'Painted Clay',
  'Heirloom Cloth',
  'Collector Sets',
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<DollCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<DollProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_CART_KEY, [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_WISHLIST_KEY, [])
  );
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() =>
    readStorage<OrderRecord | null>(STORAGE_LAST_ORDER_KEY, null)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const categoryOptions = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        value: category,
        label: category === 'All' ? 'All Editions' : category,
        count:
          category === 'All'
            ? DOLL_PRODUCTS.length
            : DOLL_PRODUCTS.filter((p) => p.category === category).length,
      })),
    []
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = DOLL_PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (showSavedOnly && !wishlist.includes(product.id)) {
        return false;
      }
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.origin.toLowerCase().includes(query) ||
        product.materialSummary.toLowerCase().includes(query) ||
        product.artisanName.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy, showSavedOnly, wishlist]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: DollProduct,
    variantId: string,
    quantity: number,
    giftWrap: boolean
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.variantId === variantId &&
          item.giftWrap === giftWrap
      );

      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId: product.id, variantId, quantity, giftWrap }];
    });

    setToastMessage(`Added ${product.name} to your bag`);
  };

  const handleQuickAdd = (product: DollProduct) => {
    const defaultVariant = product.variants[0]?.id ?? '';
    handleAddToCart(product, defaultVariant, 1, false);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1400);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    giftWrap: boolean,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.productId === productId &&
            item.variantId === variantId &&
            item.giftWrap === giftWrap
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (
    productId: string,
    variantId: string,
    giftWrap: boolean
  ) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.variantId === variantId &&
            item.giftWrap === giftWrap
          )
      )
    );
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setLastOrder(order);
    setCart([]);
    try {
      window.localStorage.setItem(STORAGE_LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  };

  const handleFooterCategory = (category: DollCategory) => {
    setSelectedCategory(category);
    setShowSavedOnly(false);
    scrollToSection('collection');
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setShowSavedOnly(false);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#141413]">
      <Navbar
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        {/* 1. Storefront Hero */}
        <HeroSection
          onExploreCollection={() => scrollToSection('collection')}
          onExploreCraft={() => scrollToSection('craftsmanship')}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        {/* 2. Featured Collection & Interactive Catalog */}
        <section
          id="collection"
          className="scroll-mt-20 bg-[#FBFBF9] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-12 lg:pb-20"
        >
          <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-10 xl:px-14">
            <BlurFade>
              <div className="flex flex-col justify-between gap-3 sm:gap-4 md:flex-row md:items-end">
                <div>
                  <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#8C1D2C] uppercase">
                    Small-Batch Editions
                  </p>
                  <h2 className="mt-1.5 sm:mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-tight text-[#141413] text-balance">
                    The Heirloom Collection
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#575652]">
                  Every doll is sculpted, painted, and dressed individually. Click any
                  edition to inspect its craft lineage and finish options.
                </p>
              </div>
            </BlurFade>

            {/* Interactive Filter, Search & Sort Toolbar */}
            <div className="mt-6 sm:mt-9 flex flex-col gap-3 sm:gap-4 border-b border-[#141413]/[0.08] pb-5 sm:pb-6 xl:flex-row xl:items-center xl:justify-between">
              <AnimatedFilterTabs
                options={categoryOptions}
                active={selectedCategory}
                onChange={(cat) => {
                  setSelectedCategory(cat);
                  setShowSavedOnly(false);
                }}
              />

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                {/* Live Search Input */}
                <div className="relative w-full sm:w-64">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#575652]"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search doll, wood, or region..."
                    aria-label="Search handmade dolls"
                    className="h-11 sm:h-10 w-full rounded-lg border border-[#141413]/12 bg-white pr-8 pl-10 text-base sm:text-sm text-[#141413] placeholder:text-[#575652]/70 transition-colors focus:border-[#8C1D2C] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#575652] hover:text-[#141413] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Mobile symmetric 2-column row for Sort + Saved */}
                <div className="grid grid-cols-[1fr_auto] gap-2.5 sm:flex sm:items-center">
                  {/* Sort Select */}
                  <div className="relative flex items-center">
                    <SlidersHorizontal
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#575652]"
                    />
                    <select
                      aria-label="Sort handmade dolls"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="h-11 sm:h-10 w-full sm:w-auto appearance-none rounded-lg border border-[#141413]/12 bg-white pr-8 pl-8 text-sm font-medium text-[#141413] transition-colors focus:border-[#8C1D2C] focus:outline-none cursor-pointer"
                    >
                      <option value="featured">Featured Order</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>

                  {/* Saved Wishlist Filter Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowSavedOnly((prev) => !prev)}
                    aria-pressed={showSavedOnly}
                    className={`inline-flex h-11 sm:h-10 items-center justify-center gap-2 rounded-lg border px-4 sm:px-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      showSavedOnly
                        ? 'border-[#8C1D2C] bg-[#8C1D2C] text-[#FBFBF9]'
                        : 'border-[#141413]/12 bg-white text-[#141413] hover:bg-[#F2F1EC]'
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        showSavedOnly
                          ? 'fill-current'
                          : wishlist.length > 0
                            ? 'fill-[#8C1D2C] text-[#8C1D2C]'
                            : ''
                      }`}
                    />
                    <span>Saved</span>
                    {wishlist.length > 0 && (
                      <span className="tabular-nums opacity-85">({wishlist.length})</span>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 3-Column Uniform Product Catalog Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 sm:mt-12 rounded-2xl border border-[#141413]/[0.08] bg-white px-5 py-14 text-center">
                <h3 className="font-serif text-2xl font-semibold text-[#141413]">
                  No editions match your current filter
                </h3>
                <p className="mt-2 text-sm text-[#575652]">
                  {showSavedOnly
                    ? 'You have not saved any handmade dolls to your wishlist yet.'
                    : 'Try clearing your search query or viewing all craft traditions.'}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 h-11 rounded-lg bg-[#141413] px-5 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#8C1D2C] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="mt-7 sm:mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                      className="h-full"
                    >
                      <ProductCard
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        justAdded={recentlyAddedId === product.id}
                        onToggleWishlist={handleToggleWishlist}
                        onQuickAdd={handleQuickAdd}
                        onSelect={(item) => setSelectedProduct(item)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* 3. Craftsmanship Story & Collector Testimonials */}
        <CraftsmanshipSection
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
      </main>

      {/* 4. Minimalist Atelier Footer */}
      <Footer
        onSelectCategory={handleFooterCategory}
        onNavigate={scrollToSection}
      />

      {/* Interactive Contiguous Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={
          selectedProduct ? wishlist.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Shopping Bag & Checkout Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        lastOrder={lastOrder}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Quiet Non-Intrusive Cart Feedback Toast */}
      <AnimatePresence>
        {toastMessage && !cartOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
            role="status"
            aria-live="polite"
            className="fixed inset-x-4 bottom-4 sm:inset-x-auto sm:right-5 sm:bottom-5 z-40 flex items-center justify-between gap-4 rounded-xl border border-[#141413]/12 bg-[#141413] px-4 py-3 text-xs sm:text-sm text-[#FBFBF9] shadow-xl"
          >
            <span className="inline-flex min-w-0 items-center gap-2">
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#D9B675]" />
              <span className="truncate">{toastMessage}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setCartOpen(true);
              }}
              className="font-medium text-[#F2F1EC] underline decoration-white/40 underline-offset-4 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
