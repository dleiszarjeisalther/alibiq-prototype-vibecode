import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';

export const RiderLiveRouteScreen: React.FC = () => {
  const {
    activeRiderDelivery,
    riderDeliveries,
    completeRiderDelivery,
    requestConfirm,
    navigate,
    showToast,
  } = useApp();

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'me' | 'cust'; text: string }>>([
    { sender: 'cust', text: 'Please call when you reach the main lobby gate.' },
  ]);

  const delivery =
    activeRiderDelivery ||
    riderDeliveries.find((d) => d.id === 'del-4821') ||
    riderDeliveries[0];

  const isCompleted = delivery?.status === 'completed';

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMsg.trim()) return;
    setMessages((prev) => [...prev, { sender: 'me', text: chatMsg.trim() }]);
    setChatMsg('');
  };

  if (!delivery) {
    return (
      <div className="min-h-full bg-light-background p-gutter-lg flex flex-col items-center justify-center gap-gutter-md">
        <p className="font-headline text-headline-lg text-light-on-surface">No active route</p>
        <button
          type="button"
          onClick={() => navigate('rider-dashboard')}
          className="min-h-[44px] px-gutter-xl bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap active:scale-[0.97]"
        >
          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Dashboard</span>
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-light-surface-input flex flex-col lg:grid lg:grid-cols-12 lg:gap-gutter-lg lg:p-gutter-lg lg:bg-light-background pb-24 lg:pb-8">
      {/* 1. Top Map View */}
      <section
        aria-label="Live delivery route map"
        className="relative min-h-[460px] lg:min-h-[650px] lg:col-span-7 flex-1 bg-light-background overflow-hidden flex flex-col justify-between p-gutter-lg lg:rounded-lg lg:border lg:border-light-outline-variant lg:shadow-sm"
      >
        {/* Simplified street map vector layer */}
        <svg
          viewBox="0 0 390 480"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <rect width="390" height="480" fill="#ECEEF5" />
          <rect x="20" y="30" width="90" height="75" rx="8" fill="#E2E8F0" />
          <rect x="130" y="30" width="110" height="75" rx="8" fill="#E2E8F0" />
          <rect x="260" y="30" width="110" height="75" rx="8" fill="#E2E8F0" />
          <rect x="20" y="130" width="90" height="95" rx="8" fill="#DCFCE7" opacity="0.6" />
          <rect x="130" y="130" width="110" height="95" rx="8" fill="#E2E8F0" />
          <rect x="260" y="130" width="110" height="95" rx="8" fill="#E2E8F0" />
          <rect x="20" y="250" width="105" height="90" rx="8" fill="#E2E8F0" />
          <rect x="145" y="250" width="95" height="90" rx="8" fill="#E2E8F0" />
          <rect x="260" y="250" width="110" height="90" rx="8" fill="#E2E8F0" />
          <rect x="20" y="365" width="160" height="90" rx="8" fill="#E2E8F0" />
          <rect x="200" y="365" width="170" height="90" rx="8" fill="#E2E8F0" />

          {/* Secondary Streets */}
          <path
            d="M0 118 H390 M0 238 H390 M0 352 H390 M120 0 V480 M250 0 V480"
            stroke="#FFFFFF"
            strokeWidth="8"
          />
          <path d="M0 295 L390 295" stroke="#FFFFFF" strokeWidth="14" />
          <path d="M250 0 L250 480" stroke="#FFFFFF" strokeWidth="12" />

          {/* #F97316 Route Polyline from Pickup to Drop-off */}
          <path
            d="M88 390 L88 295 L250 295 L250 205 L312 205"
            fill="none"
            stroke="#F97316"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M88 390 L88 295 L250 295 L250 205 L312 205"
            fill="none"
            stroke="#EA580C"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          {/* Live Rider Position Marker */}
          <circle cx={isCompleted ? 312 : 195} cy={isCompleted ? 205 : 295} r="14" fill="#F97316" opacity="0.22" />
          <circle cx={isCompleted ? 312 : 195} cy={isCompleted ? 205 : 295} r="7" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>

        {/* Floating Top Navigation & ETA Pill */}
        <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('rider-dashboard')}
            aria-label="Back to Rider Dashboard"
            className="w-[44px] h-[44px] bg-light-surface border border-light-outline-variant rounded-full shadow-md inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change shrink-0 active:scale-[0.94]"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
          </button>

          <div className="min-w-0 px-gutter-md sm:px-gutter-lg py-gutter-sm bg-light-surface/95 backdrop-blur-md border border-light-outline-variant rounded-full shadow-md inline-flex items-center gap-gutter-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary inline-block shrink-0" aria-hidden="true" />
            <span className="font-label text-label-md text-light-on-surface tabular-nums truncate">
              {isCompleted ? 'Arrived at Drop-off' : '8 mins · 3.4 km remaining'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => showToast('Map recentered on your GPS location')}
            aria-label="Recenter map"
            className="w-[44px] h-[44px] bg-light-surface border border-light-outline-variant rounded-full shadow-md inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change shrink-0 active:scale-[0.94]"
          >
            <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
              my_location
            </span>
          </button>
        </div>

        {/* Map Pin Callouts */}
        <div className="relative z-10 flex-1 flex flex-col justify-between py-gutter-lg pointer-events-none">
          <div className="self-end mt-12 mr-2 inline-flex items-center gap-gutter-xs bg-light-surface border border-brand-border-accent rounded-full px-gutter-md py-gutter-xs shadow-md max-w-[85%]">
            <span
              className="material-symbols-rounded filled text-[16px] text-light-on-primary-container shrink-0"
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="font-label text-label-md text-light-on-surface truncate">
              {delivery.dropoffAddress.split(',').slice(0, 2).join(',')}
            </span>
          </div>

          <div className="self-start ml-2 mb-2 inline-flex items-center gap-gutter-xs bg-light-surface border border-light-outline-variant rounded-full px-gutter-md py-gutter-xs shadow-md max-w-[85%]">
            <span
              className="material-symbols-rounded text-[16px] text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            >
              storefront
            </span>
            <span className="font-label text-label-md text-light-on-surface truncate">
              {delivery.pickupName}
            </span>
          </div>
        </div>

        {/* Turn-by-Turn Instruction Card */}
        <div className="relative z-10 bg-brand-dark text-light-surface rounded-lg p-gutter-md shadow-lg flex items-center gap-gutter-md">
          <span className="w-11 h-11 rounded-md bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
            <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
              {isCompleted ? 'flag' : 'turn_right'}
            </span>
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm uppercase text-brand-border-accent">
              {isCompleted ? 'DESTINATION REACHED' : 'NEXT MANEUVER'}
            </span>
            <p className="font-title text-title-md text-light-surface text-balance">
              {isCompleted
                ? `Handoff completed at ${delivery.dropoffAddress}`
                : 'Turn right onto the main road in 300 m'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Bottom Delivery Action Sheet */}
      <section
        aria-labelledby="delivery-order-id"
        className="relative z-20 -mt-3 lg:mt-0 lg:col-span-5 bg-light-surface rounded-t-lg lg:rounded-lg border-t lg:border border-light-outline-variant shadow-2xl lg:shadow-sm px-gutter-lg pt-gutter-md pb-gutter-xl flex flex-col justify-between gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex justify-center lg:hidden">
            <div className="w-10 h-1 bg-light-outline-variant rounded-full" />
          </div>

          <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span
              id="delivery-order-id"
              className="font-mono text-mono-md text-light-on-surface tabular-nums"
            >
              {delivery.orderCode}
            </span>
            <span className="px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-success-text inline-block" aria-hidden="true" />
              <span>{isCompleted ? 'Delivered' : 'En Route to Customer'}</span>
            </span>
          </header>

          {/* Customer Row with Call & Chat Buttons */}
          <div className="flex items-center justify-between gap-gutter-md py-gutter-sm border-y border-light-outline-variant">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="w-11 h-11 rounded-full bg-brand-apricot text-light-on-primary-container font-headline text-headline-lg inline-flex items-center justify-center shrink-0">
                {delivery.customerName.charAt(0)}
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <h1 title={delivery.customerName} className="font-title text-title-md text-light-on-surface truncate">
                  {delivery.customerName}
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant truncate">
                  {delivery.dropoffAddress}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-gutter-sm shrink-0">
              {delivery.customerWhatsapp && (
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `Opening WhatsApp chat with ${delivery.customerName} (${delivery.customerWhatsapp})`
                    )
                  }
                  aria-label={`WhatsApp ${delivery.customerName}`}
                  className="w-[44px] h-[44px] bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full inline-flex items-center justify-center hover:bg-brand-apricot transition-all duration-state-change active:scale-[0.94]"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    chat
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => showToast(`Calling ${delivery.customerName}...`)}
                aria-label={`Call ${delivery.customerName}`}
                className="w-[44px] h-[44px] bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full inline-flex items-center justify-center hover:bg-brand-apricot transition-all duration-state-change active:scale-[0.94]"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  call
                </span>
              </button>
              <button
                type="button"
                onClick={() => setChatOpen((v) => !v)}
                aria-label={`Chat with ${delivery.customerName}`}
                className="w-[44px] h-[44px] bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full inline-flex items-center justify-center hover:bg-brand-apricot transition-all duration-state-change active:scale-[0.94]"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  chat_bubble
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {chatOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="bg-light-surface-subtle border border-brand-border-accent rounded-md p-gutter-md flex flex-col gap-gutter-sm"
              >
                <div className="flex flex-col gap-gutter-xs max-h-28 overflow-y-auto">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`px-gutter-md py-gutter-xs rounded-md font-body text-body-md max-w-[85%] ${
                        m.sender === 'me'
                          ? 'self-end bg-light-primary text-light-on-primary'
                          : 'self-start bg-light-surface border border-light-outline-variant text-light-on-surface'
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSend} className="flex items-center gap-gutter-xs">
                  <input
                    type="text"
                    value={chatMsg}
                    onChange={(e) => setChatMsg(e.target.value)}
                    placeholder="Message customer..."
                    className="flex-1 min-w-0 min-h-[44px] px-gutter-md bg-light-surface border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-brand-orange-deep"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 active:scale-[0.97]"
                  >
                    <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                      send
                    </span>
                    <span>Send</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Order / Ride Summary Strip */}
          <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-lg text-light-on-surface tabular-nums">
              {delivery.serviceType === 'airport'
                ? `${
                    delivery.airportDetails?.direction === 'airport-to-home'
                      ? 'Airport → Home'
                      : 'Home → Airport'
                  } · ${delivery.payoutSar.toFixed(2)} SAR payout`
                : `${delivery.itemCount} items · ${delivery.payoutSar.toFixed(2)} SAR payout`}
            </span>
            <span className="px-gutter-sm py-gutter-xs bg-light-surface border border-light-outline-variant rounded-full font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
              {delivery.paymentType}
            </span>
          </div>
        </div>

        {/* Full-width Confirm Arrival & Deliver CTA */}
        <button
          type="button"
          disabled={isCompleted}
          onClick={() =>
            requestConfirm({
              title: 'Confirm arrival & delivery?',
              description: `Confirm handoff of ${delivery.orderCode} to ${delivery.customerName} and earn ${delivery.payoutSar.toFixed(2)} SAR?`,
              confirmLabel: 'Confirm Delivery',
              confirmIcon: 'check_circle',
              icon: 'check_circle',
              tone: 'primary',
              onConfirm: () => completeRiderDelivery(delivery.id),
            })
          }
          className={`w-full min-h-[48px] px-gutter-lg py-gutter-md rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change whitespace-nowrap ${
            isCompleted
              ? 'bg-success-bg text-success-text cursor-default'
              : 'bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98]'
          }`}
        >
          <span>
            {isCompleted
              ? `Delivered — ${delivery.payoutSar.toFixed(2)} SAR Earned`
              : 'Confirm Arrival & Deliver'}
          </span>
          <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
            check_circle
          </span>
        </button>
      </section>
    </div>
  );
};
