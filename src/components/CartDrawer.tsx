import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  DOLL_PRODUCTS,
  formatINR,
  type CartItem,
  type OrderRecord,
} from '../data/products';
import { MagneticButton, SafeImage, SMOOTH_EASE } from './ui/MotionPrimitives';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  lastOrder: OrderRecord | null;
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, giftWrap: boolean, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string, giftWrap: boolean) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

const FREE_SHIPPING_THRESHOLD = 5000;
const STANDARD_SHIPPING_FEE = 250;
const GIFT_WRAP_FEE = 350;

export function CartDrawer({
  isOpen,
  items,
  lastOrder,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [giftNote, setGiftNote] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && !confirmedOrder) {
      setStep('bag');
    }
  }, [isOpen, step, confirmedOrder]);

  const enrichedItems = items
    .map((item) => {
      const product = DOLL_PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      const lineTotal = unitPrice * item.quantity;
      const wrapCost = item.giftWrap ? GIFT_WRAP_FEE * item.quantity : 0;
      return {
        ...item,
        product,
        variant,
        unitPrice,
        lineTotal,
        wrapCost,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const giftWrapTotal = enrichedItems.reduce((sum, item) => sum + item.wrapCost, 0);
  const shipping =
    enrichedItems.length === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
  const grandTotal = subtotal + giftWrapTotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setFormError('Please complete your full name, phone, delivery address, city, and postal code.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number for delivery confirmation.');
      return;
    }

    setFormError('');
    const orderNum = `VH-${Math.floor(1040 + Math.random() * 8900)}`;
    const record: OrderRecord = {
      orderNumber: orderNum,
      placedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      city: city.trim(),
      paymentMethod,
      subtotal,
      shipping,
      giftWrapTotal,
      total: grandTotal,
      itemCount: enrichedItems.reduce((acc, i) => acc + i.quantity, 0),
      itemsSummary: enrichedItems.map((i) => ({
        name: i.product.name,
        variantName: i.variant?.name ?? 'Standard Edition',
        quantity: i.quantity,
        lineTotal: i.lineTotal + i.wrapCost,
      })),
    };

    setConfirmedOrder(record);
    onPlaceOrder(record);
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    onClose();
    window.setTimeout(() => {
      if (step === 'confirmed') setStep('bag');
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleCloseDrawer}
            className="fixed inset-0 bg-[#141413]/45 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: SMOOTH_EASE }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col bg-[#FBFBF9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#141413]/[0.08] px-4 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    aria-label="Back to shopping bag"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#575652] hover:bg-[#F2F1EC] hover:text-[#141413] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#141413]">
                  {step === 'bag'
                    ? 'Shopping Bag'
                    : step === 'checkout'
                      ? 'Delivery & Payment'
                      : 'Order Confirmed'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#575652] hover:bg-[#F2F1EC] hover:text-[#141413] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Step 1: Bag Items */}
            {step === 'bag' && (
              <>
                {enrichedItems.length > 0 && (
                  <div className="border-b border-[#141413]/[0.06] bg-[#F2F1EC]/70 px-4 py-3 sm:px-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#575652]">
                      <span>
                        {remainingForFreeShipping === 0 ? (
                          <strong className="font-medium text-[#1F4B3B]">
                            Complimentary insured shipping unlocked
                          </strong>
                        ) : (
                          <>
                            Add{' '}
                            <strong className="font-medium text-[#141413] tabular-nums">
                              {formatINR(remainingForFreeShipping)}
                            </strong>{' '}
                            more for free shipping
                          </>
                        )}
                      </span>
                      <span className="shrink-0 tabular-nums">{Math.round(freeShippingProgress)}%</span>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#141413]/10">
                      <div
                        className="h-full bg-[#8C1D2C] transition-transform duration-300 ease-out origin-left"
                        style={{ transform: `scaleX(${freeShippingProgress / 100})` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                  {enrichedItems.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2F1EC] text-[#575652]">
                        <ShoppingBag className="h-6 w-6" />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-semibold text-[#141413]">
                        Your bag is currently empty
                      </h3>
                      <p className="mt-2 max-w-xs text-sm text-[#575652]">
                        Explore our hand-carved wood, painted clay, and Kanchipuram silk
                        heirloom dolls.
                      </p>
                      <button
                        type="button"
                        onClick={handleCloseDrawer}
                        className="mt-6 h-11 rounded-lg bg-[#141413] px-5 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#8C1D2C] cursor-pointer"
                      >
                        Browse Collection
                      </button>

                      {lastOrder && (
                        <div className="mt-10 w-full rounded-xl border border-[#141413]/[0.08] bg-white p-4 text-left">
                          <p className="text-xs font-medium text-[#1F4B3B]">
                            Recent Order #{lastOrder.orderNumber} Confirmed
                          </p>
                          <p className="mt-1 text-xs text-[#575652] tabular-nums">
                            {lastOrder.itemCount} piece{lastOrder.itemCount > 1 ? 's' : ''} ·{' '}
                            {formatINR(lastOrder.total)} · {lastOrder.paymentMethod}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {enrichedItems.map((item) => {
                        const rowKey = `${item.productId}-${item.variantId}-${item.giftWrap}`;
                        return (
                          <div
                            key={rowKey}
                            className="flex gap-3.5 sm:gap-4 border-b border-[#141413]/[0.08] pb-5 last:border-b-0"
                          >
                            <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-lg bg-[#F2F1EC]">
                              <SafeImage
                                src={item.product.image}
                                alt={item.product.name}
                                title={item.product.name}
                              />
                            </div>

                            <div className="flex flex-1 flex-col justify-between min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h3 className="truncate font-serif text-base sm:text-lg font-semibold text-[#141413]">
                                    {item.product.name}
                                  </h3>
                                  <p className="truncate text-xs text-[#575652]">
                                    {item.variant?.name}
                                  </p>
                                  {item.giftWrap && (
                                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#8C1D2C]">
                                      <Gift className="h-3 w-3 shrink-0" />
                                      Cedar &amp; Khadi Gift Box (+₹350)
                                    </p>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onRemoveItem(
                                      item.productId,
                                      item.variantId,
                                      item.giftWrap
                                    )
                                  }
                                  aria-label={`Remove ${item.product.name}`}
                                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#575652] hover:bg-[#F2F1EC] hover:text-[#8C1D2C] cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>

                              <div className="mt-3 flex items-center justify-between">
                                <div className="inline-flex h-9 sm:h-8 items-center rounded-md border border-[#141413]/12 bg-white">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onUpdateQuantity(
                                        item.productId,
                                        item.variantId,
                                        item.giftWrap,
                                        -1
                                      )
                                    }
                                    aria-label="Decrease item quantity"
                                    className="inline-flex h-full w-8 sm:w-7 items-center justify-center text-[#141413] hover:bg-[#F2F1EC] cursor-pointer"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onUpdateQuantity(
                                        item.productId,
                                        item.variantId,
                                        item.giftWrap,
                                        1
                                      )
                                    }
                                    aria-label="Increase item quantity"
                                    className="inline-flex h-full w-8 sm:w-7 items-center justify-center text-[#141413] hover:bg-[#F2F1EC] cursor-pointer"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>

                                <span className="text-sm font-semibold text-[#141413] tabular-nums">
                                  {formatINR(item.lineTotal + item.wrapCost)}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {/* Optional Atelier Note */}
                      <div className="pt-2">
                        <label
                          htmlFor="atelier-gift-note"
                          className="block text-xs font-medium text-[#141413]"
                        >
                          Optional Handwritten Card Note
                        </label>
                        <textarea
                          id="atelier-gift-note"
                          rows={2}
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value)}
                          placeholder="Add a personal message for Golu, wedding, or naming ceremony gifting..."
                          className="mt-1.5 w-full rounded-lg border border-[#141413]/12 bg-white px-3 py-2 text-base sm:text-xs text-[#141413] placeholder:text-[#575652]/65 focus:border-[#8C1D2C] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {enrichedItems.length > 0 && (
                  <div className="border-t border-[#141413]/[0.08] bg-white px-4 py-4 sm:px-6 sm:py-5">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-[#575652]">
                        <span>Subtotal</span>
                        <span className="tabular-nums text-[#141413]">
                          {formatINR(subtotal)}
                        </span>
                      </div>
                      {giftWrapTotal > 0 && (
                        <div className="flex justify-between text-[#575652]">
                          <span>Cedar &amp; Khadi Gift Boxing</span>
                          <span className="tabular-nums text-[#141413]">
                            {formatINR(giftWrapTotal)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between text-[#575652]">
                        <span>Insured Atelier Shipping</span>
                        <span className="tabular-nums text-[#141413]">
                          {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-[#141413]/[0.08] pt-3 text-base font-semibold text-[#141413]">
                        <span>Total</span>
                        <span className="tabular-nums">{formatINR(grandTotal)}</span>
                      </div>
                    </div>

                    <MagneticButton
                      variant="primary"
                      onClick={() => setStep('checkout')}
                      className="mt-4 sm:mt-5 h-12 w-full"
                    >
                      <span>Proceed to Checkout</span>
                    </MagneticButton>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Checkout Form */}
            {step === 'checkout' && (
              <form
                onSubmit={handleCheckoutSubmit}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 space-y-5">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-[#575652] uppercase">
                      Recipient Details
                    </h3>
                    <div className="mt-3 space-y-3">
                      <div>
                        <label
                          htmlFor="checkout-name"
                          className="block text-xs font-medium text-[#141413]"
                        >
                          Full Name
                        </label>
                        <input
                          id="checkout-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Karthikeyan Natarajan"
                          className="mt-1 h-11 sm:h-10 w-full rounded-lg border border-[#141413]/15 bg-white px-3 text-base sm:text-sm text-[#141413] focus:border-[#8C1D2C] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-phone"
                          className="block text-xs font-medium text-[#141413]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="checkout-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98400 00000"
                          className="mt-1 h-11 sm:h-10 w-full rounded-lg border border-[#141413]/15 bg-white px-3 text-base sm:text-sm text-[#141413] tabular-nums focus:border-[#8C1D2C] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-address"
                          className="block text-xs font-medium text-[#141413]"
                        >
                          Street Address
                        </label>
                        <input
                          id="checkout-address"
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="House / Flat No., Street, Landmark"
                          className="mt-1 h-11 sm:h-10 w-full rounded-lg border border-[#141413]/15 bg-white px-3 text-base sm:text-sm text-[#141413] focus:border-[#8C1D2C] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="checkout-city"
                            className="block text-xs font-medium text-[#141413]"
                          >
                            City
                          </label>
                          <input
                            id="checkout-city"
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Chennai"
                            className="mt-1 h-11 sm:h-10 w-full rounded-lg border border-[#141413]/15 bg-white px-3 text-base sm:text-sm text-[#141413] focus:border-[#8C1D2C] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="checkout-pin"
                            className="block text-xs font-medium text-[#141413]"
                          >
                            Postal Code
                          </label>
                          <input
                            id="checkout-pin"
                            type="text"
                            required
                            value={postalCode}
                            onChange={(e) => setPostalCode(e.target.value)}
                            placeholder="600004"
                            className="mt-1 h-11 sm:h-10 w-full rounded-lg border border-[#141413]/15 bg-white px-3 text-base sm:text-sm text-[#141413] tabular-nums focus:border-[#8C1D2C] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Terms */}
                  <div className="border-t border-[#141413]/[0.08] pt-5">
                    <h3 className="text-xs font-semibold tracking-wider text-[#575652] uppercase">
                      Payment Method
                    </h3>
                    <div className="mt-3 space-y-2">
                      {(
                        [
                          {
                            id: 'UPI',
                            label: 'UPI Instant Transfer',
                            detail: 'GPay, PhonePe, BHIM — zero convenience fee',
                          },
                          {
                            id: 'Card',
                            label: 'Credit or Debit Card',
                            detail: 'Visa, Mastercard, RuPay encrypted checkout',
                          },
                          {
                            id: 'COD',
                            label: 'Cash on Delivery (COD)',
                            detail: `Pay ${formatINR(grandTotal)} in cash or UPI upon delivery`,
                          },
                        ] as const
                      ).map((method) => {
                        const active = paymentMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setPaymentMethod(method.id)}
                            className={`flex w-full items-start justify-between rounded-lg border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#8C1D2C] bg-[#8C1D2C]/[0.04]'
                                : 'border-[#141413]/12 bg-white hover:border-[#141413]/25'
                            }`}
                          >
                            <div>
                              <span className="block text-sm font-medium text-[#141413]">
                                {method.label}
                              </span>
                              <span className="block text-xs text-[#575652]">
                                {method.detail}
                              </span>
                            </div>
                            <span
                              className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${
                                active
                                  ? 'border-[5px] border-[#8C1D2C]'
                                  : 'border-[#141413]/30'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#8C1D2C]/25 bg-[#8C1D2C]/5 px-3.5 py-2.5 text-xs font-medium text-[#8C1D2C]"
                    >
                      {formError}
                    </p>
                  )}
                </div>

                <div className="border-t border-[#141413]/[0.08] bg-white px-6 py-5">
                  <div className="mb-4 flex items-center justify-between text-sm">
                    <span className="text-[#575652]">Total Payable ({paymentMethod})</span>
                    <span className="text-lg font-semibold text-[#141413] tabular-nums">
                      {formatINR(grandTotal)}
                    </span>
                  </div>
                  <MagneticButton type="submit" variant="primary" className="h-12 w-full">
                    <span>Confirm Order · {formatINR(grandTotal)}</span>
                  </MagneticButton>
                </div>
              </form>
            )}

            {/* Step 3: Post-Order Confirmation Receipt */}
            {step === 'confirmed' && confirmedOrder && (
              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1F4B3B]/10 text-[#1F4B3B]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-[#141413]">
                    Order #{confirmedOrder.orderNumber} Confirmed
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#575652]">
                    Thank you, {confirmedOrder.customerName}. Our Kumbakonam atelier is
                    preparing your heirloom packaging and signed provenance card for dispatch
                    to {confirmedOrder.city}.
                  </p>

                  <div className="mt-6 rounded-xl border border-[#141413]/[0.08] bg-white p-5">
                    <div className="flex items-center justify-between border-b border-[#141413]/[0.06] pb-3 text-xs text-[#575652]">
                      <span>Receipt Summary</span>
                      <span>
                        {confirmedOrder.placedAt} · {confirmedOrder.paymentMethod}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      {confirmedOrder.itemsSummary.map((line, i) => (
                        <div
                          key={`${line.name}-${i}`}
                          className="flex items-start justify-between gap-3 text-sm"
                        >
                          <div>
                            <span className="font-medium text-[#141413]">
                              {line.quantity} × {line.name}
                            </span>
                            <span className="block text-xs text-[#575652]">
                              {line.variantName}
                            </span>
                          </div>
                          <span className="shrink-0 font-medium text-[#141413] tabular-nums">
                            {formatINR(line.lineTotal)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#141413]/[0.08] pt-3 text-sm font-semibold text-[#141413]">
                      <span>Total Paid / Due</span>
                      <span className="tabular-nums">
                        {formatINR(confirmedOrder.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="mt-8 h-12 w-full rounded-lg bg-[#141413] text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#8C1D2C] cursor-pointer"
                >
                  Continue Exploring Velan Heritage
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
