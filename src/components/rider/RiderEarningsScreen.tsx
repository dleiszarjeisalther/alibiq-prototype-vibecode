import React from 'react';
import { useApp } from '../../context/AppContext';
import { RiderTopBar } from './RiderTopBar';

export const RiderEarningsScreen: React.FC = () => {
  const {
    availableBalanceSar,
    thisWeekEarningsSar,
    completedTripsCount,
    cashoutRequested,
    requestCashout,
    requestConfirm,
    payouts,
    navigate,
  } = useApp();

  const totalWeeklyTrips = completedTripsCount + 23;

  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <RiderTopBar />

      {/* 1. Page Title Header */}
      <header className="px-gutter-lg pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <span className="font-label text-label-sm uppercase text-light-on-primary-container">
              EARNINGS
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background">
              Rider Earnings
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate('rider-deliveries')}
            className="min-h-[44px] px-gutter-md bg-light-surface text-light-on-primary-container border border-brand-border-accent rounded font-label text-label-md inline-flex items-center justify-center gap-gutter-xs shrink-0 hover:bg-brand-peach transition-all duration-state-change whitespace-nowrap active:scale-[0.97]"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              history
            </span>
            <span>Delivery History</span>
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Review completed deliveries, earnings, and performance for your rider account.
        </p>
      </header>

      <main className="px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* 2. Hero Earnings Summary Card */}
        <section
          aria-labelledby="balance-label"
          className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span
              id="balance-label"
              className="font-label text-label-sm uppercase text-light-on-surface-variant"
            >
              AVAILABLE BALANCE
            </span>
            <p className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
              {availableBalanceSar.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              SAR
            </p>
          </div>

          {/* 3-Column Mini Stats */}
          <div className="grid grid-cols-3 gap-gutter-sm bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md">
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-label text-label-md text-light-on-surface-variant truncate">
                This Week
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums truncate">
                {thisWeekEarningsSar.toFixed(2)} SAR
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-label text-label-md text-light-on-surface-variant truncate">
                Trips
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {totalWeeklyTrips}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-label text-label-md text-light-on-surface-variant truncate">
                On-Time
              </span>
              <span className="font-mono text-mono-md text-success-text tabular-nums">98%</span>
            </div>
          </div>

          {/* Cash Out Balance CTA */}
          <button
            type="button"
            onClick={() =>
              requestConfirm({
                title: 'Confirm instant cash out?',
                description: `Transfer ${availableBalanceSar.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })} SAR from your rider wallet to your linked bank account?`,
                confirmLabel: 'Cash Out Now',
                confirmIcon: 'account_balance',
                icon: 'account_balance',
                tone: 'primary',
                onConfirm: () => requestCashout(),
              })
            }
            disabled={cashoutRequested}
            className={`w-full min-h-[48px] px-gutter-md sm:px-gutter-lg py-gutter-md rounded font-label text-label-md sm:text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change whitespace-nowrap ${
              cashoutRequested
                ? 'bg-success-bg text-success-text cursor-default'
                : 'bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98]'
            }`}
          >
            <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
              account_balance
            </span>
            <span className="truncate">
              {cashoutRequested
                ? `Payout Requested (${availableBalanceSar.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })} SAR)`
                : 'Cash Out Balance'}
            </span>
          </button>
        </section>

        {/* 3. Recent Trip Payouts Card */}
        <section
          aria-labelledby="payouts-heading"
          className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"
        >
          <header className="flex items-center justify-between gap-gutter-sm pb-gutter-xs">
            <h2 id="payouts-heading" className="font-headline text-headline-lg text-light-on-surface">
              Recent Payouts
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
              {payouts.length} entries
            </span>
          </header>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {payouts.map((entry) => (
              <div
                key={entry.id}
                className="py-gutter-md first:pt-gutter-xs last:pb-0 flex items-start justify-between gap-gutter-sm"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-title text-title-md text-light-on-surface text-balance">
                    {entry.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {entry.timestamp}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-gutter-xs shrink-0">
                  <span
                    className={`font-mono text-mono-md tabular-nums whitespace-nowrap ${
                      entry.isPositive ? 'text-success-text' : 'text-light-on-surface'
                    }`}
                  >
                    {entry.isPositive ? '+' : ''}
                    {entry.amountSar.toFixed(2)} SAR
                  </span>
                  <span
                    className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                      entry.statusLabel === 'Completed'
                        ? 'bg-success-bg text-success-text'
                        : 'bg-brand-apricot text-light-on-primary-container'
                    }`}
                  >
                    {entry.statusLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
