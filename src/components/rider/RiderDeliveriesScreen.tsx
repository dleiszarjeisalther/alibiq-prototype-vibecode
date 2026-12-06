import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ServiceVertical } from '../../types/alabiq';
import { RiderTopBar } from './RiderTopBar';

export const RiderDeliveriesScreen: React.FC = () => {
  const {
    riderProfile,
    riderDeliveries,
    acceptDeliveryOffer,
    declineDeliveryOffer,
    completeRiderDelivery,
    requestConfirm,
    completedTripsCount,
    navigate,
    showToast,
  } = useApp();

  const [filterTab, setFilterTab] = useState<'active' | 'completed'>('active');
  const [verticalFilter, setVerticalFilter] = useState<'all' | ServiceVertical>('all');

  const filterByVertical = <T extends { serviceType: ServiceVertical }>(list: T[]) =>
    verticalFilter === 'all' ? list : list.filter((item) => item.serviceType === verticalFilter);

  const allActiveItems = riderDeliveries.filter(
    (d) => d.status === 'offer' || d.status === 'active'
  );
  const activeItems = filterByVertical(allActiveItems);
  const completedItems = filterByVertical(
    riderDeliveries.filter((d) => d.status === 'completed')
  );

  const verticalTabs: Array<{ id: 'all' | ServiceVertical; label: string; icon: string }> = [
    { id: 'all', label: 'All Services', icon: 'apps' },
    { id: 'food', label: 'Food', icon: 'restaurant' },
    { id: 'shop', label: 'Shop & Grocery', icon: 'shopping_bag' },
    { id: 'airport', label: 'Airport Rides', icon: 'flight_takeoff' },
  ];

  const getVerticalBadge = (
    serviceType: ServiceVertical,
    direction?: 'home-to-airport' | 'airport-to-home'
  ) => {
    if (serviceType === 'airport') {
      return {
        icon: 'flight_takeoff',
        label: direction === 'airport-to-home' ? 'Airport → Home' : 'Home → Airport',
      };
    }
    if (serviceType === 'shop') {
      return { icon: 'shopping_bag', label: 'Store & Grocery' };
    }
    return { icon: 'restaurant', label: 'Food Delivery' };
  };

  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <RiderTopBar />

      {/* 1. Page Title Header */}
      <header className="px-gutter-lg pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <span className="font-label text-label-sm uppercase text-light-on-primary-container">
            MULTI-SERVICE DISPATCH
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background">
            My Deliveries
          </h1>
        </div>

        {/* Pending KYC Guard */}
        {riderProfile.verificationStatus === 'pending' && (
          <div className="bg-brand-peach border border-brand-border-accent rounded-lg p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-rounded text-[20px] text-light-on-primary-container shrink-0" aria-hidden="true">
                verified_user
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                Admin approval required before accepting deliveries or airport rides.
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('rider-verification')}
              className="min-h-[40px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center gap-1 hover:bg-light-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                upload_file
              </span>
              <span>Verify Account</span>
            </button>
          </div>
        )}

        {/* Segmented Filter Tabs */}
        <div
          role="tablist"
          aria-label="Delivery status filter"
          className="grid grid-cols-2 gap-gutter-sm max-w-md"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filterTab === 'active'}
            onClick={() => setFilterTab('active')}
            className={`min-h-[44px] px-gutter-sm sm:px-gutter-md py-gutter-sm rounded-full font-label text-label-md sm:text-label-lg inline-flex items-center justify-center gap-1.5 transition-all duration-state-change whitespace-nowrap active:scale-[0.98] ${
              filterTab === 'active'
                ? 'bg-light-primary text-light-on-primary shadow-sm'
                : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-brand-peach'
            }`}
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              two_wheeler
            </span>
            <span>Active ({allActiveItems.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filterTab === 'completed'}
            onClick={() => setFilterTab('completed')}
            className={`min-h-[44px] px-gutter-sm sm:px-gutter-md py-gutter-sm rounded-full font-label text-label-md sm:text-label-lg inline-flex items-center justify-center gap-1.5 transition-all duration-state-change whitespace-nowrap active:scale-[0.98] ${
              filterTab === 'completed'
                ? 'bg-light-primary text-light-on-primary shadow-sm'
                : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-brand-peach'
            }`}
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              task_alt
            </span>
            <span>Completed ({completedTripsCount})</span>
          </button>
        </div>

        {/* Service Vertical Filter Chips */}
        <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-0.5">
          {verticalTabs.map((tab) => {
            const isSelected = verticalFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setVerticalFilter(tab.id)}
                className={`min-h-[40px] px-gutter-md rounded-full font-label text-label-md inline-flex items-center gap-1.5 border shrink-0 whitespace-nowrap transition-all duration-state-change active:scale-[0.97] ${
                  isSelected
                    ? 'bg-brand-peach border-brand-border-accent text-light-on-primary-container'
                    : 'bg-light-surface border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-subtle'
                }`}
              >
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="px-gutter-lg flex flex-col gap-gutter-md">
        {filterTab === 'active' && (
          <>
            {activeItems.length === 0 ? (
              <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                <span className="w-12 h-12 rounded-full bg-brand-peach text-light-on-primary-container inline-flex items-center justify-center">
                  <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                    check_circle
                  </span>
                </span>
                <p className="font-title text-title-md text-light-on-surface">
                  No matching active dispatches
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Stay online or switch service filters to inspect Food, Store, and Airport rides.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
                {activeItems.map((delivery) => {
                  const badge = getVerticalBadge(
                    delivery.serviceType,
                    delivery.airportDetails?.direction
                  );
                  const isAirport = delivery.serviceType === 'airport';

                  if (delivery.status === 'offer') {
                    return (
                      <article
                        key={delivery.id}
                        className="bg-brand-peach border border-brand-border-accent rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
                      >
                        <div className="flex flex-col gap-gutter-md">
                          <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
                            <div className="flex flex-col gap-gutter-xs min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                                  {delivery.statusBadge}
                                </span>
                                <span className="px-gutter-sm py-0.5 bg-light-surface border border-brand-border-accent rounded-full font-label text-label-sm text-light-on-primary-container inline-flex items-center gap-1 whitespace-nowrap">
                                  <span className="material-symbols-rounded text-[14px]" aria-hidden="true">
                                    {badge.icon}
                                  </span>
                                  <span>{badge.label}</span>
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="px-gutter-sm py-0.5 bg-light-surface border border-brand-border-accent rounded-full font-label text-label-sm text-light-on-surface tabular-nums whitespace-nowrap">
                                  {isAirport
                                    ? delivery.airportDetails?.scheduledTime || 'Scheduled Airport Ride'
                                    : `${delivery.itemCount} items`}
                                </span>
                                <span
                                  className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                                    delivery.paymentType === 'STC Pay Verified'
                                      ? 'bg-success-bg text-success-text'
                                      : 'bg-light-surface border border-brand-border-accent text-light-on-surface'
                                  }`}
                                >
                                  {delivery.paymentType}
                                </span>
                              </div>
                            </div>
                            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums shrink-0 whitespace-nowrap">
                              {delivery.payoutSar.toFixed(2)} SAR
                            </span>
                          </header>

                          <div className="flex flex-col gap-gutter-sm">
                            <div className="flex items-start gap-gutter-sm">
                              <span
                                className="material-symbols-rounded text-[20px] text-light-on-primary-container shrink-0 mt-0.5"
                                aria-hidden="true"
                              >
                                {isAirport ? 'flight_takeoff' : 'storefront'}
                              </span>
                              <div className="flex flex-col min-w-0">
                                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                                  {isAirport
                                    ? delivery.airportDetails?.direction === 'airport-to-home'
                                      ? 'TERMINAL PICKUP'
                                      : 'HOME PICKUP'
                                    : 'PICKUP'}
                                </span>
                                <span className="font-title text-title-md text-light-on-surface">
                                  {delivery.pickupName}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-start gap-gutter-sm">
                              <span
                                className="material-symbols-rounded filled text-[20px] text-light-on-primary-container shrink-0 mt-0.5"
                                aria-hidden="true"
                              >
                                location_on
                              </span>
                              <div className="flex flex-col min-w-0">
                                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                                  {isAirport ? 'PASSENGER DROP-OFF' : 'DROP-OFF'}
                                </span>
                                <span className="font-title text-title-md text-light-on-surface">
                                  {delivery.dropoffAddress}
                                </span>
                              </div>
                            </div>

                            {delivery.customerWhatsapp && (
                              <div className="flex flex-wrap items-center justify-between gap-gutter-sm bg-light-surface border border-brand-border-accent/60 rounded-md px-gutter-md py-gutter-xs">
                                <div className="flex items-center gap-gutter-xs min-w-0">
                                  <span className="material-symbols-rounded text-[18px] text-light-on-primary-container shrink-0" aria-hidden="true">
                                    person
                                  </span>
                                  <span className="font-label text-label-md text-light-on-surface truncate">
                                    {delivery.customerName}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    showToast(
                                      `Opening WhatsApp chat with ${delivery.customerName} (${delivery.customerWhatsapp})`
                                    )
                                  }
                                  className="min-h-[36px] px-gutter-sm bg-brand-peach text-light-on-primary-container rounded font-label text-label-sm inline-flex items-center gap-1 hover:bg-brand-apricot transition-colors whitespace-nowrap shrink-0"
                                >
                                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                                    chat
                                  </span>
                                  <span>WhatsApp</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        <footer className="flex flex-wrap sm:flex-nowrap gap-gutter-sm pt-gutter-xs">
                          <button
                            type="button"
                            onClick={() =>
                              requestConfirm({
                                title: isAirport ? 'Decline airport ride?' : 'Decline delivery offer?',
                                description: `Decline the ${delivery.payoutSar.toFixed(2)} SAR offer from ${delivery.pickupName} to ${delivery.dropoffAddress}?`,
                                confirmLabel: 'Decline Offer',
                                confirmIcon: 'close',
                                icon: 'cancel',
                                tone: 'danger',
                                onConfirm: () => declineDeliveryOffer(delivery.id),
                              })
                            }
                            className="flex-1 min-w-[116px] min-h-[48px] px-gutter-md bg-light-surface text-light-on-surface border border-light-outline-variant rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-light-surface-subtle transition-all duration-state-change whitespace-nowrap active:scale-[0.97]"
                          >
                            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                              close
                            </span>
                            <span>Decline</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => acceptDeliveryOffer(delivery.id)}
                            className="flex-1 min-w-[148px] min-h-[48px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary hover:text-light-on-secondary transition-all duration-state-change whitespace-nowrap active:scale-[0.97]"
                          >
                            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                              check
                            </span>
                            <span>{isAirport ? 'Accept Ride' : 'Accept Delivery'}</span>
                          </button>
                        </footer>
                      </article>
                    );
                  }

                  return (
                    <article
                      key={delivery.id}
                      className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-gutter-md">
                        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                              {delivery.orderCode}
                            </span>
                            <span className="px-gutter-sm py-0.5 bg-brand-peach text-light-on-primary-container rounded-full font-label text-label-sm inline-flex items-center gap-1 whitespace-nowrap">
                              <span className="material-symbols-rounded text-[14px]" aria-hidden="true">
                                {badge.icon}
                              </span>
                              <span>{badge.label}</span>
                            </span>
                          </div>
                          <span className="px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-md whitespace-nowrap">
                            {delivery.statusBadge}
                          </span>
                        </header>

                        <div className="flex flex-col gap-gutter-sm">
                          <div className="flex items-start gap-gutter-sm">
                            <span
                              className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              {isAirport ? 'flight_takeoff' : 'storefront'}
                            </span>
                            <div className="flex flex-col min-w-0">
                              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                                PICKUP
                              </span>
                              <span className="font-title text-title-md text-light-on-surface">
                                {delivery.pickupName}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-gutter-sm">
                            <span
                              className="material-symbols-rounded filled text-[20px] text-light-on-primary-container shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              location_on
                            </span>
                            <div className="flex flex-col min-w-0">
                              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                                DROP-OFF
                              </span>
                              <span className="font-title text-title-md text-light-on-surface">
                                {delivery.dropoffAddress}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-md text-light-on-surface-variant">
                            {delivery.paymentType}
                            {delivery.airportDetails?.scheduledTime
                              ? ` · ${delivery.airportDetails.scheduledTime}`
                              : ''}
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                            {delivery.payoutSar.toFixed(2)} SAR
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm">
                        {delivery.customerWhatsapp && (
                          <button
                            type="button"
                            onClick={() =>
                              showToast(
                                `Opening WhatsApp chat with ${delivery.customerName} (${delivery.customerWhatsapp})`
                              )
                            }
                            aria-label={`WhatsApp ${delivery.customerName}`}
                            className="min-h-[48px] px-gutter-md bg-light-surface border border-brand-border-accent text-light-on-primary-container rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change shrink-0 whitespace-nowrap active:scale-[0.97]"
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
                          className="min-w-[116px] flex-1 sm:flex-none min-h-[48px] px-gutter-md bg-light-surface border border-brand-border-accent text-light-on-primary-container rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change shrink-0 whitespace-nowrap active:scale-[0.97]"
                        >
                          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                            navigation
                          </span>
                          <span>Live Route</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            requestConfirm({
                              title: isAirport ? 'Confirm passenger drop-off?' : 'Confirm delivery handoff?',
                              description: `Mark ${delivery.orderCode} (${delivery.payoutSar.toFixed(2)} SAR) as completed for ${delivery.customerName}?`,
                              confirmLabel: 'Mark Completed',
                              confirmIcon: 'check_circle',
                              icon: 'check_circle',
                              tone: 'primary',
                              onConfirm: () => completeRiderDelivery(delivery.id),
                            })
                          }
                          className="min-w-[164px] flex-1 min-h-[48px] px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98] whitespace-nowrap"
                        >
                          <span>{isAirport ? 'Complete Ride' : 'Mark as Delivered'}</span>
                          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                            check
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Recent Completed Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
          {completedItems.map((item) => {
            const badge = getVerticalBadge(item.serviceType, item.airportDetails?.direction);
            return (
              <article
                key={item.id}
                className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="px-gutter-sm py-0.5 bg-light-surface-subtle border border-light-outline-variant rounded-full font-label text-label-sm text-light-on-surface-variant inline-flex items-center gap-1 self-start">
                    <span className="material-symbols-rounded text-[14px] text-light-primary" aria-hidden="true">
                      {badge.icon}
                    </span>
                    <span>{badge.label}</span>
                  </span>
                  <span className="font-title text-title-md text-light-on-surface text-balance">
                    {item.orderCode.replace('Order ', '')} · {item.pickupName} →{' '}
                    {item.dropoffAddress}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {item.completedAt || 'Delivered'}
                  </span>
                </div>
                <span className="font-mono text-mono-md text-success-text tabular-nums shrink-0 whitespace-nowrap">
                  +{item.payoutSar.toFixed(2)} SAR
                </span>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
};
