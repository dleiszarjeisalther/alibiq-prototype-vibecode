import React, { lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ScreenId } from '../types/alabiq';
import { LandingScreen } from './public/LandingScreen';
import { AboutAlabiqScreen } from './customer/AboutAlabiqScreen';
import { AccountBottomSheet } from './customer/AccountBottomSheet';
import { CartBottomSheet } from './customer/CartBottomSheet';
import { HowItWorksScreen } from './customer/HowItWorksScreen';
import { MoreBottomSheet } from './customer/MoreBottomSheet';
import { AlabiqLogo } from './ui/AlabiqLogo';
import { ConfirmDialog } from './ui/ConfirmDialog';

const LoginScreen = lazy(() =>
  import('./auth/LoginScreen').then((module) => ({ default: module.LoginScreen }))
);
const RegisterScreen = lazy(() =>
  import('./auth/RegisterScreen').then((module) => ({ default: module.RegisterScreen }))
);
const AirportBookingScreen = lazy(() =>
  import('./customer/AirportBookingScreen').then((module) => ({
    default: module.AirportBookingScreen,
  }))
);
const CheckoutScreen = lazy(() =>
  import('./customer/CheckoutScreen').then((module) => ({ default: module.CheckoutScreen }))
);
const CustomerDashboardScreen = lazy(() =>
  import('./customer/CustomerDashboardScreen').then((module) => ({
    default: module.CustomerDashboardScreen,
  }))
);
const LiveOrderTrackingScreen = lazy(() =>
  import('./customer/LiveOrderTrackingScreen').then((module) => ({
    default: module.LiveOrderTrackingScreen,
  }))
);
const NotificationsScreen = lazy(() =>
  import('./customer/NotificationsScreen').then((module) => ({
    default: module.NotificationsScreen,
  }))
);
const OrdersScreen = lazy(() =>
  import('./customer/OrdersScreen').then((module) => ({ default: module.OrdersScreen }))
);
const SavedScreen = lazy(() =>
  import('./customer/SavedScreen').then((module) => ({ default: module.SavedScreen }))
);
const SettingsScreen = lazy(() =>
  import('./customer/SettingsScreen').then((module) => ({ default: module.SettingsScreen }))
);
const StorefrontScreen = lazy(() =>
  import('./customer/StorefrontScreen').then((module) => ({ default: module.StorefrontScreen }))
);
const DriverVerificationScreen = lazy(() =>
  import('./rider/DriverVerificationScreen').then((module) => ({
    default: module.DriverVerificationScreen,
  }))
);
const RiderDashboardScreen = lazy(() =>
  import('./rider/RiderDashboardScreen').then((module) => ({
    default: module.RiderDashboardScreen,
  }))
);
const RiderDeliveriesScreen = lazy(() =>
  import('./rider/RiderDeliveriesScreen').then((module) => ({
    default: module.RiderDeliveriesScreen,
  }))
);
const RiderEarningsScreen = lazy(() =>
  import('./rider/RiderEarningsScreen').then((module) => ({
    default: module.RiderEarningsScreen,
  }))
);
const RiderLiveRouteScreen = lazy(() =>
  import('./rider/RiderLiveRouteScreen').then((module) => ({
    default: module.RiderLiveRouteScreen,
  }))
);
const RiderProfileScreen = lazy(() =>
  import('./rider/RiderProfileScreen').then((module) => ({
    default: module.RiderProfileScreen,
  }))
);

export const AppShell: React.FC = () => {
  const {
    role,
    activeScreen,
    navigate,
    switchRolePortal,
    customerProfile,
    riderProfile,
    totalCartItems,
    savedDishIds,
    unreadNotificationCount,
    orders,
    setActiveTrackingOrderId,
    setIsCartSheetOpen,
    setIsAccountSheetOpen,
    setIsMoreSheetOpen,
    isCartSheetOpen,
    isAccountSheetOpen,
    isMoreSheetOpen,
    riderDeliveries,
    activeRiderDelivery,
    requestLogout,
    toast,
  } = useApp();

  const isPublicScreen =
    activeScreen === 'landing' ||
    activeScreen === 'login' ||
    activeScreen === 'register' ||
    activeScreen === 'about' ||
    activeScreen === 'how-it-works';
  const isAuthScreen = activeScreen === 'login' || activeScreen === 'register';
  const isRiderScreen = activeScreen.startsWith('rider-');
  const activePortal = isRiderScreen ? 'rider' : role;

  const hideMobileTabBar =
    isAuthScreen ||
    activeScreen === 'checkout' ||
    activeScreen === 'tracking' ||
    activeScreen === 'airport-booking' ||
    activeScreen === 'rider-live-route';

  const riderActiveCount = riderDeliveries.filter(
    (d) => d.status === 'offer' || d.status === 'active'
  ).length;

  const activeOrdersCount = orders.filter((o) => o.stage !== 'Delivered').length;
  const liveCustomerOrder = orders.find((o) => o.stage !== 'Delivered') || null;
  const hasFloatingCartBarOnMobile = activeScreen === 'storefront' && totalCartItems > 0;
  const showMobileDynamicIsland =
    activePortal === 'customer' &&
    Boolean(liveCustomerOrder) &&
    !isAuthScreen &&
    activeScreen !== 'storefront' &&
    activeScreen !== 'tracking' &&
    activeScreen !== 'checkout' &&
    activeScreen !== 'airport-booking' &&
    !isCartSheetOpen &&
    !isAccountSheetOpen &&
    !isMoreSheetOpen;

  const showMobileRiderPill =
    activePortal === 'rider' &&
    Boolean(activeRiderDelivery) &&
    !isAuthScreen &&
    activeScreen !== 'rider-live-route' &&
    !isMoreSheetOpen;

  const isSecondaryCustomerRoute =
    activeScreen === 'saved' ||
    activeScreen === 'notifications' ||
    activeScreen === 'settings' ||
    activeScreen === 'how-it-works' ||
    activeScreen === 'about' ||
    activeScreen === 'airport-booking' ||
    isAccountSheetOpen;

  const activeCustomerTab: 'explore' | 'home' | 'orders' | 'more' =
    isMoreSheetOpen || isSecondaryCustomerRoute
      ? 'more'
      : activeScreen === 'orders' || activeScreen === 'tracking' || isCartSheetOpen
      ? 'orders'
      : activeScreen === 'dashboard'
      ? 'home'
      : 'explore';

  const isSecondaryRiderRoute =
    activeScreen === 'rider-profile' ||
    activeScreen === 'rider-live-route' ||
    activeScreen === 'rider-verification';

  const activeRiderTab: 'dashboard' | 'deliveries' | 'earnings' | 'more' =
    isMoreSheetOpen || isSecondaryRiderRoute
      ? 'more'
      : activeScreen === 'rider-deliveries'
      ? 'deliveries'
      : activeScreen === 'rider-earnings'
      ? 'earnings'
      : 'dashboard';

  const renderScreen = () => {
    switch (activeScreen) {
      case 'landing':
        return <LandingScreen />;
      case 'login':
        return <LoginScreen />;
      case 'register':
        return <RegisterScreen />;
      case 'storefront':
        return <StorefrontScreen />;
      case 'airport-booking':
        return <AirportBookingScreen />;
      case 'checkout':
        return <CheckoutScreen />;
      case 'tracking':
        return <LiveOrderTrackingScreen />;
      case 'dashboard':
        return <CustomerDashboardScreen />;
      case 'orders':
        return <OrdersScreen />;
      case 'saved':
        return <SavedScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'how-it-works':
        return <HowItWorksScreen />;
      case 'about':
        return <AboutAlabiqScreen />;
      case 'rider-dashboard':
        return <RiderDashboardScreen />;
      case 'rider-deliveries':
        return <RiderDeliveriesScreen />;
      case 'rider-live-route':
        return <RiderLiveRouteScreen />;
      case 'rider-earnings':
        return <RiderEarningsScreen />;
      case 'rider-profile':
        return <RiderProfileScreen />;
      case 'rider-verification':
        return <DriverVerificationScreen />;
      default:
        return <StorefrontScreen />;
    }
  };

  type DesktopNavItem = {
    label: string;
    icon: string;
    screen?: ScreenId;
    action?: () => void;
    badge?: number;
  };

  const customerPrimaryDesktopNav: DesktopNavItem[] = [
    { label: 'Explore', icon: 'restaurant', screen: 'storefront' },
    { label: 'Home', icon: 'home', screen: 'dashboard' },
    {
      label: 'Orders',
      icon: 'shopping_bag',
      screen: 'orders',
      badge: activeOrdersCount,
    },
  ];

  const customerSecondaryDesktopNav: DesktopNavItem[] = [
    {
      label: 'Airport Pick & Drop',
      icon: 'flight_takeoff',
      screen: 'airport-booking',
    },
    {
      label: 'Saved',
      icon: 'favorite',
      screen: 'saved',
      badge: savedDishIds.length,
    },
    { label: 'Live Tracking', icon: 'two_wheeler', screen: 'tracking' },
    {
      label: 'Profile & Addresses',
      icon: 'account_circle',
      action: () => setIsAccountSheetOpen(true),
    },
    {
      label: 'Notifications',
      icon: 'notifications',
      screen: 'notifications',
      badge: unreadNotificationCount,
    },
    { label: 'Settings', icon: 'settings', screen: 'settings' },
    { label: 'Help & Support', icon: 'help', screen: 'how-it-works' },
    { label: 'About', icon: 'info', screen: 'about' },
  ];

  const riderPrimaryDesktopNav: DesktopNavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', screen: 'rider-dashboard' },
    {
      label: 'My Deliveries',
      icon: 'two_wheeler',
      screen: 'rider-deliveries',
      badge: riderActiveCount,
    },
    { label: 'Earnings', icon: 'account_balance_wallet', screen: 'rider-earnings' },
  ];

  const riderSecondaryDesktopNav: DesktopNavItem[] = [
    {
      label: 'Live Route',
      icon: 'navigation',
      screen: 'rider-live-route',
      badge: activeRiderDelivery ? 1 : 0,
    },
    {
      label: 'Driver Verification',
      icon: 'verified_user',
      screen: 'rider-verification',
      badge: riderProfile.verificationStatus === 'pending' ? 1 : 0,
    },
    { label: 'Rider Profile', icon: 'account_circle', screen: 'rider-profile' },
    {
      label: 'Customer App',
      icon: 'restaurant',
      action: () => switchRolePortal('customer'),
    },
  ];

  const renderDesktopNavButton = (item: DesktopNavItem) => {
    const isActive = item.screen && activeScreen === item.screen;
    return (
      <button
        key={item.label}
        type="button"
        onClick={() => {
          if (item.action) item.action();
          else if (item.screen) navigate(item.screen);
        }}
        className={`min-h-[44px] px-gutter-md rounded-md font-label text-label-md flex items-center justify-between gap-gutter-sm transition-all duration-state-change text-left active:scale-[0.98] ${
          isActive
            ? 'bg-brand-peach text-light-on-primary-container border border-brand-border-accent'
            : 'text-light-on-surface-variant hover:bg-light-surface-subtle hover:text-light-on-surface'
        }`}
      >
        <span className="inline-flex items-center gap-gutter-sm min-w-0">
          <span
            className={`material-symbols-rounded text-[20px] shrink-0 ${
              isActive ? 'filled' : ''
            }`}
            aria-hidden="true"
          >
            {item.icon}
          </span>
          <span className="whitespace-nowrap truncate">{item.label}</span>
        </span>
        {typeof item.badge === 'number' && item.badge > 0 && (
          <span className="min-w-5 h-5 px-1.5 bg-light-primary text-light-on-primary rounded-full font-label text-label-sm inline-flex items-center justify-center tabular-nums shrink-0">
            {item.badge}
          </span>
        )}
      </button>
    );
  };

  if (isPublicScreen) {
    return (
      <MotionConfig reducedMotion="user">
        <div
          className={
            activeScreen === 'landing'
              ? 'min-h-screen bg-light-surface-storefront'
              : 'min-h-screen bg-light-background'
          }
        >
          <Suspense
            fallback={
              <div role="status" aria-live="polite" className="p-6 text-center">
                Loading Alabiq…
              </div>
            }
          >
            {renderScreen()}
          </Suspense>
          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                role="status"
                aria-live="polite"
                className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-32px)] px-gutter-lg py-gutter-sm rounded-full font-label text-label-md shadow-lg truncate ${
                  toast.tone === 'success'
                    ? 'bg-success-text text-light-surface'
                    : toast.tone === 'danger'
                    ? 'bg-brand-red text-light-surface'
                    : 'bg-brand-dark text-light-surface'
                }`}
              >
                {toast.text}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-light-background flex">
        {/* Desktop Left Navigation Sidebar (1024px+) */}
        <aside className="hidden lg:flex w-72 shrink-0 bg-light-surface border-r border-light-outline-variant p-gutter-lg flex-col justify-between sticky top-0 h-screen">
          <div className="flex flex-col gap-gutter-md overflow-y-auto pr-0.5">
            <div className="flex items-center justify-between">
              <AlabiqLogo
                onClick={() =>
                  navigate(activePortal === 'rider' ? 'rider-dashboard' : 'storefront')
                }
              />
            </div>

            {/* Portal Switcher */}
            <div className="bg-light-surface-input p-1 rounded-md grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => switchRolePortal('customer')}
                className={`min-h-[40px] px-gutter-sm rounded-sm font-label text-label-md inline-flex items-center justify-center gap-1.5 transition-all duration-state-change whitespace-nowrap active:scale-[0.98] ${
                  activePortal === 'customer'
                    ? 'bg-light-surface text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  person
                </span>
                <span>Customer</span>
              </button>
              <button
                type="button"
                onClick={() => switchRolePortal('rider')}
                className={`min-h-[40px] px-gutter-sm rounded-sm font-label text-label-md inline-flex items-center justify-center gap-1.5 transition-all duration-state-change whitespace-nowrap active:scale-[0.98] ${
                  activePortal === 'rider'
                    ? 'bg-light-surface text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  two_wheeler
                </span>
                <span>Rider</span>
              </button>
            </div>

            {/* Hierarchical Navigation List matching Mobile/Tablet routes */}
            {activePortal === 'customer' ? (
              <nav aria-label="Workspace navigation" className="flex flex-col gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  {customerPrimaryDesktopNav.map(renderDesktopNavButton)}
                </div>

                <div className="h-px bg-light-outline-variant my-1" />

                <span className="px-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  MORE
                </span>
                <div className="flex flex-col gap-1">
                  {customerSecondaryDesktopNav.map(renderDesktopNavButton)}
                </div>
              </nav>
            ) : (
              <nav aria-label="Rider navigation" className="flex flex-col gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  {riderPrimaryDesktopNav.map(renderDesktopNavButton)}
                </div>

                <div className="h-px bg-light-outline-variant my-1" />

                <span className="px-gutter-md font-label text-label-sm uppercase text-light-on-surface-variant">
                  MORE
                </span>
                <div className="flex flex-col gap-1">
                  {riderSecondaryDesktopNav.map(renderDesktopNavButton)}
                </div>
              </nav>
            )}
          </div>

          {/* Bottom User Profile & Log Out */}
          <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0 flex-1">
              <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-label text-label-md inline-flex items-center justify-center shrink-0">
                {activePortal === 'rider' ? riderProfile.initial : customerProfile.initial}
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span
                  title={activePortal === 'rider' ? riderProfile.name : customerProfile.name}
                  className="font-label text-label-md text-light-on-surface truncate"
                >
                  {activePortal === 'rider' ? riderProfile.shortName : customerProfile.shortName}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                  {activePortal === 'rider' ? riderProfile.email : customerProfile.email}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={requestLogout}
              aria-label="Log Out"
              className="w-[44px] h-[44px] rounded-full text-brand-red hover:bg-brand-peach inline-flex items-center justify-center shrink-0 active:scale-[0.94]"
            >
              <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                logout
              </span>
            </button>
          </div>
        </aside>

        {/* Main Content Container: Mobile/Tablet -> Desktop Multi-Column Workspace */}
        <div className="flex-1 min-w-0 flex justify-center">
          <div className="w-full max-w-[430px] md:max-w-3xl lg:max-w-6xl min-h-screen relative bg-light-background shadow-sm lg:shadow-none">
            <Suspense
              fallback={
                <div role="status" aria-live="polite" className="p-6 text-center">
                  Loading Alabiq…
                </div>
              }
            >
              {renderScreen()}
            </Suspense>

            {/* Mobile Floating Dynamic Island Live Activity Pill (Customer or Rider on < md viewports; desktop shows inline pill in TopBar) */}
            <AnimatePresence>
              {showMobileDynamicIsland && liveCustomerOrder && (
                <motion.button
                  key={liveCustomerOrder.id}
                  type="button"
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  onClick={() => {
                    setActiveTrackingOrderId(liveCustomerOrder.id);
                    navigate('tracking');
                  }}
                  className={`md:hidden ${
                    hasFloatingCartBarOnMobile ? 'bottom-[136px]' : 'bottom-[78px]'
                  } fixed left-1/2 -translate-x-1/2 z-30 min-h-[42px] max-w-[calc(100vw-32px)] px-gutter-md py-gutter-xs bg-brand-dark text-light-surface rounded-full shadow-xl flex items-center gap-gutter-sm hover:opacity-95 active:scale-[0.97] whitespace-nowrap`}
                >
                  <span
                    className="w-2 h-2 rounded-full bg-light-primary animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                  <span
                    className="material-symbols-rounded text-[18px] text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    two_wheeler
                  </span>
                  <span className="font-label text-label-md tabular-nums truncate">
                    {liveCustomerOrder.id} · {liveCustomerOrder.etaMins} mins
                  </span>
                  <span
                    className="material-symbols-rounded text-[16px] text-brand-border-accent shrink-0"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </motion.button>
              )}

              {showMobileRiderPill && activeRiderDelivery && (
                <motion.button
                  key={activeRiderDelivery.id}
                  type="button"
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  onClick={() => navigate('rider-live-route')}
                  className="md:hidden bottom-[78px] fixed left-1/2 -translate-x-1/2 z-30 min-h-[42px] max-w-[calc(100vw-32px)] px-gutter-md py-gutter-xs bg-brand-dark text-light-surface rounded-full shadow-xl flex items-center gap-gutter-sm hover:opacity-95 active:scale-[0.97] whitespace-nowrap"
                >
                  <span
                    className="w-2 h-2 rounded-full bg-light-primary animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                  <span
                    className="material-symbols-rounded text-[18px] text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    navigation
                  </span>
                  <span className="font-label text-label-md tabular-nums truncate">
                    {activeRiderDelivery.orderCode.replace('Order ', '')} ·{' '}
                    {activeRiderDelivery.etaText}
                  </span>
                  <span
                    className="material-symbols-rounded text-[16px] text-brand-border-accent shrink-0"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Mobile & Tablet 4-Tab Bottom Navigation Bar (z-50 so More stays interactive above scrim) */}
            {!hideMobileTabBar && (
              <nav
                aria-label={activePortal === 'rider' ? 'Rider tabs' : 'Primary tabs'}
                className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] md:max-w-[540px] h-[68px] z-50 bg-light-surface/95 backdrop-blur-md border-t md:border-x border-light-outline-variant md:rounded-t-2xl px-gutter-xs sm:px-gutter-sm shadow-lg"
              >
                {activePortal === 'customer' ? (
                  <div className="grid grid-cols-4 h-full items-stretch">
                    {/* Tab 1: Explore */}
                    <button
                      type="button"
                      onClick={() => navigate('storefront')}
                      aria-current={activeCustomerTab === 'explore' ? 'page' : undefined}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeCustomerTab === 'explore'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-rounded text-[22px] ${
                          activeCustomerTab === 'explore' ? 'filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        restaurant
                      </span>
                      <span className="font-label text-[11px] font-medium leading-none">
                        Explore
                      </span>
                      {activeCustomerTab === 'explore' && (
                        <motion.span
                          layoutId="customerTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {/* Tab 2: Home */}
                    <button
                      type="button"
                      onClick={() => navigate('dashboard')}
                      aria-current={activeCustomerTab === 'home' ? 'page' : undefined}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeCustomerTab === 'home'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-rounded text-[22px] ${
                          activeCustomerTab === 'home' ? 'filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        home
                      </span>
                      <span className="font-label text-[11px] font-medium leading-none">
                        Home
                      </span>
                      {activeCustomerTab === 'home' && (
                        <motion.span
                          layoutId="customerTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {/* Tab 3: Orders */}
                    <button
                      type="button"
                      onClick={() => navigate('orders')}
                      aria-current={activeCustomerTab === 'orders' ? 'page' : undefined}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeCustomerTab === 'orders'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <div className="relative inline-flex items-center justify-center">
                        <span
                          className={`material-symbols-rounded text-[22px] ${
                            activeCustomerTab === 'orders' ? 'filled' : ''
                          }`}
                          aria-hidden="true"
                        >
                          shopping_bag
                        </span>
                        {activeOrdersCount > 0 && (
                          <span
                            aria-label={`${activeOrdersCount} active ${
                              activeOrdersCount === 1 ? 'order' : 'orders'
                            }`}
                            className="absolute -top-1 -right-2.5 min-w-4 h-4 px-1 bg-light-primary text-light-on-primary rounded-full font-label text-label-sm inline-flex items-center justify-center tabular-nums ring-2 ring-light-surface"
                          >
                            {activeOrdersCount}
                          </span>
                        )}
                      </div>
                      <span className="font-label text-[11px] font-medium leading-none">
                        Orders
                      </span>
                      {activeCustomerTab === 'orders' && (
                        <motion.span
                          layoutId="customerTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {/* Tab 4: More (morphs ••• <-> ✕ when More sheet is open) */}
                    <button
                      type="button"
                      onClick={() => setIsMoreSheetOpen(!isMoreSheetOpen)}
                      aria-expanded={isMoreSheetOpen}
                      aria-label={isMoreSheetOpen ? 'Close More menu' : 'Open More menu'}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeCustomerTab === 'more'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isMoreSheetOpen ? (
                          <motion.span
                            key="close-icon"
                            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                            transition={{ duration: 0.16 }}
                            className="material-symbols-rounded text-[22px]"
                            aria-hidden="true"
                          >
                            close
                          </motion.span>
                        ) : (
                          <motion.span
                            key="more-icon"
                            initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                            transition={{ duration: 0.16 }}
                            className="material-symbols-rounded text-[22px]"
                            aria-hidden="true"
                          >
                            more_horiz
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <span className="font-label text-[11px] font-medium leading-none">
                        More
                      </span>
                      {activeCustomerTab === 'more' && (
                        <motion.span
                          layoutId="customerTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-4 h-full items-stretch">
                    {/* Tab 1: Dashboard */}
                    <button
                      type="button"
                      onClick={() => navigate('rider-dashboard')}
                      aria-current={activeRiderTab === 'dashboard' ? 'page' : undefined}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeRiderTab === 'dashboard'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-rounded text-[22px] ${
                          activeRiderTab === 'dashboard' ? 'filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        dashboard
                      </span>
                      <span className="font-label text-[11px] font-medium leading-none">
                        Dashboard
                      </span>
                      {activeRiderTab === 'dashboard' && (
                        <motion.span
                          layoutId="riderTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {/* Tab 2: Deliveries */}
                    <button
                      type="button"
                      onClick={() => navigate('rider-deliveries')}
                      aria-current={activeRiderTab === 'deliveries' ? 'page' : undefined}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeRiderTab === 'deliveries'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <div className="relative inline-flex items-center justify-center">
                        <span
                          className={`material-symbols-rounded text-[22px] ${
                            activeRiderTab === 'deliveries' ? 'filled' : ''
                          }`}
                          aria-hidden="true"
                        >
                          two_wheeler
                        </span>
                        {riderActiveCount > 0 && (
                          <span
                            aria-label={`${riderActiveCount} active ${
                              riderActiveCount === 1 ? 'delivery' : 'deliveries'
                            }`}
                            className="absolute -top-1 -right-2.5 min-w-4 h-4 px-1 bg-light-primary text-light-on-primary rounded-full font-label text-label-sm inline-flex items-center justify-center tabular-nums ring-2 ring-light-surface"
                          >
                            {riderActiveCount}
                          </span>
                        )}
                      </div>
                      <span className="font-label text-[11px] font-medium leading-none">
                        Deliveries
                      </span>
                      {activeRiderTab === 'deliveries' && (
                        <motion.span
                          layoutId="riderTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {/* Tab 3: Earnings */}
                    <button
                      type="button"
                      onClick={() => navigate('rider-earnings')}
                      aria-current={activeRiderTab === 'earnings' ? 'page' : undefined}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeRiderTab === 'earnings'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-rounded text-[22px] ${
                          activeRiderTab === 'earnings' ? 'filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        account_balance_wallet
                      </span>
                      <span className="font-label text-[11px] font-medium leading-none">
                        Earnings
                      </span>
                      {activeRiderTab === 'earnings' && (
                        <motion.span
                          layoutId="riderTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {/* Tab 4: More (morphs ••• <-> ✕ when More sheet is open) */}
                    <button
                      type="button"
                      onClick={() => setIsMoreSheetOpen(!isMoreSheetOpen)}
                      aria-expanded={isMoreSheetOpen}
                      aria-label={isMoreSheetOpen ? 'Close More menu' : 'Open More menu'}
                      className={`relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 rounded-md my-1 mx-0.5 transition-all duration-state-change active:scale-[0.94] whitespace-nowrap ${
                        activeRiderTab === 'more'
                          ? 'text-light-on-primary-container bg-brand-peach/65'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isMoreSheetOpen ? (
                          <motion.span
                            key="rider-close-icon"
                            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                            transition={{ duration: 0.16 }}
                            className="material-symbols-rounded text-[22px]"
                            aria-hidden="true"
                          >
                            close
                          </motion.span>
                        ) : (
                          <motion.span
                            key="rider-more-icon"
                            initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                            transition={{ duration: 0.16 }}
                            className="material-symbols-rounded text-[22px]"
                            aria-hidden="true"
                          >
                            more_horiz
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <span className="font-label text-[11px] font-medium leading-none">
                        More
                      </span>
                      {activeRiderTab === 'more' && (
                        <motion.span
                          layoutId="riderTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute bottom-0.5 w-7 h-[3px] rounded-full bg-light-primary"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </div>
                )}
              </nav>
            )}
          </div>
        </div>

        {/* Modal Bottom Sheets, More Drawer & Confirmation Dialog */}
        <MoreBottomSheet />
        <CartBottomSheet />
        <AccountBottomSheet />
        <ConfirmDialog />

        {/* Accessible Spring Toast Feedback */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              role="status"
              aria-live="polite"
              className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-32px)] px-gutter-lg py-gutter-sm rounded-full font-label text-label-md shadow-lg truncate ${
                toast.tone === 'success'
                  ? 'bg-success-text text-light-surface'
                  : toast.tone === 'danger'
                  ? 'bg-brand-red text-light-surface'
                  : 'bg-brand-dark text-light-surface'
              }`}
            >
              {toast.text}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};
