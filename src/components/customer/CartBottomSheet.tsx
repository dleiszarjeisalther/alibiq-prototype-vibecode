import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { RESTAURANTS } from '../../data/mockData';
import { DishImage } from '../ui/DishImage';
import { QuantityStepper } from '../ui/QuantityStepper';

export const CartBottomSheet: React.FC = () => {
  const {
    isCartSheetOpen,
    setIsCartSheetOpen,
    cartItems,
    totalCartItems,
    cartSubtotal,
    updateCartItemQty,
    removeFromCart,
    requestConfirm,
    activeRestaurantId,
    navigate,
  } = useApp();

  const confirmRemoveItem = (itemId: string, itemName: string, qty: number) => {
    requestConfirm({
      title: 'Remove item from cart?',
      description: `Remove ${qty > 1 ? `${qty} × ` : ''}${itemName} from your current order?`,
      confirmLabel: 'Remove Item',
      confirmIcon: 'delete',
      icon: 'delete',
      tone: 'danger',
      onConfirm: () => removeFromCart(itemId),
    });
  };

  useEffect(() => {
    if (!isCartSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartSheetOpen, setIsCartSheetOpen]);

  const restaurant =
    RESTAURANTS.find((r) => r.id === activeRestaurantId) || RESTAURANTS[0];

  return (
    <AnimatePresence>
      {isCartSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end lg:items-center lg:justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheet-title"
        >
          {/* iOS Scrim Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIsCartSheetOpen(false)}
            className="absolute inset-0 bg-light-on-background/35 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Expanded iOS Modal Bottom Sheet / Desktop Centered Modal */}
          <motion.section
            initial={{ y: '100%', opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 34, mass: 0.9 }}
            className="relative z-10 w-full max-w-[430px] lg:max-w-[480px] mx-auto bg-light-surface rounded-t-xl lg:rounded-xl border-t lg:border border-light-outline-variant shadow-2xl flex flex-col justify-between max-h-[88vh]"
          >
            {/* Top Grabber + Header */}
            <div className="px-gutter-lg pt-gutter-md pb-gutter-lg border-b border-light-outline-variant">
              <div className="flex justify-center mb-gutter-md lg:hidden">
                <div className="w-10 h-1 bg-light-outline-variant rounded-full" />
              </div>

              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                    CURRENT ORDER
                  </span>
                  <h1 id="sheet-title" className="font-headline text-headline-lg text-light-on-surface">
                    My Orders
                  </h1>
                  <p className="font-body text-body-md text-light-on-surface-variant truncate">
                    {restaurant.name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCartSheetOpen(false)}
                  aria-label="Close My Orders sheet"
                  className="w-[44px] h-[44px] shrink-0 bg-light-surface-subtle border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change active:scale-[0.94]"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              {/* Metadata Pills */}
              <div className="flex flex-wrap items-center gap-gutter-sm mt-gutter-md">
                <span className="px-gutter-md py-gutter-xs bg-brand-apricot text-light-on-primary-container rounded-full font-label text-label-md tabular-nums whitespace-nowrap">
                  ITEMS: {totalCartItems}
                </span>
                <span className="px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap">
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    two_wheeler
                  </span>
                  <span>Delivery</span>
                </span>
                <span className="px-gutter-md py-gutter-xs bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap">
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    schedule
                  </span>
                  <span>43 mins ETA</span>
                </span>
              </div>
            </div>

            {/* Line-Item List or Empty State */}
            {cartItems.length > 0 ? (
              <div className="flex-1 px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md overflow-y-auto">
                {cartItems.map(({ menuItem, quantity, note }) => (
                  <article
                    key={menuItem.id}
                    className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md"
                  >
                    <div className="flex items-start gap-gutter-md">
                      <DishImage
                        src={menuItem.imageUrl}
                        alt={menuItem.name}
                        className="w-16 h-16 rounded-sm object-cover shrink-0 border border-light-outline-variant"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-gutter-sm">
                          <div className="min-w-0">
                            <h2 className="font-title text-title-md text-light-on-surface text-balance">
                              {menuItem.name}
                            </h2>
                            <span className="font-label text-label-md text-light-on-surface-variant">
                              {menuItem.category} · {menuItem.price.toFixed(2)} SAR each
                            </span>
                            {note && (
                              <p className="mt-1 font-body text-body-sm text-light-on-primary-container bg-brand-peach/70 border border-brand-border-accent/40 rounded px-gutter-sm py-0.5 line-clamp-2">
                                Note: {note}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => confirmRemoveItem(menuItem.id, menuItem.name, quantity)}
                            aria-label={`Remove ${menuItem.name}`}
                            className="w-[44px] h-[44px] -mt-1 -mr-1 bg-light-surface border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:text-brand-red transition-all duration-state-change shrink-0 active:scale-[0.94]"
                          >
                            <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                      <QuantityStepper
                        value={quantity}
                        onChange={(nextQty) => updateCartItemQty(menuItem.id, nextQty)}
                        onDecrement={() =>
                          quantity <= 1
                            ? confirmRemoveItem(menuItem.id, menuItem.name, quantity)
                            : updateCartItemQty(menuItem.id, quantity - 1)
                        }
                        onIncrement={() => updateCartItemQty(menuItem.id, Math.min(99, quantity + 1))}
                        containerClassName="bg-light-surface"
                        itemLabel={menuItem.name}
                      />
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {(menuItem.price * quantity).toFixed(2)} SAR
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex-1 px-gutter-lg py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm">
                <span className="w-16 h-16 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center">
                  <span className="material-symbols-rounded text-[32px]" aria-hidden="true">
                    shopping_bag
                  </span>
                </span>
                <p className="font-title text-title-md text-light-on-surface">Your order is empty</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Add dishes from {restaurant.name} to start your order.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartSheetOpen(false);
                    navigate('storefront');
                  }}
                  className="mt-gutter-sm min-h-[44px] px-gutter-xl bg-light-surface text-light-on-primary-container border border-brand-border-accent rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-peach whitespace-nowrap active:scale-[0.97]"
                >
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    restaurant_menu
                  </span>
                  <span>Browse Menu</span>
                </button>
              </div>
            )}

            {/* Financial Summary Footer */}
            <footer className="px-gutter-lg pt-gutter-lg pb-gutter-xl bg-light-surface border-t border-light-outline-variant rounded-b-xl flex flex-col gap-gutter-md">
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
                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-headline text-headline-lg text-light-on-surface">Total</span>
                  <span className="font-headline text-headline-lg text-light-on-surface tabular-nums whitespace-nowrap">
                    {cartSubtotal.toFixed(2)} SAR
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={totalCartItems === 0}
                onClick={() => navigate('checkout')}
                className={`w-full min-h-[48px] px-gutter-xl py-gutter-md rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change whitespace-nowrap ${
                  totalCartItems === 0
                    ? 'bg-light-surface-input text-light-on-surface-variant cursor-not-allowed opacity-70'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98]'
                }`}
              >
                <span>Continue to checkout</span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <p className="font-label text-label-md text-light-on-surface-variant text-center inline-flex items-center justify-center gap-gutter-xs">
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  lock
                </span>
                <span>Secure checkout, made simple</span>
              </p>
            </footer>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
};
