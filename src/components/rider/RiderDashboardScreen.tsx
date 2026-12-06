import React from 'react';
import { useApp } from '../../context/AppContext';
import { RiderTopBar } from './RiderTopBar';

export const RiderDashboardScreen: React.FC = () => {
  const {
    riderProfile,
    isRiderOnline,
    riderDeliveries,
    activeRiderDelivery,
    todayEarningsSar,
    completedTripsCount,
    navigate,
    showToast,
  } = useApp();

  const activeCount = riderDeliveries.filter((d) => d.status === 'active').length;
  const pendingOffers = riderDeliveries.filter((d) => d.status === 'offer');
  const isPendingKyc = riderProfile.verificationStatus === 'pending';

  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <RiderTopBar />

      <main className="px-gutter-lg pt-gutter-lg flex flex-col gap-gutter-lg">
        {/* 2. Welcome Header */}
        <section className="flex flex-col gap-gutter-xs min-w-0">
          <span className="font-label text-label-sm uppercase text-light-on-primary-container">
            RIDER
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background text-balance break-words">
            Welcome back, {riderProfile.shortName}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {isRiderOnline
              ? 'You are online and receiving nearby delivery and airport offers.'
              : 'You are offline. Toggle Online above to receive delivery and airport offers.'}
          </p>
        </section>

        {/* Pending Admin Approval / KYC Banner */}
        {isPendingKyc && (
          <section className="bg-brand-peach border border-brand-border-accent rounded-lg p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-start gap-gutter-md min-w-0">
              <span className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                  verified_user
                </span>
              </span>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                  DRIVER VERIFICATION REQUIRED
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">
                  Pending Admin Approval
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Upload all 6 required PDF/JPG/PNG documents to unlock delivery and airport ride offers.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('rider-verification')}
              className="min-h-[44px] px-gutter-lg bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary transition-all duration-state-change active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                upload_file
              </span>
              <span>Upload Documents</span>
            </button>
          </section>
        )}

        {/* 3. 2x2 KPI Summary Grid (4-col on desktop) */}
        <section
          aria-label="Rider performance summary"
          className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
        >
          {/* KPI 1: Today's Earnings */}
          <article className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                TODAY&apos;S EARNINGS
              </span>
              <span
                className="material-symbols-rounded text-[18px] text-light-on-primary-container shrink-0"
                aria-hidden="true"
              >
                payments
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {todayEarningsSar.toFixed(2)} SAR
              </p>
              <span className="font-label text-label-md text-success-text">
                +3 trips vs yesterday
              </span>
            </div>
          </article>

          {/* KPI 2: Active Deliveries */}
          <article className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                ACTIVE DELIVERIES
              </span>
              <span
                className="material-symbols-rounded text-[18px] text-light-on-primary-container shrink-0"
                aria-hidden="true"
              >
                two_wheeler
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {activeCount}
              </p>
              <span className="font-label text-label-md text-light-on-surface-variant">
                {activeRiderDelivery ? 'En route to customer' : 'Ready for dispatch'}
              </span>
            </div>
          </article>

          {/* KPI 3: Completed Trips */}
          <article className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                COMPLETED TRIPS
              </span>
              <span
                className="material-symbols-rounded text-[18px] text-light-on-primary-container shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {completedTripsCount}
              </p>
              <span className="font-label text-label-md text-light-on-surface-variant">Today</span>
            </div>
          </article>

          {/* KPI 4: Rider Rating */}
          <article className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                RIDER RATING
              </span>
              <span
                className="material-symbols-rounded filled text-[18px] text-light-on-primary-container shrink-0"
                aria-hidden="true"
              >
                star
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                4.9 ★
              </p>
              <span className="font-label text-label-md text-success-text">98% on-time</span>
            </div>
          </article>
        </section>

        {/* 4. Current Active Delivery Card */}
        {activeRiderDelivery ? (
          <section
            aria-labelledby="active-delivery-title"
            className="bg-light-surface border border-brand-border-accent rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-xs">
                <span
                  id="active-delivery-title"
                  className="px-gutter-md py-gutter-xs bg-brand-peach text-light-on-primary-container rounded-full font-mono text-mono-md tabular-nums whitespace-nowrap"
                >
                  {activeRiderDelivery.orderCode}
                </span>
                <span className="px-gutter-md py-gutter-xs bg-light-surface-subtle border border-light-outline-variant text-light-on-surface rounded-full font-label text-label-sm inline-flex items-center gap-1 whitespace-nowrap">
                  <span className="material-symbols-rounded text-[15px] text-light-primary" aria-hidden="true">
                    {activeRiderDelivery.serviceType === 'airport'
                      ? 'flight_takeoff'
                      : activeRiderDelivery.serviceType === 'shop'
                      ? 'shopping_bag'
                      : 'restaurant'}
                  </span>
                  <span>
                    {activeRiderDelivery.serviceType === 'airport'
                      ? activeRiderDelivery.airportDetails?.direction === 'airport-to-home'
                        ? 'Airport → Home'
                        : 'Home → Airport'
                      : activeRiderDelivery.serviceType === 'shop'
                      ? 'Store & Grocery'
                      : 'Food Delivery'}
                  </span>
                </span>
              </div>
              <span className="px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-md whitespace-nowrap">
                {activeRiderDelivery.statusBadge}
              </span>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
              <div className="flex items-start gap-gutter-sm">
                <span className="w-8 h-8 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    {activeRiderDelivery.serviceType === 'airport' ? 'flight_takeoff' : 'storefront'}
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    PICKUP
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {activeRiderDelivery.pickupName}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <span className="w-8 h-8 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-rounded filled text-[18px]"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    DROP-OFF
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {activeRiderDelivery.dropoffAddress}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  PAYOUT · {activeRiderDelivery.paymentType}
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                  {activeRiderDelivery.payoutSar.toFixed(2)} SAR
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {activeRiderDelivery.airportDetails?.scheduledTime ? 'SCHEDULED' : 'ETA'}
                </span>
                <span className="font-label text-label-lg text-light-on-primary-container whitespace-nowrap">
                  {activeRiderDelivery.airportDetails?.scheduledTime || activeRiderDelivery.etaText}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm">
              {activeRiderDelivery.customerWhatsapp && (
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `Opening WhatsApp chat with ${activeRiderDelivery.customerName} (${activeRiderDelivery.customerWhatsapp})`
                    )
                  }
                  className="min-h-[48px] px-gutter-lg bg-light-surface border border-brand-border-accent text-light-on-primary-container rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
                >
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate('rider-live-route')}
                className="flex-1 min-h-[48px] px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98] whitespace-nowrap"
              >
                <span>Open Live Route</span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </section>
        ) : (
          <section className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
            <span className="w-12 h-12 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center">
              <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                two_wheeler
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                No active delivery right now
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Check My Deliveries to accept incoming Food, Store, or Airport Pick &amp; Drop offers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('rider-deliveries')}
              className="min-h-[44px] px-gutter-xl bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs whitespace-nowrap active:scale-[0.97] hover:bg-light-secondary transition-all duration-state-change"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                two_wheeler
              </span>
              <span>View Deliveries</span>
            </button>
          </section>
        )}

        {/* 5. Multi-Service Incoming Queue Preview */}
        {pendingOffers.length > 0 && (
          <section aria-label="Incoming multi-service dispatch offers" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Incoming Dispatches ({pendingOffers.length})
              </h2>
              <button
                type="button"
                onClick={() => navigate('rider-deliveries')}
                className="min-h-[44px] px-gutter-sm font-label text-label-md text-light-on-primary-container inline-flex items-center gap-1 hover:underline whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  list_alt
                </span>
                <span>View All</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              {pendingOffers.map((offer) => (
                <article
                  key={offer.id}
                  className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm"
                >
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="px-gutter-sm py-0.5 bg-brand-peach text-light-on-primary-container rounded-full font-label text-label-sm inline-flex items-center gap-1 whitespace-nowrap">
                      <span className="material-symbols-rounded text-[14px]" aria-hidden="true">
                        {offer.serviceType === 'airport'
                          ? 'flight_takeoff'
                          : offer.serviceType === 'shop'
                          ? 'shopping_bag'
                          : 'restaurant'}
                      </span>
                      <span>
                        {offer.serviceType === 'airport'
                          ? offer.airportDetails?.direction === 'airport-to-home'
                            ? 'Airport → Home'
                            : 'Home → Airport'
                          : offer.serviceType === 'shop'
                          ? 'Store & Grocery'
                          : 'Food'}
                      </span>
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {offer.payoutSar.toFixed(2)} SAR
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {offer.pickupName}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant truncate">
                      → {offer.dropoffAddress}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('rider-deliveries')}
                    className="min-h-[40px] px-gutter-md bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded font-label text-label-md inline-flex items-center justify-center gap-1 hover:bg-brand-apricot transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                      arrow_forward
                    </span>
                    <span>Inspect Offer</span>
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
