import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { RESTAURANTS } from '../../data/mockData';
import { PaymentMethodId } from '../../types/alabiq';
import { AlabiqLogo } from '../ui/AlabiqLogo';

export const CheckoutScreen: React.FC = () => {
  const {
    cartItems,
    totalCartItems,
    cartSubtotal,
    activeRestaurantId,
    defaultAddress,
    setIsAccountSheetOpen,
    paymentMethod,
    setPaymentMethod,
    placeOrder,
    requestConfirm,
    navigate,
  } = useApp();

  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [applePayStage, setApplePayStage] = useState<'idle' | 'confirming' | 'approved'>('idle');

  const restaurant =
    RESTAURANTS.find((r) => r.id === activeRestaurantId) || RESTAURANTS[0];

  useEffect(() => {
    if (applePayStage === 'idle') return;
    if (applePayStage === 'confirming') {
      const t = window.setTimeout(() => setApplePayStage('approved'), 850);
      return () => window.clearTimeout(t);
    }
    if (applePayStage === 'approved') {
      const t = window.setTimeout(() => {
        setApplePayStage('idle');
        placeOrder();
      }, 650);
      return () => window.clearTimeout(t);
    }
  }, [applePayStage, placeOrder]);

  const handlePlaceOrder = () => {
    const selectedPaymentLabel =
      paymentOptions.find((p) => p.id === paymentMethod)?.label || 'Selected payment';
    requestConfirm({
      title: 'Confirm & place order?',
      description: `Place order from ${restaurant.name} for ${cartSubtotal.toFixed(2)} SAR (${selectedPaymentLabel}) to ${defaultAddress.label}?`,
      confirmLabel: 'Place Order',
      confirmIcon: 'check_circle',
      icon: 'shopping_bag',
      tone: 'primary',
      onConfirm: () => placeOrder(),
    });
  };

  const handleApplePayClick = () => {
    setPaymentMethod('apple-pay');
    setApplePayStage('confirming');
  };

  const paymentOptions: Array<{
    id: PaymentMethodId;
    label: string;
    icon: string;
    isApplePay?: boolean;
  }> = [
    { id: 'apple-pay', label: 'Apple Pay', icon: 'smartphone', isApplePay: true },
    { id: 'card', label: 'Mada / Credit Card (•••• 4821)', icon: 'credit_card' },
    { id: 'cod', label: 'Cash on Delivery', icon: 'payments' },
  ];

  return (
    <div className="min-h-full bg-light-background pb-gutter-xl flex flex-col gap-gutter-lg">
      {/* Focused Task-Flow Top Header */}
      <header className="px-gutter-lg pt-gutter-md pb-gutter-xs flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => navigate('storefront')}
          aria-label="Back to Storefront"
          className="w-[44px] h-[44px] shrink-0 bg-light-surface border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change active:scale-[0.95]"
        >
          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
            arrow_back_ios_new
          </span>
        </button>

        <h1 className="font-headline text-headline-lg text-light-on-surface truncate">Checkout</h1>

        <div className="lg:hidden shrink-0">
          <AlabiqLogo
            onClick={() => navigate('storefront')}
            className="max-w-[104px] sm:max-w-[132px]"
          />
        </div>
        <span className="hidden lg:inline-block w-[44px]" aria-hidden="true" />
      </header>

      <main className="px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          {/* 1. Delivery Address Card */}
          <section
            aria-label="Delivery address"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs min-w-0">
                <span
                  className="material-symbols-rounded filled text-[20px] text-light-on-primary-container shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span className="px-gutter-sm py-0.5 bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full font-label text-label-sm whitespace-nowrap">
                  {defaultAddress.label} · Default
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsAccountSheetOpen(true)}
                className="min-h-[44px] px-gutter-md bg-light-surface-subtle hover:bg-brand-peach rounded-full inline-flex items-center gap-1 font-label text-label-md text-light-on-primary-container transition-all duration-state-change whitespace-nowrap shrink-0 active:scale-[0.97]"
              >
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  edit
                </span>
                <span>Change</span>
              </button>
            </div>

            <p className="font-title text-title-md text-light-on-surface">
              {defaultAddress.street}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant inline-flex items-center gap-gutter-xs">
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                schedule
              </span>
              <span>Estimated delivery: {restaurant.etaRange}</span>
            </p>
          </section>

          {/* 2. Order Summary Collapse Row */}
          <section
            aria-label="Order summary"
            className="bg-light-surface border border-light-outline-variant rounded-lg shadow-sm overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSummaryExpanded((prev) => !prev)}
              aria-expanded={summaryExpanded}
              className="w-full min-h-[56px] px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm text-left hover:bg-light-surface-subtle transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-9 h-9 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    shopping_bag
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface truncate">
                    {restaurant.name}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    {totalCartItems} {totalCartItems === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </div>
              <span
                className={`material-symbols-rounded text-[22px] text-light-on-surface-variant transition-transform duration-state-change shrink-0 ${
                  summaryExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            <AnimatePresence>
              {summaryExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                  className="overflow-hidden border-t border-light-outline-variant bg-light-surface-subtle"
                >
                  <div className="px-gutter-lg pb-gutter-md pt-gutter-sm flex flex-col gap-gutter-sm">
                    {cartItems.length > 0 ? (
                      cartItems.map(({ menuItem, quantity, note }) => (
                        <div
                          key={menuItem.id}
                          className="flex items-start justify-between gap-gutter-sm"
                        >
                          <div className="min-w-0">
                            <span className="font-body text-body-md text-light-on-surface">
                              {quantity} × {menuItem.name}
                            </span>
                            {note && (
                              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                                Note: {note}
                              </p>
                            )}
                          </div>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0 whitespace-nowrap">
                            {(menuItem.price * quantity).toFixed(2)} SAR
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        No items in cart. Return to menu to add dishes.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* 3. Payment Method Selector */}
          <section
            aria-labelledby="payment-heading"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <span
              id="payment-heading"
              className="font-label text-label-sm uppercase text-light-on-surface-variant"
            >
              PAYMENT METHOD
            </span>

            <div role="radiogroup" aria-labelledby="payment-heading" className="flex flex-col gap-gutter-sm">
              {paymentOptions.map((option) => {
                const selected = paymentMethod === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setPaymentMethod(option.id)}
                    className={`min-h-[52px] px-gutter-md py-gutter-sm rounded-md border flex items-center justify-between gap-gutter-sm transition-all duration-state-change active:scale-[0.99] ${
                      selected
                        ? 'border-light-primary ring-2 ring-light-primary bg-brand-peach/50'
                        : 'border-light-outline-variant bg-light-surface-subtle hover:border-brand-border-accent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-gutter-sm min-w-0">
                      {option.isApplePay ? (
                        <span className="px-gutter-sm py-0.5 bg-light-on-background text-light-surface rounded-sm font-label text-label-md inline-flex items-center gap-gutter-xs shrink-0 whitespace-nowrap">
                          <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                            smartphone
                          </span>
                          <span>Pay</span>
                        </span>
                      ) : (
                        <span
                          className="material-symbols-rounded text-[22px] text-light-on-surface-variant shrink-0"
                          aria-hidden="true"
                        >
                          {option.icon}
                        </span>
                      )}
                      <span className="font-title text-title-md text-light-on-surface truncate">
                        {option.label}
                      </span>
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full bg-light-surface inline-block shrink-0 ${
                        selected
                          ? 'border-4 border-light-primary'
                          : 'border-2 border-light-outline'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* 4. Order Totals & Pay CTAs */}
        <section
          aria-label="Order totals and payment"
          className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md lg:sticky lg:top-6"
        >
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                {cartSubtotal.toFixed(2)} SAR
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Delivery fee
              </span>
              <span className="font-label text-label-lg text-success-text whitespace-nowrap">Free</span>
            </div>
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Service fee
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                0.00 SAR
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <span className="font-headline text-headline-lg text-light-on-surface">Total</span>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums whitespace-nowrap">
                {cartSubtotal.toFixed(2)} SAR
              </span>
            </div>
          </div>

          {totalCartItems === 0 ? (
            <button
              type="button"
              onClick={() => navigate('storefront')}
              className="w-full min-h-[48px] px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-secondary hover:text-light-on-secondary whitespace-nowrap active:scale-[0.98]"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                restaurant_menu
              </span>
              <span>Browse Menu to Add Items</span>
            </button>
          ) : (
            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleApplePayClick}
                className="w-full min-h-[48px] px-gutter-lg py-gutter-md bg-light-on-background text-light-surface rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change hover:opacity-90 active:scale-[0.98] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  smartphone
                </span>
                <span>Pay with Apple Pay</span>
              </button>

              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full min-h-[48px] px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98] whitespace-nowrap"
              >
                <span className="tabular-nums">Place Order · {cartSubtotal.toFixed(2)} SAR</span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Apple Pay iOS Biometric Confirmation Sheet */}
      <AnimatePresence>
        {applePayStage !== 'idle' && (
          <div
            className="fixed inset-0 z-50 flex flex-col justify-end lg:items-center lg:justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Apple Pay authorization"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-light-on-background/45 backdrop-blur-sm"
            />
            <motion.section
              initial={{ y: '100%', opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full max-w-[430px] mx-auto bg-light-surface rounded-t-xl lg:rounded-xl border-t lg:border border-light-outline-variant p-gutter-xl shadow-2xl flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span className="px-gutter-md py-1 bg-light-on-background text-light-surface rounded-sm font-label text-label-lg inline-flex items-center gap-1">
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    smartphone
                  </span>
                  <span>Apple Pay</span>
                </span>
                <button
                  type="button"
                  onClick={() => setApplePayStage('idle')}
                  className="min-h-[36px] px-gutter-sm inline-flex items-center gap-1 font-label text-label-md text-light-on-primary-container hover:underline whitespace-nowrap"
                >
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    close
                  </span>
                  <span>Cancel</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="min-w-0">
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    PAY ALABIQ DELIVERY
                  </p>
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {restaurant.name}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {defaultAddress.street}
                  </p>
                </div>
                <span className="font-headline text-headline-lg text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                  {cartSubtotal.toFixed(2)} SAR
                </span>
              </div>

              <div className="py-gutter-md flex flex-col items-center justify-center gap-gutter-sm">
                <motion.div
                  animate={
                    applePayStage === 'confirming'
                      ? { scale: [1, 1.08, 1] }
                      : { scale: [0.9, 1.05, 1] }
                  }
                  transition={{
                    duration: applePayStage === 'confirming' ? 0.8 : 0.35,
                    repeat: applePayStage === 'confirming' ? Infinity : 0,
                  }}
                  className={`w-16 h-16 rounded-full inline-flex items-center justify-center border-2 ${
                    applePayStage === 'approved'
                      ? 'bg-success-bg border-success-text text-success-text'
                      : 'bg-brand-peach border-brand-orange text-brand-orange-deep'
                  }`}
                >
                  <span className="material-symbols-rounded text-[32px]" aria-hidden="true">
                    {applePayStage === 'approved' ? 'check' : 'face'}
                  </span>
                </motion.div>
                <p className="font-label text-label-lg text-light-on-surface">
                  {applePayStage === 'approved' ? 'Payment Authorized' : 'Authorizing with Face ID...'}
                </p>
              </div>
            </motion.section>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
