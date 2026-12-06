import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlabiqLogo } from '../ui/AlabiqLogo';

interface CustomerTopBarProps {
  backTo?: 'dashboard' | 'storefront' | 'orders';
  backLabel?: string;
}

export const CustomerTopBar: React.FC<CustomerTopBarProps> = ({
  backTo,
  backLabel = 'Back',
}) => {
  const {
    activeScreen,
    unreadNotificationCount,
    defaultAddress,
    navigate,
    setIsCartSheetOpen,
    setIsAccountSheetOpen,
    totalCartItems,
    searchQuery,
    setSearchQuery,
    setActiveVertical,
    soundAlertsEnabled,
    toggleSoundAlerts,
  } = useApp();

  const isExploreScreen = activeScreen === 'storefront';

  const handleOrderNow = () => {
    setActiveVertical('food');
    if (isExploreScreen) {
      document.getElementById('restaurants-section')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('storefront');
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (!isExploreScreen && value.trim().length > 0) {
      navigate('storefront');
    }
  };

  const handleSearchSubmit = () => {
    const q = searchQuery.trim().toLowerCase();
    if (q.includes('airport') || q.includes('terminal') || q.includes('kkia')) {
      navigate('airport-booking');
    } else if (!isExploreScreen) {
      navigate('storefront');
    }
  };

  return (
    <header className="sticky top-0 z-20 h-[62px] bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant/70 px-gutter-md sm:px-gutter-lg flex items-center justify-between gap-gutter-xs sm:gap-gutter-sm">
      {/* Left: Optional Back + Logo + Delivery Address */}
      <div className="flex items-center gap-gutter-xs shrink-0 min-w-0">
        {backTo && (
          <button
            type="button"
            onClick={() => navigate(backTo)}
            aria-label={backLabel}
            className="w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] shrink-0 bg-light-surface border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change active:scale-[0.94]"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
          </button>
        )}

        <div className="lg:hidden shrink-0">
          <AlabiqLogo
            onClick={() => navigate('storefront')}
            className="max-w-[94px] sm:max-w-[116px]"
          />
        </div>

        <button
          type="button"
          onClick={() => setIsAccountSheetOpen(true)}
          aria-label="Manage delivery address"
          className="h-[36px] sm:h-[40px] px-2.5 sm:px-gutter-md bg-brand-peach border border-brand-border-accent rounded-full font-label text-[12px] sm:text-label-md text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-apricot transition-all duration-state-change active:scale-[0.97] whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-rounded filled text-[16px] shrink-0" aria-hidden="true">
            location_on
          </span>
          <span className="max-w-[96px] truncate">
            <span className="hidden sm:inline">Deliver to </span>
            {defaultAddress?.label ?? 'Choose address'}
          </span>
        </button>
      </div>

      {/* Center: Desktop / Tablet Global Search Bar */}
      <div className="hidden md:flex flex-1 min-w-[140px] max-w-md items-center relative">
        <span
          className="material-symbols-rounded text-[19px] text-light-on-surface-variant absolute left-3 pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearchSubmit();
          }}
          enterKeyHint="search"
          aria-label="Search restaurants, stores, or airport terminal"
          placeholder="Search restaurants, stores, or airport terminal..."
          className="w-full h-[40px] pl-9 pr-9 bg-light-background/85 hover:bg-light-background border border-light-outline-variant rounded-full font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:bg-light-surface focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
        />
        {searchQuery.length > 0 && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="absolute right-1.5 w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-outline-variant/40 transition-all active:scale-[0.92]"
          >
            <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        )}
      </div>

      {/* Right Action Cluster: Dual CTAs + Sound Toggle + Cart + Bell */}
      <div className="flex items-center gap-1 sm:gap-gutter-xs shrink-0">
        {/* Dual Action Buttons (Desktop / Tablet) */}
        <button
          type="button"
          onClick={handleOrderNow}
          className="hidden md:inline-flex h-[40px] px-gutter-md bg-light-primary text-light-on-primary rounded-full shadow-sm font-label text-label-md items-center justify-center gap-1 transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.96] whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-rounded text-[17px]" aria-hidden="true">
            restaurant_menu
          </span>
          <span>Order Now</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('airport-booking')}
          className={`hidden md:inline-flex h-[40px] px-gutter-md rounded-full border font-label text-label-md items-center justify-center gap-1 transition-all duration-state-change active:scale-[0.96] whitespace-nowrap shrink-0 ${
            activeScreen === 'airport-booking'
              ? 'bg-brand-dark text-light-surface border-brand-dark'
              : 'bg-light-surface text-light-on-surface border-brand-border-accent hover:bg-brand-peach'
          }`}
        >
          <span className="material-symbols-rounded text-[17px] text-light-primary" aria-hidden="true">
            flight_takeoff
          </span>
          <span>Book a Ride</span>
        </button>

        {/* Sound Alert Toggle */}
        <button
          type="button"
          onClick={toggleSoundAlerts}
          aria-pressed={soundAlertsEnabled}
          aria-label={soundAlertsEnabled ? 'Mute sound alerts' : 'Enable sound alerts'}
          title={soundAlertsEnabled ? 'Sound alerts on' : 'Sound alerts muted'}
          className={`w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center transition-all duration-state-change active:scale-[0.94] shrink-0 ${
            soundAlertsEnabled
              ? 'text-light-on-primary-container bg-brand-peach/70 hover:bg-brand-apricot'
              : 'text-light-on-surface-variant hover:bg-light-surface-subtle'
          }`}
        >
          <span className="material-symbols-rounded text-[21px]" aria-hidden="true">
            {soundAlertsEnabled ? 'volume_up' : 'volume_off'}
          </span>
        </button>

        {/* Cart Icon with Live Item Count */}
        <button
          type="button"
          onClick={() => setIsCartSheetOpen(true)}
          aria-label={`Shopping cart (${totalCartItems} items)`}
          className="relative w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach/70 transition-all duration-state-change active:scale-[0.94] shrink-0"
        >
          <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
            shopping_cart
          </span>
          {totalCartItems > 0 && (
            <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 bg-light-primary text-light-on-primary rounded-full font-label text-[11px] font-bold inline-flex items-center justify-center tabular-nums ring-2 ring-light-surface">
              {totalCartItems}
            </span>
          )}
        </button>

        {/* Notification Bell */}
        <button
          type="button"
          onClick={() => navigate('notifications')}
          aria-label={
            unreadNotificationCount > 0
              ? `Notifications (${unreadNotificationCount} unread)`
              : 'Notifications'
          }
          className={`relative w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center transition-all duration-state-change active:scale-[0.94] shrink-0 ${
            activeScreen === 'notifications'
              ? 'bg-brand-peach text-light-on-primary-container'
              : 'text-light-on-surface hover:bg-brand-peach/70'
          }`}
        >
          <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
            notifications
          </span>
          {unreadNotificationCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-brand-red ring-2 ring-light-surface"
            />
          )}
        </button>
      </div>
    </header>
  );
};
