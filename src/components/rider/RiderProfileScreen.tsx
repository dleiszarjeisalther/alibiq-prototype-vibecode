import React from 'react';
import { useApp } from '../../context/AppContext';
import { RiderTopBar } from './RiderTopBar';

export const RiderProfileScreen: React.FC = () => {
  const {
    riderProfile,
    isRiderOnline,
    navigate,
    switchRolePortal,
    requestLogout,
  } = useApp();

  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <RiderTopBar backTo="rider-dashboard" backLabel="Back to Rider Dashboard" />

      <main className="px-gutter-lg pt-gutter-lg flex flex-col gap-gutter-lg">
        {/* 2. Page Title Header */}
        <section className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-light-on-primary-container">
            PROFILE
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background">
            Rider Profile
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Review the account and vehicle details used for delivery assignments.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start">
          {/* 3. Account Details Card */}
          <section
            aria-labelledby="account-details-heading"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"
          >
            <h2
              id="account-details-heading"
              className="font-headline text-headline-lg text-light-on-surface pb-gutter-xs"
            >
              Account Details
            </h2>

            <div className="flex flex-col divide-y divide-light-outline-variant">
              <div className="py-gutter-sm flex items-center justify-between gap-gutter-md min-w-0">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  Name
                </span>
                <span
                  title={riderProfile.name}
                  className="font-title text-title-md text-light-on-surface text-right truncate min-w-0"
                >
                  {riderProfile.name}
                </span>
              </div>

              <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  Email
                </span>
                <span className="font-body text-body-md text-light-on-surface text-right truncate">
                  {riderProfile.email}
                </span>
              </div>

              <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  Phone
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums text-right">
                  {riderProfile.phone}
                </span>
              </div>

              <div className="pt-gutter-sm flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  Status
                </span>
                <span
                  className={`font-label text-label-lg ${
                    isRiderOnline ? 'text-success-text' : 'text-light-on-surface-variant'
                  }`}
                >
                  {isRiderOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </section>

          {/* 4. Vehicle & KYC Card */}
          <section
            aria-labelledby="vehicle-heading"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 id="vehicle-heading" className="font-headline text-headline-lg text-light-on-surface">
                Vehicle &amp; Verification
              </h2>
              <button
                type="button"
                onClick={() => navigate('rider-verification')}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs shrink-0 whitespace-nowrap transition-opacity hover:opacity-90 active:scale-[0.97] ${
                  riderProfile.verificationStatus === 'verified'
                    ? 'bg-success-bg text-success-text'
                    : 'bg-brand-peach border border-brand-border-accent text-light-on-primary-container'
                }`}
              >
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  {riderProfile.verificationStatus === 'verified' ? 'verified' : 'pending_actions'}
                </span>
                <span>
                  {riderProfile.verificationStatus === 'verified'
                    ? 'Verified Partner ✓'
                    : 'Pending Admin Approval'}
                </span>
              </button>
            </header>

            <div className="flex flex-col divide-y divide-light-outline-variant">
              <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  National ID / Iqama
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums text-right">
                  {riderProfile.nationalId
                    ? `••••••${riderProfile.nationalId.slice(-4)}`
                    : '••••••3847'}
                </span>
              </div>

              <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  Type
                </span>
                <span className="font-title text-title-md text-light-on-surface text-right">
                  {riderProfile.vehicleType}
                </span>
              </div>

              <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  Plate
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums text-right">
                  {riderProfile.plateNumber}
                </span>
              </div>

              <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant shrink-0">
                  Rider ID
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums text-right">
                  {riderProfile.riderId}
                </span>
              </div>
            </div>

            {/* Tappable Quick Navigation Rows */}
            <nav
              aria-label="Rider quick links"
              className="flex flex-col divide-y divide-light-outline-variant border-t border-light-outline-variant"
            >
              <button
                type="button"
                onClick={() => navigate('rider-verification')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                  <span className="font-label text-label-lg truncate">
                    Driver Verification (6 Documents)
                  </span>
                </span>
                <span className="inline-flex items-center gap-gutter-xs shrink-0">
                  <span
                    className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${
                      riderProfile.verificationStatus === 'verified'
                        ? 'bg-success-bg text-success-text'
                        : 'bg-brand-peach text-light-on-primary-container'
                    }`}
                  >
                    {riderProfile.verificationStatus === 'verified' ? 'Verified' : 'Upload Docs'}
                  </span>
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('rider-dashboard')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    dashboard
                  </span>
                  <span className="font-label text-label-lg truncate">Dashboard</span>
                </span>
                <span
                  className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('rider-deliveries')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    two_wheeler
                  </span>
                  <span className="font-label text-label-lg truncate">Deliveries</span>
                </span>
                <span
                  className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('rider-earnings')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    account_balance_wallet
                  </span>
                  <span className="font-label text-label-lg truncate">Earnings</span>
                </span>
                <span
                  className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => switchRolePortal('customer')}
                className="min-h-[48px] flex items-center justify-between gap-gutter-md text-light-on-primary-container hover:opacity-80 transition-opacity duration-state-change text-left active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-gutter-md min-w-0">
                  <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
                    restaurant
                  </span>
                  <span className="font-label text-label-lg truncate">Switch to Customer App</span>
                </span>
                <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={requestLogout}
                className="min-h-[48px] flex items-center gap-gutter-md text-brand-red hover:opacity-80 transition-opacity duration-state-change text-left active:scale-[0.99]"
              >
                <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
                  logout
                </span>
                <span className="font-label text-label-lg">Log Out</span>
              </button>
            </nav>
          </section>
        </div>
      </main>
    </div>
  );
};
