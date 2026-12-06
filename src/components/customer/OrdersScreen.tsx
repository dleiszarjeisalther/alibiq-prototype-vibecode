import React from 'react';
import { useApp } from '../../context/AppContext';
import { RESTAURANTS } from '../../data/mockData';
import { CustomerTopBar } from './CustomerTopBar';

export const OrdersScreen: React.FC = () => {
  const {
    orders,
    cartItems,
    totalCartItems,
    cartSubtotal,
    activeRestaurantId,
    setActiveTrackingOrderId,
    setIsCartSheetOpen,
    reorderItems,
    navigate,
  } = useApp();

  const restaurant =
    RESTAURANTS.find((r) => r.id === activeRestaurantId) || RESTAURANTS[0];

  const activeOrders = orders.filter((o) => o.stage !== 'Delivered');
  const pastOrders = orders.filter((o) => o.stage === 'Delivered');

  return (
    <div className="min-h-full bg-light-background pb-36 lg:pb-10">
      <CustomerTopBar />

      <div className="px-gutter-lg pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm uppercase text-light-on-primary-container">
          ORDERS &amp; BAG
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background">
          My Orders
        </h1>
      </div>

      <main className="px-gutter-lg flex flex-col gap-gutter-lg">
        {/* Current Cart / Bag Summary Card */}
        {totalCartItems > 0 && (
          <section
            aria-label="Current cart"
            className="bg-brand-peach border border-brand-border-accent rounded-lg p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
          >
            <div className="flex items-start gap-gutter-md min-w-0">
              <span className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                  shopping_bag
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                  READY TO CHECKOUT
                </span>
                <h2 className="font-title text-title-md text-light-on-surface truncate">
                  {restaurant.name}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {totalCartItems} {totalCartItems === 1 ? 'item' : 'items'} ·{' '}
                  {cartItems.slice(0, 2).map((c) => c.menuItem.name).join(', ')}
                  {cartItems.length > 2 ? ` +${cartItems.length - 2} more` : ''}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={() => setIsCartSheetOpen(true)}
                className="flex-1 sm:flex-initial min-h-[44px] px-gutter-md bg-light-surface text-light-on-primary-container border border-brand-border-accent rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-apricot transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  shopping_bag
                </span>
                <span>Review Bag</span>
                <span className="font-mono tabular-nums">({cartSubtotal.toFixed(0)} SAR)</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="flex-1 sm:flex-initial min-h-[44px] px-gutter-lg bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
              >
                <span>Checkout</span>
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Active Live Orders */}
        <section aria-label="Active orders" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Active Deliveries
            </h2>
            {activeOrders.length > 0 && (
              <span className="px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-sm tabular-nums whitespace-nowrap">
                {activeOrders.length} active
              </span>
            )}
          </div>

          {activeOrders.length === 0 ? (
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
              <span className="w-14 h-14 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center">
                <span className="material-symbols-rounded text-[28px]" aria-hidden="true">
                  two_wheeler
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  No active deliveries
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Explore nearby favorites and place an order to track your courier live.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('storefront')}
                className="min-h-[44px] px-gutter-xl bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap active:scale-[0.97] transition-all duration-state-change hover:bg-light-secondary"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  restaurant_menu
                </span>
                <span>Explore Menu</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {activeOrders.map((order) => {
                const isAirport = order.serviceType === 'airport';
                const orderQty = order.items.reduce((sum, item) => sum + item.quantity, 0);
                return (
                <article
                  key={order.id}
                  className="bg-light-surface border border-brand-border-accent rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums">
                          {isAirport ? `Ride ${order.id}` : `Order ${order.id}`}
                        </span>
                        <h3 className="font-title text-title-md text-light-on-surface truncate">
                          {order.restaurantName}
                        </h3>
                      </div>
                      <span className="px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-sm inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                        <span
                          className="w-2 h-2 rounded-full bg-success-text animate-pulse"
                          aria-hidden="true"
                        />
                        <span>{order.stage === 'Arriving' ? 'Out for Delivery' : order.stage}</span>
                      </span>
                    </div>

                    <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm min-w-0">
                      <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface min-w-0 flex-1">
                        <span
                          className="material-symbols-rounded text-[18px] text-light-primary shrink-0"
                          aria-hidden="true"
                        >
                          {isAirport ? 'flight_takeoff' : 'two_wheeler'}
                        </span>
                        <span title={order.riderName} className="truncate min-w-0">
                          {isAirport ? 'Driver' : 'Rider'} {order.riderName} ({order.riderRating.toFixed(1)} ★)
                        </span>
                      </span>
                      <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums whitespace-nowrap shrink-0">
                        {order.etaMins} mins · {order.distanceKm.toFixed(1)} km
                      </span>
                    </div>

                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {isAirport && order.airportMeta
                        ? `${
                            order.airportMeta.direction === 'airport-to-home'
                              ? 'Airport → Home'
                              : 'Home → Airport'
                          } · ${order.airportMeta.terminal}`
                        : `${orderQty} ${orderQty === 1 ? 'item' : 'items'} · ${order.deliveryAddress
                            .split(',')
                            .slice(0, 2)
                            .join(',')}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {order.totalSar.toFixed(2)} SAR
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTrackingOrderId(order.id);
                        navigate('tracking');
                      }}
                      className="min-h-[44px] px-gutter-lg bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-light-secondary transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
                    >
                      <span>{isAirport ? 'Track Live Ride' : 'Track Live Order'}</span>
                      <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Past Orders */}
        {pastOrders.length > 0 && (
          <section aria-label="Past orders" className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface">Past Orders</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {pastOrders.map((order) => {
                const isAirport = order.serviceType === 'airport';
                const orderQty = order.items.reduce((sum, item) => sum + item.quantity, 0);
                return (
                <article
                  key={order.id}
                  className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                        {isAirport ? `Ride ${order.id}` : `Order ${order.id}`}
                      </span>
                      <h3 className="font-title text-title-md text-light-on-surface truncate">
                        {order.restaurantName}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {isAirport ? 'Airport Pick & Drop' : `${orderQty} ${orderQty === 1 ? 'item' : 'items'}`} ·{' '}
                        {order.placedAt}
                      </p>
                    </div>
                    <span className="px-gutter-md py-gutter-xs bg-brand-apricot text-light-on-primary-container rounded-full font-label text-label-sm shrink-0 whitespace-nowrap">
                      Delivered
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {order.totalSar.toFixed(2)} SAR
                    </span>
                    <div className="flex items-center gap-gutter-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTrackingOrderId(order.id);
                          navigate('tracking');
                        }}
                        className="min-h-[44px] px-gutter-md bg-light-surface-subtle text-light-on-surface border border-light-outline-variant rounded font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
                      >
                        <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                          receipt_long
                        </span>
                        <span>Receipt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          isAirport ? navigate('airport-booking') : reorderItems(order.id)
                        }
                        className="min-h-[44px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-light-secondary transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
                      >
                        <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                          {isAirport ? 'flight_takeoff' : 'replay'}
                        </span>
                        <span>{isAirport ? 'Book Again' : 'Reorder'}</span>
                      </button>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
