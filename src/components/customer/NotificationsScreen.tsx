import React from 'react';
import { useApp } from '../../context/AppContext';
import { CustomerTopBar } from './CustomerTopBar';

export const NotificationsScreen: React.FC = () => {
  const {
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
    navigate,
  } = useApp();

  return (
    <div className="min-h-full bg-light-background pb-32 lg:pb-10">
      <CustomerTopBar backTo="dashboard" backLabel="Back to Home" />

      <main className="px-gutter-lg pt-gutter-lg max-w-2xl mx-auto flex flex-col gap-gutter-lg">
        <section className="flex flex-wrap items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <span className="font-label text-label-sm uppercase text-light-on-primary-container">
              UPDATES
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface">
              Notifications
            </h1>
          </div>

          {unreadNotificationCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="min-h-[44px] px-gutter-md bg-light-surface border border-brand-border-accent text-light-on-primary-container rounded font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                done_all
              </span>
              <span>Mark all read</span>
            </button>
          )}
        </section>

        <section
          aria-label="Notification list"
          className="flex flex-col gap-gutter-sm"
        >
          {notifications.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                markNotificationRead(item.id);
                if (item.targetScreen) navigate(item.targetScreen);
              }}
              className={`w-full text-left rounded-lg border p-gutter-lg shadow-sm flex items-start gap-gutter-md transition-all duration-state-change active:scale-[0.99] ${
                item.unread
                  ? 'bg-brand-peach/70 border-brand-border-accent'
                  : 'bg-light-surface border-light-outline-variant hover:bg-light-surface-subtle'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${
                  item.unread
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-brand-peach text-light-on-primary-container'
                }`}
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  {item.icon}
                </span>
              </span>

              <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <h2 className="font-title text-title-md text-light-on-surface text-balance">
                    {item.title}
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap shrink-0">
                    {item.time}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.body}
                </p>
              </div>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
};
