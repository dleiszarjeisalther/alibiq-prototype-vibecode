import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { AIRPORT_FARE } from '../../data/mockData';
import { OrderStage } from '../../types/alabiq';

const TRACKING_STEPS: Array<{ stage: OrderStage; label: string; icon: string }> = [
  { stage: 'Confirmed', label: 'Confirmed', icon: 'check' },
  { stage: 'Preparing', label: 'Preparing', icon: 'skillet' },
  { stage: 'Picked Up', label: 'Picked Up', icon: 'shopping_bag' },
  { stage: 'Arriving', label: 'Arriving', icon: 'two_wheeler' },
];

const AIRPORT_TRACKING_STEPS: Array<{ stage: OrderStage; label: string; icon: string }> = [
  { stage: 'Confirmed', label: 'Confirmed', icon: 'check' },
  { stage: 'Preparing', label: 'Assigned', icon: 'person_check' },
  { stage: 'Picked Up', label: 'En Route', icon: 'local_taxi' },
  { stage: 'Arriving', label: 'At Terminal', icon: 'flight_takeoff' },
];

const STAGE_ORDER: OrderStage[] = ['Confirmed', 'Preparing', 'Picked Up', 'Arriving', 'Delivered'];

export const LiveOrderTrackingScreen: React.FC = () => {
  const {
    activeTrackingOrder,
    advanceOrderStage,
    rateOrder,
    reorderItems,
    navigate,
    showToast,
  } = useApp();
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'rider' | 'me'; text: string }>>([
    { sender: 'rider', text: 'Hi! I am on the way to your pickup location.' },
  ]);

  if (!activeTrackingOrder) {
    return (
      <div className="min-h-full bg-light-background p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-md">
        <p className="font-headline text-headline-lg text-light-on-surface">No active order</p>
        <button
          type="button"
          onClick={() => navigate('storefront')}
          className="min-h-[44px] px-gutter-xl bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap active:scale-[0.97]"
        >
          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
            restaurant_menu
          </span>
          <span>Start an Order</span>
        </button>
      </div>
    );
  }

  const order = activeTrackingOrder;
  const isAirport = order.serviceType === 'airport';
  const stageIdx = Math.max(0, STAGE_ORDER.indexOf(order.stage));
  const isDelivered = order.stage === 'Delivered';
  const steps = isAirport ? AIRPORT_TRACKING_STEPS : TRACKING_STEPS;

  const scooterOffsets = [
    { x: -72, y: 42 },
    { x: -36, y: 24 },
    { x: -6, y: 4 },
    { x: 34, y: -18 },
    { x: 74, y: -38 },
  ];
  const markerPos = scooterOffsets[Math.min(stageIdx, scooterOffsets.length - 1)];

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages((prev) => [...prev, { sender: 'me', text: chatInput.trim() }]);
    setChatInput('');
  };

  return (
    <div className="min-h-full bg-light-background flex flex-col lg:grid lg:grid-cols-12 lg:gap-gutter-lg lg:p-gutter-lg pb-24 lg:pb-8">
      {/* 1. Top Live Map & Dynamic Island Pill */}
      <section
        aria-label="Live order map"
        className="relative min-h-[380px] lg:min-h-[640px] lg:col-span-7 bg-light-background overflow-hidden flex flex-col justify-between p-gutter-lg lg:rounded-lg lg:border lg:border-light-outline-variant lg:shadow-sm"
      >
        <svg
          viewBox="0 0 390 395"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <rect width="390" height="395" fill="#ECEEF5" />
          <rect x="20" y="25" width="90" height="65" rx="8" fill="#E2E8F0" />
          <rect x="130" y="25" width="110" height="65" rx="8" fill="#E2E8F0" />
          <rect x="260" y="25" width="110" height="65" rx="8" fill="#E2E8F0" />
          <rect x="20" y="110" width="90" height="80" rx="8" fill="#DCFCE7" opacity="0.6" />
          <rect x="130" y="110" width="110" height="80" rx="8" fill="#E2E8F0" />
          <rect x="260" y="110" width="110" height="80" rx="8" fill="#E2E8F0" />
          <rect x="20" y="210" width="105" height="80" rx="8" fill="#E2E8F0" />
          <rect x="145" y="210" width="95" height="80" rx="8" fill="#E2E8F0" />
          <rect x="260" y="210" width="110" height="80" rx="8" fill="#E2E8F0" />
          <rect x="20" y="310" width="160" height="65" rx="8" fill="#E2E8F0" />
          <rect x="200" y="310" width="170" height="65" rx="8" fill="#E2E8F0" />
          <path
            d="M0 100 H390 M0 200 H390 M0 300 H390 M120 0 V395 M250 0 V395"
            stroke="#FFFFFF"
            strokeWidth="8"
          />
          <path d="M0 245 L390 245" stroke="#FFFFFF" strokeWidth="14" />
          <path
            d="M84 320 L84 245 L250 245 L250 155 L312 155"
            fill="none"
            stroke="#F97316"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Top Floating Dynamic Island Pill + Back Button */}
        <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            aria-label="Back to Customer Dashboard"
            className="w-[44px] h-[44px] bg-light-surface border border-light-outline-variant rounded-full shadow-md inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change shrink-0 active:scale-[0.94]"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
          </button>

          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="min-w-0 px-gutter-md sm:px-gutter-lg py-gutter-sm bg-brand-dark text-light-surface rounded-full shadow-xl inline-flex items-center gap-gutter-xs sm:gap-gutter-sm"
          >
            <span
              className="material-symbols-rounded text-[18px] text-light-primary shrink-0"
              aria-hidden="true"
            >
              {isDelivered ? 'check_circle' : isAirport ? 'flight_takeoff' : 'two_wheeler'}
            </span>
            <span className="font-label text-label-md text-light-surface tabular-nums truncate">
              {isDelivered
                ? isAirport
                  ? 'Trip Completed · Safe travels'
                  : 'Delivered · Enjoy your order'
                : `Arriving in ${order.etaMins} mins · ${order.distanceKm.toFixed(1)} km`}
            </span>
          </motion.div>

          <span className="hidden sm:inline-block w-[44px] h-[44px] shrink-0" aria-hidden="true" />
        </div>

        {/* Map Pins & Moving Driver Marker */}
        <div className="relative z-10 flex-1 flex flex-col justify-between py-gutter-md pointer-events-none">
          <div className="self-end mt-6 mr-2 inline-flex items-center gap-gutter-xs bg-light-surface border border-brand-border-accent rounded-full px-gutter-md py-gutter-xs shadow-md max-w-[85%]">
            <span
              className="material-symbols-rounded filled text-[16px] text-light-on-primary-container shrink-0"
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="font-label text-label-md text-light-on-surface truncate">
              {order.deliveryAddress.split(',').slice(0, 2).join(',')}
            </span>
          </div>

          <motion.div
            animate={{ x: markerPos.x, y: markerPos.y }}
            transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            className={`self-center w-11 h-11 rounded-full border-2 border-light-surface shadow-lg inline-flex items-center justify-center ${
              isDelivered
                ? 'bg-success-text text-light-surface'
                : 'bg-light-primary text-light-on-primary'
            }`}
          >
            <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
              {isDelivered ? 'check' : isAirport ? 'local_taxi' : 'two_wheeler'}
            </span>
          </motion.div>

          <div className="self-start ml-2 inline-flex items-center gap-gutter-xs bg-light-surface border border-light-outline-variant rounded-full px-gutter-md py-gutter-xs shadow-md max-w-[85%]">
            <span
              className="material-symbols-rounded text-[16px] text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            >
              {isAirport ? 'flight_takeoff' : 'storefront'}
            </span>
            <span className="font-label text-label-md text-light-on-surface truncate">
              {order.restaurantName}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Bottom Order / Airport Ride Status Sheet */}
      <section
        aria-labelledby="tracking-order-id"
        className="relative z-20 -mt-3 lg:mt-0 lg:col-span-5 flex-1 bg-light-surface rounded-t-lg lg:rounded-lg border-t lg:border border-light-outline-variant shadow-2xl lg:shadow-sm px-gutter-lg pt-gutter-md pb-gutter-xl flex flex-col gap-gutter-lg"
      >
        <div className="flex justify-center lg:hidden">
          <div className="w-10 h-1 bg-light-outline-variant rounded-full" />
        </div>

        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {isAirport ? 'LIVE DRIVER TRACKING' : 'LIVE TRACKING'}
            </span>
            <h1
              id="tracking-order-id"
              className="font-headline text-headline-lg text-light-on-surface tabular-nums"
            >
              {isAirport ? `Ride ${order.id}` : `Order ${order.id}`}
            </h1>
          </div>
          <span className="px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs shrink-0 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-success-text inline-block" aria-hidden="true" />
            <span>
              {order.stage === 'Arriving'
                ? isAirport
                  ? 'Driver Arriving'
                  : 'Out for Delivery'
                : order.stage}
            </span>
          </span>
        </header>

        {/* Airport Ride Trip Metadata Banner */}
        {isAirport && order.airportMeta && (
          <div className="bg-brand-peach/70 border border-brand-border-accent rounded-lg p-gutter-md flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="font-label text-label-md text-light-on-primary-container">
                {order.airportMeta.direction === 'home-to-airport'
                  ? 'Home → Airport'
                  : 'Airport → Home'}
              </span>
              <span className="font-label text-label-sm text-success-text">
                {order.airportMeta.paymentStatusLabel}
              </span>
            </div>
            <p className="font-title text-title-md text-light-on-surface">
              {order.airportMeta.terminal}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Pickup: {order.airportMeta.pickupDateTime}
            </p>
          </div>
        )}

        {/* 4-Step Horizontal Progress Tracker */}
        <div aria-label="Order progress" className="grid grid-cols-4 gap-gutter-xs items-start">
          {steps.map((step, idx) => {
            const completed = isDelivered || stageIdx > idx;
            const current = !isDelivered && stageIdx === idx;
            return (
              <div key={step.stage} className="flex flex-col items-center text-center gap-gutter-xs">
                <span
                  className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-all duration-300 ${
                    completed
                      ? 'bg-success-bg text-success-text'
                      : current
                      ? 'bg-light-primary text-light-on-primary ring-4 ring-brand-apricot'
                      : 'bg-light-surface-input text-light-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    {completed ? 'check' : step.icon}
                  </span>
                </span>
                <span
                  className={`font-label text-label-md leading-tight ${
                    current
                      ? 'text-light-on-primary-container'
                      : completed
                      ? 'text-light-on-surface'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Interactive Stage Simulation / Delivered Rating Card */}
        {!isDelivered ? (
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm bg-brand-peach/65 border border-brand-border-accent rounded-md px-gutter-md py-gutter-sm">
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-on-primary-container">
                Live progress demo
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Advance status to preview next step
              </p>
            </div>
            <button
              type="button"
              onClick={() => advanceOrderStage(order.id)}
              className="min-h-[44px] px-gutter-md bg-light-surface text-light-on-primary-container border border-brand-border-accent rounded font-label text-label-md inline-flex items-center gap-1 hover:bg-brand-apricot transition-all duration-state-change active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              <span>Next Stage</span>
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                fast_forward
              </span>
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-peach border border-brand-border-accent rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between gap-gutter-sm min-w-0">
              <span className="font-title text-title-md text-light-on-surface truncate min-w-0 flex-1">
                {order.customerRating ? 'Thanks for rating!' : `Rate ${order.riderName}`}
              </span>
              {order.customerRating && (
                <span className="font-mono text-mono-md text-light-on-primary-container tabular-nums shrink-0">
                  {order.customerRating}.0 ★
                </span>
              )}
            </div>
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <div className="flex items-center gap-1" role="group" aria-label="Rate delivery">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (order.customerRating || 0) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => rateOrder(order.id, star)}
                      aria-label={`Rate ${star} stars`}
                      className={`w-[44px] h-[44px] rounded-full inline-flex items-center justify-center transition-all duration-state-change active:scale-[0.9] ${
                        active
                          ? 'bg-brand-orange text-light-on-primary'
                          : 'bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:bg-brand-apricot'
                      }`}
                    >
                      <span
                        className={`material-symbols-rounded text-[20px] ${active ? 'filled' : ''}`}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => reorderItems(order.id)}
                className="min-h-[44px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center gap-1 hover:bg-light-secondary whitespace-nowrap active:scale-[0.97]"
              >
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  replay
                </span>
                <span>{isAirport ? 'Book Again' : 'Reorder'}</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Driver / Rider Card with WhatsApp, Call & Chat */}
        <div className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary font-headline text-headline-lg inline-flex items-center justify-center shrink-0">
                {order.riderName.charAt(0).toUpperCase()}
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <h2 title={order.riderName} className="font-title text-title-md text-light-on-surface truncate">
                  {order.riderName}
                </h2>
                <p className="font-label text-label-md text-light-on-surface-variant truncate">
                  {order.riderRating.toFixed(1)} ★ · {order.riderVehicle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-gutter-xs shrink-0">
              <button
                type="button"
                onClick={() => showToast(`Calling ${order.riderName} (${order.riderWhatsapp || '+966 50 482 1930'})`)}
                aria-label={`Call ${order.riderName}`}
                className="w-[44px] h-[44px] bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full inline-flex items-center justify-center hover:bg-brand-apricot transition-all active:scale-[0.94]"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  call
                </span>
              </button>
              <button
                type="button"
                onClick={() => setChatOpen((v) => !v)}
                aria-label={`Chat with ${order.riderName}`}
                className="w-[44px] h-[44px] bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full inline-flex items-center justify-center hover:bg-brand-apricot transition-all active:scale-[0.94]"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  chat_bubble
                </span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              showToast(
                `Opening WhatsApp chat with ${order.riderName} (${order.riderWhatsapp || '+966 50 482 1930'})`,
                'success'
              )
            }
            className="w-full min-h-[44px] px-gutter-md bg-success-bg text-success-text border border-success-text/20 rounded font-label text-label-md inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>WhatsApp Driver ({order.riderWhatsapp || '+966 50 482 1930'})</span>
          </button>
        </div>

        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="bg-light-surface-subtle border border-brand-border-accent rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-on-primary-container truncate">
                  CHAT WITH {order.riderName.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="min-h-[36px] px-gutter-sm inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap"
                >
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    close
                  </span>
                  <span>Close</span>
                </button>
              </div>
              <div className="flex flex-col gap-gutter-xs max-h-32 overflow-y-auto">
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
              <form onSubmit={sendMessage} className="flex items-center gap-gutter-xs">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Message driver..."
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

        {/* Expandable View Receipt Row */}
        <div className="border border-light-outline-variant rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setReceiptOpen((prev) => !prev)}
            aria-expanded={receiptOpen}
            className="w-full min-h-[52px] px-gutter-md py-gutter-sm bg-light-surface flex items-center justify-between gap-gutter-sm hover:bg-light-surface-subtle transition-colors duration-state-change"
          >
            <span className="inline-flex items-center gap-gutter-sm min-w-0">
              <span
                className="material-symbols-rounded text-[20px] text-light-on-primary-container shrink-0"
                aria-hidden="true"
              >
                receipt_long
              </span>
              <span className="font-label text-label-lg text-light-on-surface tabular-nums truncate">
                View Receipt · {order.totalSar.toFixed(2)} SAR
              </span>
            </span>
            <span
              className={`material-symbols-rounded text-[22px] text-light-on-surface-variant transition-transform duration-state-change shrink-0 ${
                receiptOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          <AnimatePresence>
            {receiptOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden bg-light-surface-subtle border-t border-light-outline-variant"
              >
                <div className="px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
                  {isAirport ? (
                    <>
                      <div className="flex justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface">Base fare</span>
                        <span className="font-mono text-mono-md tabular-nums">
                          {AIRPORT_FARE.baseFare.toFixed(2)} SAR
                        </span>
                      </div>
                      <div className="flex justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface">
                          Service fee (3.75%)
                        </span>
                        <span className="font-mono text-mono-md tabular-nums">
                          {AIRPORT_FARE.serviceFee.toFixed(2)} SAR
                        </span>
                      </div>
                      <div className="flex justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface">VAT (15%)</span>
                        <span className="font-mono text-mono-md tabular-nums">
                          {AIRPORT_FARE.vat.toFixed(2)} SAR
                        </span>
                      </div>
                    </>
                  ) : (
                    order.items.map(({ menuItem, quantity }) => (
                      <div key={menuItem.id} className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-body text-body-md text-light-on-surface min-w-0 truncate">
                          {quantity} × {menuItem.name}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0 whitespace-nowrap">
                          {(menuItem.price * quantity).toFixed(2)} SAR
                        </span>
                      </div>
                    ))
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                    <span className="font-label text-label-md text-success-text">
                      Paid via {order.paymentMethodLabel}
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {order.totalSar.toFixed(2)} SAR
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};
