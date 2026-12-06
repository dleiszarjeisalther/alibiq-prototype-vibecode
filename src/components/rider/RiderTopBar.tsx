import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlabiqLogo } from '../ui/AlabiqLogo';

interface RiderTopBarProps {
  backTo?: 'rider-dashboard' | 'rider-deliveries' | 'rider-earnings' | 'rider-profile';
  backLabel?: string;
}

export const RiderTopBar: React.FC<RiderTopBarProps> = ({
  backTo,
  backLabel = 'Back',
}) => {
  const {
    activeScreen,
    riderProfile,
    isRiderOnline,
    toggleRiderOnline,
    activeRiderDelivery,
    navigate,
  } = useApp();

  const isProfileScreen = activeScreen === 'rider-profile';

  return (
    <header className="sticky top-0 z-20 h-[62px] bg-light-surface/90 backdrop-blur-md border-b border-light-outline-variant/70 px-gutter-lg flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
      <div className="flex items-center gap-gutter-xs shrink-0">
        {backTo && (
          <button
            type="button"
            onClick={() => navigate(backTo)}
            aria-label={backLabel}
            className="w-[44px] h-[44px] shrink-0 bg-light-surface border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change active:scale-[0.94]"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
          </button>
        )}

        <div className="lg:hidden shrink-0">
          <AlabiqLogo
            onClick={() => navigate('rider-dashboard')}
            className="max-w-[104px] sm:max-w-[128px]"
          />
        </div>
      </div>

      {/* Right Action Cluster: Live Delivery Pill (Desktop/Tablet) + Online Duty Toggle + Rider Profile */}
      <div className="flex items-center justify-end gap-gutter-xs sm:gap-gutter-sm flex-1 min-w-0">
        {activeRiderDelivery && (
          <button
            type="button"
            onClick={() => navigate('rider-live-route')}
            aria-label={`Open live route for ${activeRiderDelivery.orderCode}, ETA ${activeRiderDelivery.etaText}`}
            className="hidden md:inline-flex h-[40px] px-gutter-md bg-brand-dark text-light-surface rounded-full shadow-sm items-center gap-1.5 hover:opacity-95 transition-all duration-state-change active:scale-[0.97] whitespace-nowrap shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full bg-light-primary animate-pulse shrink-0"
              aria-hidden="true"
            />
            <span
              className="material-symbols-rounded text-[17px] text-light-primary shrink-0"
              aria-hidden="true"
            >
              navigation
            </span>
            <span className="font-label text-label-md tabular-nums">
              {activeRiderDelivery.orderCode.replace('Order ', '')} · {activeRiderDelivery.etaText}
            </span>
            <span
              className="material-symbols-rounded text-[16px] text-brand-border-accent shrink-0"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>
        )}

        <button
          type="button"
          aria-pressed={isRiderOnline}
          onClick={toggleRiderOnline}
          className={`min-h-[40px] sm:min-h-[44px] px-gutter-sm sm:px-gutter-md py-1.5 rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs transition-all duration-state-change whitespace-nowrap shrink-0 active:scale-[0.96] ${
            isRiderOnline
              ? 'bg-success-bg text-success-text'
              : 'bg-light-surface-input text-light-on-surface-variant'
          }`}
        >
          <span className="material-symbols-rounded text-[16px] shrink-0" aria-hidden="true">
            {isRiderOnline ? 'sensors' : 'sensors_off'}
          </span>
          <span>{isRiderOnline ? 'Online' : 'Offline'}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('rider-profile')}
          title={riderProfile.name}
          aria-label={`Rider profile (${riderProfile.name})`}
          aria-current={isProfileScreen ? 'page' : undefined}
          className={`inline-flex items-center gap-gutter-xs border rounded-full pl-1 pr-gutter-sm sm:pr-gutter-md py-1 min-h-[40px] sm:min-h-[44px] transition-all duration-state-change active:scale-[0.97] min-w-0 max-w-[132px] sm:max-w-[190px] lg:max-w-[220px] ${
            isProfileScreen
              ? 'bg-brand-peach border-brand-orange text-light-on-primary-container'
              : 'bg-light-surface border-brand-border-accent text-light-on-surface hover:bg-brand-peach'
          }`}
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-light-primary text-light-on-primary font-label text-label-md inline-flex items-center justify-center shrink-0">
            {riderProfile.initial}
          </span>
          <span className="font-label text-label-md truncate min-w-0">
            {riderProfile.shortName}
          </span>
          <span
            className="material-symbols-rounded text-[16px] text-light-on-primary-container shrink-0"
            aria-hidden="true"
          >
            chevron_right
          </span>
        </button>
      </div>
    </header>
  );
};
