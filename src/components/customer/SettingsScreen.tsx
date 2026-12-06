import React from 'react';
import { useApp } from '../../context/AppContext';
import { CustomerSettings } from '../../types/alabiq';
import { CustomerTopBar } from './CustomerTopBar';

export const SettingsScreen: React.FC = () => {
  const {
    customerSettings,
    toggleCustomerSetting,
    setIsAccountSheetOpen,
    switchRolePortal,
    requestLogout,
  } = useApp();

  const preferenceRows: Array<{
    key: keyof CustomerSettings;
    title: string;
    desc: string;
  }> = [
    {
      key: 'orderUpdates',
      title: 'Live order status updates',
      desc: 'Receive real-time kitchen prep and pickup notifications.',
    },
    {
      key: 'riderArrivalPush',
      title: 'Rider arrival alerts',
      desc: 'Get notified when your courier is within 500 meters.',
    },
    {
      key: 'contactlessDropoff',
      title: 'Contactless doorstep drop-off',
      desc: 'Request riders to leave orders at your building lobby or door.',
    },
    {
      key: 'promoAlerts',
      title: 'Neighborhood dining offers',
      desc: 'Occasional free delivery alerts from nearby kitchens.',
    },
  ];

  return (
    <div className="min-h-full bg-light-background pb-32 lg:pb-10">
      <CustomerTopBar backTo="dashboard" backLabel="Back to Home" />

      <main className="px-gutter-lg pt-gutter-lg max-w-2xl mx-auto flex flex-col gap-gutter-lg">
        <section className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-light-on-primary-container">
            PREFERENCES
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface">
            Settings
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Customize delivery alerts, drop-off defaults, and portal preferences.
          </p>
        </section>

        {/* Toggle Preferences Card */}
        <section
          aria-label="Delivery and alert preferences"
          className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col divide-y divide-light-outline-variant"
        >
          {preferenceRows.map((row) => {
            const enabled = customerSettings[row.key];
            return (
              <div
                key={row.key}
                className="py-gutter-md first:pt-0 last:pb-0 flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-title text-title-md text-light-on-surface">
                    {row.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {row.desc}
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-label={row.title}
                  onClick={() => toggleCustomerSetting(row.key)}
                  className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors duration-state-change shrink-0 ${
                    enabled ? 'bg-light-primary justify-end' : 'bg-light-outline justify-start'
                  }`}
                >
                  <span className="w-5 h-5 bg-light-surface rounded-full shadow-sm inline-flex items-center justify-center">
                    <span
                      className={`material-symbols-rounded text-[13px] ${
                        enabled ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {enabled ? 'check' : 'close'}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </section>

        {/* Account & Portal Actions */}
        <section
          aria-label="Account shortcuts"
          className="bg-light-surface border border-light-outline-variant rounded-lg px-gutter-lg py-gutter-xs shadow-sm flex flex-col divide-y divide-light-outline-variant"
        >
          <button
            type="button"
            onClick={() => setIsAccountSheetOpen(true)}
            className="min-h-[52px] flex items-center justify-between gap-gutter-md text-light-on-surface hover:text-light-on-primary-container transition-colors text-left active:scale-[0.99]"
          >
            <span className="inline-flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-rounded text-[20px] text-light-on-primary-container shrink-0" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-lg truncate">Manage Profile &amp; Addresses</span>
            </span>
            <span className="material-symbols-rounded text-[20px] text-light-on-surface-variant shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => switchRolePortal('rider')}
            className="min-h-[52px] flex items-center justify-between gap-gutter-md text-light-on-primary-container hover:opacity-85 transition-opacity text-left active:scale-[0.99]"
          >
            <span className="inline-flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
                two_wheeler
              </span>
              <span className="font-label text-label-lg truncate">Switch to Rider Portal</span>
            </span>
            <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={requestLogout}
            className="min-h-[52px] flex items-center gap-gutter-sm text-brand-red hover:opacity-85 transition-opacity text-left active:scale-[0.99]"
          >
            <span className="material-symbols-rounded text-[20px] shrink-0" aria-hidden="true">
              logout
            </span>
            <span className="font-label text-label-lg">Log Out</span>
          </button>
        </section>
      </main>
    </div>
  );
};
