import React, { useEffect } from 'react';
import { AnimatePresence, PanInfo, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';

export const MoreBottomSheet: React.FC = () => {
  const {
    role,
    isMoreSheetOpen,
    setIsMoreSheetOpen,
    activeScreen,
    navigate,
    switchRolePortal,
    setIsAccountSheetOpen,
    savedDishIds,
    unreadNotificationCount,
    riderProfile,
    isRiderOnline,
    toggleRiderOnline,
    riderDeliveries,
    activeRiderDelivery,
    showToast,
    requestLogout,
  } = useApp();

  useEffect(() => {
    if (!isMoreSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMoreSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMoreSheetOpen, setIsMoreSheetOpen]);

  const closeSheet = () => setIsMoreSheetOpen(false);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 75 || info.velocity.y > 420) {
      closeSheet();
    }
  };

  const isRiderPortal = activeScreen.startsWith('rider-') || role === 'rider';
  const riderActiveCount = riderDeliveries.filter(
    (d) => d.status === 'offer' || d.status === 'active'
  ).length;

  type SheetTile = {
    id: string;
    label: string;
    icon: string;
    isActive?: boolean;
    badge?: number;
    onClick: () => void;
  };

  const customerTiles: SheetTile[] = [
    {
      id: 'profile',
      label: 'Profile',
      icon: 'account_circle',
      onClick: () => {
        closeSheet();
        setIsAccountSheetOpen(true);
      },
    },
    {
      id: 'addresses',
      label: 'Addresses',
      icon: 'location_on',
      onClick: () => {
        closeSheet();
        setIsAccountSheetOpen(true);
      },
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings',
      isActive: activeScreen === 'settings',
      onClick: () => navigate('settings'),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: 'notifications',
      isActive: activeScreen === 'notifications',
      badge: unreadNotificationCount,
      onClick: () => navigate('notifications'),
    },
    {
      id: 'saved',
      label: 'Saved',
      icon: 'favorite',
      isActive: activeScreen === 'saved',
      badge: savedDishIds.length,
      onClick: () => navigate('saved'),
    },
    {
      id: 'tracking',
      label: 'Live Tracking',
      icon: 'two_wheeler',
      isActive: activeScreen === 'tracking',
      onClick: () => navigate('tracking'),
    },
    {
      id: 'help-support',
      label: 'Help & Support',
      icon: 'help',
      isActive: activeScreen === 'how-it-works',
      onClick: () => navigate('how-it-works'),
    },
    {
      id: 'about',
      label: 'About',
      icon: 'info',
      isActive: activeScreen === 'about',
      onClick: () => navigate('about'),
    },
  ];

  const riderTiles: SheetTile[] = [
    {
      id: 'rider-live-route',
      label: 'Live Route',
      icon: 'navigation',
      isActive: activeScreen === 'rider-live-route',
      badge: activeRiderDelivery ? 1 : 0,
      onClick: () => navigate('rider-live-route'),
    },
    {
      id: 'rider-profile',
      label: 'Profile',
      icon: 'account_circle',
      isActive: activeScreen === 'rider-profile',
      onClick: () => navigate('rider-profile'),
    },
    {
      id: 'rider-duty',
      label: isRiderOnline ? 'Go Offline' : 'Go Online',
      icon: isRiderOnline ? 'sensors' : 'sensors_off',
      isActive: isRiderOnline,
      onClick: () => {
        toggleRiderOnline();
        closeSheet();
      },
    },
    {
      id: 'rider-deliveries',
      label: 'Deliveries',
      icon: 'two_wheeler',
      isActive: activeScreen === 'rider-deliveries',
      badge: riderActiveCount,
      onClick: () => navigate('rider-deliveries'),
    },
    {
      id: 'rider-earnings',
      label: 'Earnings',
      icon: 'account_balance_wallet',
      isActive: activeScreen === 'rider-earnings',
      onClick: () => navigate('rider-earnings'),
    },
    {
      id: 'rider-verification',
      label: 'Verification',
      icon: 'verified_user',
      isActive: activeScreen === 'rider-verification',
      badge: riderProfile.verificationStatus === 'pending' ? 1 : 0,
      onClick: () => navigate('rider-verification'),
    },
    {
      id: 'rider-support',
      label: 'Dispatch Help',
      icon: 'support_agent',
      onClick: () => {
        closeSheet();
        showToast('24/7 Rider Dispatch Support: +966 11 555 0199');
      },
    },
    {
      id: 'switch-customer',
      label: 'Customer App',
      icon: 'restaurant',
      onClick: () => {
        closeSheet();
        switchRolePortal('customer');
      },
    },
  ];

  const tiles = isRiderPortal ? riderTiles : customerTiles;

  return (
    <AnimatePresence>
      {isMoreSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40"
          role="dialog"
          aria-modal="true"
          aria-labelledby="more-sheet-title"
        >
          {/* Dimmed backdrop sitting behind drawer & behind z-50 bottom nav */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeSheet}
            className="absolute inset-0 bg-light-on-background/35 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Clip container anchored cleanly above the 68px bottom navigation bar */}
          <div className="absolute inset-x-0 top-0 bottom-[68px] flex flex-col justify-end items-center overflow-hidden pointer-events-none">
            <motion.section
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 36, mass: 0.88 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 260 }}
              dragElastic={{ top: 0, bottom: 0.35 }}
              onDragEnd={handleDragEnd}
              className="pointer-events-auto w-full max-w-[430px] md:max-w-[540px] bg-light-surface rounded-t-xl border-t border-x border-light-outline-variant shadow-2xl px-gutter-md sm:px-gutter-lg pt-gutter-sm pb-gutter-lg flex flex-col gap-gutter-md touch-pan-x"
            >
              {/* Drag Handle */}
              <div className="flex justify-center pt-1 pb-0.5 cursor-grab active:cursor-grabbing">
                <div className="w-10 h-1 bg-light-outline-variant rounded-full" />
              </div>

              {/* Drawer Header */}
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2
                  id="more-sheet-title"
                  className="font-headline text-headline-lg text-light-on-surface"
                >
                  More
                </h2>
                <button
                  type="button"
                  onClick={closeSheet}
                  aria-label="Close More menu"
                  className="w-[44px] h-[44px] bg-light-surface-subtle border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach transition-all duration-state-change active:scale-[0.94] shrink-0"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              {/* 4-column × 2-row Icon Tile Grid */}
              <div className="grid grid-cols-4 gap-gutter-xs sm:gap-gutter-sm">
                {tiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={tile.onClick}
                    className={`min-h-[82px] px-1.5 py-2.5 rounded-md border flex flex-col items-center justify-center gap-1.5 transition-all duration-state-change active:scale-[0.95] min-w-0 ${
                      tile.isActive
                        ? 'bg-brand-peach border-brand-border-accent text-light-on-primary-container'
                        : 'bg-light-surface-subtle border-light-outline-variant text-light-on-surface hover:bg-brand-peach/70 hover:border-brand-border-accent'
                    }`}
                  >
                    <div className="relative inline-flex items-center justify-center">
                      <span
                        className={`w-10 h-10 rounded-full inline-flex items-center justify-center ${
                          tile.isActive
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-brand-peach text-light-on-primary-container'
                        }`}
                      >
                        <span
                          className={`material-symbols-rounded text-[20px] ${
                            tile.isActive ? 'filled' : ''
                          }`}
                          aria-hidden="true"
                        >
                          {tile.icon}
                        </span>
                      </span>
                      {typeof tile.badge === 'number' && tile.badge > 0 && (
                        <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] px-1 bg-light-primary text-light-on-primary rounded-full font-label text-[10px] font-semibold inline-flex items-center justify-center tabular-nums shadow-sm">
                          {tile.badge}
                        </span>
                      )}
                    </div>
                    <span className="font-label text-[11px] font-medium leading-tight text-center text-light-on-surface line-clamp-2 w-full">
                      {tile.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Full-width Log Out CTA */}
              <button
                type="button"
                onClick={requestLogout}
                className="w-full min-h-[48px] px-gutter-lg bg-light-surface-subtle border border-light-outline-variant hover:bg-brand-peach/60 hover:border-brand-border-accent rounded font-label text-label-lg text-brand-red inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
              >
                <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                  logout
                </span>
                <span>Log Out</span>
              </button>
            </motion.section>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
