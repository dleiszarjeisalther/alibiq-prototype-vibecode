import React from 'react';
import { useApp } from '../../context/AppContext';
import { CustomerTopBar } from './CustomerTopBar';

export const CustomerDashboardScreen: React.FC = () => {
  const {
    customerProfile,
    defaultAddress,
    orders,
    totalCartItems,
    setIsCartSheetOpen,
    setIsAccountSheetOpen,
    setActiveTrackingOrderId,
    reorderItems,
    navigate,
  } = useApp();

  const activeCount = orders.filter((o) => o.stage !== 'Delivered').length;
  const primaryActiveOrder = orders.find((o) => o.stage !== 'Delivered') || orders[0] || null;

  return (
    <div className="min-h-full bg-light-background pb-32 lg:pb-10">
      <CustomerTopBar />

      <main className="px-gutter-lg pt-gutter-lg flex flex-col gap-gutter-lg">
        {/* 1. Greeting Header with Profile Pill & Signature Orange Accent Rule */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-0.5 min-w-0 flex-1">
              <span className="font-body text-title-md text-light-on-surface-variant">
                Welcome back,
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background text-balance break-words">
                {customerProfile.shortName}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => setIsAccountSheetOpen(true)}
              title={customerProfile.name}
              className="inline-flex items-center gap-gutter-xs bg-light-surface border border-brand-border-accent rounded-full pl-1.5 pr-gutter-md py-1 min-h-[44px] shadow-sm hover:bg-brand-peach transition-all duration-state-change active:scale-[0.97] min-w-0 max-w-full sm:max-w-[220px] shrink-0"
            >
              <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-rounded filled text-[18px]" aria-hidden="true">
                  person
                </span>
              </span>
              <span className="font-label text-label-md text-light-on-surface truncate max-w-[128px]">
                {customerProfile.shortName}
              </span>
              <span
                className="material-symbols-rounded text-[18px] text-light-on-primary-container shrink-0"
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <p className="font-body text-body-md text-light-on-surface-variant">
              Track your deliveries and manage addresses.
            </p>
            <span className="w-10 h-[3px] rounded-full bg-light-primary inline-block" aria-hidden="true" />
          </div>
        </section>

        {/* 2. Top Bento Summary: Featured Active Orders Card + Stacked Saved Addresses & Cart Cards */}
        <section
          aria-label="Account summary"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch"
        >
          {/* Featured Active Orders Hero Card */}
          <article className="lg:col-span-6 bg-light-surface border border-light-outline-variant/80 rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md overflow-hidden">
            <div className="flex flex-col justify-between gap-gutter-md min-w-0 flex-1">
              <div className="flex items-start gap-gutter-md min-w-0">
                <span className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-rounded filled text-[24px]" aria-hidden="true">
                    inventory_2
                  </span>
                </span>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-wider">
                    ACTIVE ORDERS
                  </span>
                  <p className="font-display text-display-lg-mobile text-light-on-surface tabular-nums leading-tight">
                    {activeCount}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (primaryActiveOrder) {
                    setActiveTrackingOrderId(primaryActiveOrder.id);
                    navigate('tracking');
                  } else {
                    document
                      .getElementById('recent-orders-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="self-start min-h-[44px] font-label text-label-lg text-light-on-primary-container inline-flex items-center gap-gutter-sm hover:opacity-85 transition-opacity whitespace-nowrap active:scale-[0.97]"
              >
                <span>{primaryActiveOrder ? 'Track live order' : 'View order history'}</span>
                <span className="w-7 h-7 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>
            </div>

            {/* Warm Isometric Parcel Dispatch Illustration */}
            <div className="shrink-0 w-[112px] sm:w-[132px] h-[104px] relative flex items-center justify-center pointer-events-none select-none" aria-hidden="true">
              <svg viewBox="0 0 140 110" className="w-full h-full">
                <defs>
                  <radialGradient id="parcelAura" cx="50%" cy="55%" r="50%">
                    <stop offset="0%" stopColor="#FDECE2" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#FFF7ED" stopOpacity="0.1" />
                  </radialGradient>
                </defs>
                <ellipse cx="76" cy="58" rx="54" ry="44" fill="url(#parcelAura)" />
                {/* Speed motion lines */}
                <line x1="8" y1="48" x2="32" y2="48" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                <line x1="14" y1="58" x2="34" y2="58" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
                <line x1="6" y1="68" x2="30" y2="68" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
                {/* Isometric parcel box */}
                <polygon points="44,44 76,30 108,44 76,58" fill="#F6C98E" />
                <polygon points="44,44 76,58 76,94 44,80" fill="#E6A962" />
                <polygon points="76,58 108,44 108,80 76,94" fill="#CE8E46" />
                {/* Box tape */}
                <polygon points="60,37 68,33.5 100,47.5 92,51" fill="#FFF7ED" opacity="0.75" />
                <polygon points="92,51 100,47.5 100,64 92,67.5" fill="#FFF7ED" opacity="0.55" />
                {/* Ground shadow */}
                <ellipse cx="76" cy="96" rx="34" ry="6" fill="#9A3412" opacity="0.1" />
                {/* Location pin badge */}
                <path
                  d="M114 14C106.8 14 101 19.8 101 27C101 35.8 114 48 114 48C114 48 127 35.8 127 27C127 19.8 121.2 14 114 14Z"
                  fill="#F97316"
                />
                <circle cx="114" cy="26.5" r="4.8" fill="#FFFFFF" />
              </svg>
            </div>
          </article>

          {/* Stacked Saved Addresses & Cart Cards */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md justify-between">
            {/* Saved Addresses Card */}
            <article className="flex-1 bg-light-surface border border-light-outline-variant/80 rounded-lg p-gutter-md sm:p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-md min-w-0 flex-1">
                <span className="w-12 h-12 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded filled text-[24px]" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    SAVED ADDRESSES
                  </span>
                  <p className="font-headline text-title-md text-light-on-surface truncate">
                    {defaultAddress ? defaultAddress.label : 'Delivery'}
                  </p>
                  {defaultAddress && (
                    <p className="font-body text-body-md text-light-on-surface-variant truncate">
                      {defaultAddress.street}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsAccountSheetOpen(true)}
                className="min-h-[40px] px-gutter-md bg-brand-peach text-light-on-primary-container border border-brand-border-accent/60 rounded-full font-label text-label-md inline-flex items-center gap-1 hover:bg-brand-apricot transition-all duration-state-change whitespace-nowrap shrink-0 active:scale-[0.97]"
              >
                <span>Manage addresses</span>
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </article>

            {/* Cart Card */}
            <article className="flex-1 bg-light-surface border border-light-outline-variant/80 rounded-lg p-gutter-md sm:p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-md min-w-0 flex-1">
                <span className="w-12 h-12 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                    shopping_cart
                  </span>
                </span>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    CART
                  </span>
                  <p className="font-headline text-headline-lg text-light-on-surface tabular-nums truncate">
                    {totalCartItems > 0
                      ? `${totalCartItems} ${totalCartItems === 1 ? 'item' : 'items'}`
                      : 'Empty cart'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCartSheetOpen(true)}
                className="min-h-[40px] px-gutter-md bg-brand-peach text-light-on-primary-container border border-brand-border-accent/60 rounded-full font-label text-label-md inline-flex items-center gap-1 hover:bg-brand-apricot transition-all duration-state-change whitespace-nowrap shrink-0 active:scale-[0.97]"
              >
                <span>Review cart</span>
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </article>
          </div>
        </section>

        {/* 3. Recent Orders Section */}
        <section id="recent-orders-section" className="flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Recent Orders
            </h2>
            <button
              type="button"
              onClick={() => navigate('storefront')}
              className="min-h-[44px] px-gutter-xs font-label text-label-md text-light-on-primary-container inline-flex items-center gap-1.5 hover:underline whitespace-nowrap shrink-0 active:scale-[0.97]"
            >
              <span className="material-symbols-rounded text-[18px] text-light-primary" aria-hidden="true">
                restaurant
              </span>
              <span>Browse menu</span>
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </header>

          {orders.length === 0 ? (
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
              <span className="w-14 h-14 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center">
                <span className="material-symbols-rounded text-[28px]" aria-hidden="true">
                  inbox
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">No orders yet</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Browse local restaurants and place your first order to track it live here.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('storefront')}
                className="min-h-[44px] px-gutter-xl py-gutter-sm bg-light-surface text-light-on-primary-container border border-brand-border-accent rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change hover:bg-brand-peach active:scale-[0.97] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  add_shopping_cart
                </span>
                <span>Start an Order</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {orders.map((order) => {
                const isAirport = order.serviceType === 'airport';
                const orderQty = order.items.reduce((s, i) => s + i.quantity, 0);
                return (
                  <article
                    key={order.id}
                    className="bg-light-surface border border-light-outline-variant/80 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-1 min-w-0 flex-1">
                        <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                          {isAirport ? `Ride ${order.id}` : `Order ${order.id}`}
                        </span>
                        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          {isAirport && order.airportMeta
                            ? `${
                                order.airportMeta.direction === 'airport-to-home'
                                  ? 'Airport → Home'
                                  : 'Home → Airport'
                              } · ${order.placedAt}`
                            : `${orderQty} ${orderQty === 1 ? 'item' : 'items'} · ${order.placedAt}`}
                        </p>
                        <div className="flex items-center gap-1 text-light-on-surface-variant min-w-0">
                          <span
                            className="material-symbols-rounded filled text-[16px] shrink-0"
                            aria-hidden="true"
                          >
                            {isAirport ? 'flight_takeoff' : 'location_on'}
                          </span>
                          <span className="font-body text-body-md truncate">
                            {order.restaurantName}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
                          order.stage === 'Delivered'
                            ? 'bg-brand-apricot text-light-on-primary-container'
                            : 'bg-success-bg text-success-text'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full inline-block shrink-0 ${
                            order.stage === 'Delivered' ? 'bg-light-on-primary-container' : 'bg-success-text'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{order.stage === 'Arriving' ? 'Out for Delivery' : order.stage}</span>
                      </span>
                    </div>

                    <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                      <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                        {order.totalSar.toFixed(2)} SAR
                      </span>

                      <div className="grid grid-cols-2 gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() =>
                            isAirport ? navigate('airport-booking') : reorderItems(order.id)
                          }
                          className="min-h-[44px] px-gutter-md bg-light-surface text-light-on-primary-container border border-brand-orange rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
                        >
                          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                            {isAirport ? 'flight_takeoff' : 'replay'}
                          </span>
                          <span>{isAirport ? 'Book Again' : 'Reorder'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTrackingOrderId(order.id);
                            navigate('tracking');
                          }}
                          className="min-h-[44px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
                        >
                          <span className="material-symbols-rounded filled text-[18px]" aria-hidden="true">
                            location_on
                          </span>
                          <span>Live Tracking</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Compact Footer */}
        <footer className="py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm text-center">
          <p className="font-label text-label-md text-light-on-surface-variant">
            © 2026 Alabiq. All rights reserved.
          </p>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => navigate('how-it-works')}
              className="min-h-[44px] px-gutter-xs inline-flex items-center gap-1 font-label text-label-md text-light-on-primary-container hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                help
              </span>
              <span>How It Works</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="min-h-[44px] px-gutter-xs inline-flex items-center gap-1 font-label text-label-md text-light-on-primary-container hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                info
              </span>
              <span>About Alabiq</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};
