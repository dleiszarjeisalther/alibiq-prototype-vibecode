import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AIRPORT_FARE } from '../../data/mockData';
import { AlabiqLogo } from '../ui/AlabiqLogo';
import { DishImage } from '../ui/DishImage';
import { AboutContent } from './AboutContent';
import { HowItWorksContent } from './HowItWorksContent';

type LegalModalType =
  | 'terms'
  | 'privacy'
  | 'cookies'
  | 'careers'
  | 'press'
  | 'help'
  | 'contact'
  | 'faq'
  | null;

const NAV_LINKS = [
  { id: 'menu', label: 'Menu' },
  { id: 'how-it-works', label: 'How it Works' },
  { id: 'about', label: 'About' },
];

const SAMPLE_DRIVER_JOBS = [
  {
    id: 'air-4830',
    category: 'Airport Transfer',
    route: 'Home → Airport',
    meta: 'Fixed transfer · STC Pay verified',
    payout: '85.00 SAR',
    icon: 'flight_takeoff',
  },
  {
    id: 'alb-4825',
    category: 'Food Delivery',
    route: 'Restaurant → Customer',
    meta: '2.1 km pickup · 12 mins est.',
    payout: '24.00 SAR',
    icon: 'restaurant',
  },
  {
    id: 'shp-4828',
    category: 'Express Store',
    route: 'Local store → Customer',
    meta: '4 items · 1.4 km pickup',
    payout: '22.00 SAR',
    icon: 'shopping_basket',
  },
];

type FooterLink = {
  label: string;
  onClick: () => void;
};

const FooterLinkColumn: React.FC<{ title: string; links: FooterLink[] }> = ({
  title,
  links,
}) => (
  <nav aria-label={title} className="flex flex-col gap-3">
    <h2 className="font-title text-title-sm font-semibold text-light-on-surface">{title}</h2>
    <ul className="flex flex-col items-start gap-2">
      {links.map((link) => (
        <li key={link.label}>
          <button
            type="button"
            onClick={link.onClick}
            className="min-h-[28px] font-body text-[14px] text-light-on-surface-variant hover:text-light-on-primary-container hover:underline text-left"
          >
            {link.label}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);

export const LandingScreen: React.FC = () => {
  const {
    navigate,
    openRegistration,
    setActiveVertical,
    setIsCartSheetOpen,
    switchRolePortal,
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const enterCustomerVertical = (vertical: 'all' | 'food' | 'shop', anchorId?: string) => {
    setIsMobileMenuOpen(false);
    setActiveVertical(vertical);
    switchRolePortal('customer');
    if (anchorId) {
      window.setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  const enterAirportBooking = () => {
    setIsMobileMenuOpen(false);
    switchRolePortal('customer');
    navigate('airport-booking');
  };

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavClick = (section: string) => {
    const sectionIds: Record<string, string> = {
      menu: 'food-delivery',
      'how-it-works': 'how-it-works',
      about: 'about-us',
    };
    scrollToSection(sectionIds[section] ?? 'food-delivery');
  };

  const openCart = () => {
    setIsMobileMenuOpen(false);
    switchRolePortal('customer');
    setIsCartSheetOpen(true);
  };

  const modalContent: Record<Exclude<LegalModalType, null>, { title: string; body: string }> = {
    terms: {
      title: 'Terms of Service',
      body: 'Alabiq connects customers with restaurants, stores, and airport pick & drop services. All order totals and transfer fares are displayed in Saudi Riyals (SAR), with applicable fees shown before checkout confirmation.',
    },
    privacy: {
      title: 'Privacy Policy',
      body: 'Alabiq uses account, delivery, and contact details to coordinate orders, store deliveries, and airport bookings. Do not include sensitive information in public profile fields.',
    },
    cookies: {
      title: 'Cookie Policy',
      body: 'This website may use browser storage needed to support app preferences and session functionality. You can manage browser storage through your browser settings.',
    },
    careers: {
      title: 'Careers',
      body: 'Career information is not available on this website yet.',
    },
    press: {
      title: 'Press',
      body: 'Press information is not available on this website yet.',
    },
    help: {
      title: 'Help Center',
      body: 'For help with an order, store delivery, or airport booking, use the support options available in your Alabiq account.',
    },
    contact: {
      title: 'Contact Us',
      body: 'For assistance with your account or an active order, use the support options available in your Alabiq account.',
    },
    faq: {
      title: 'FAQ',
      body: 'Browse restaurants and stores, review prices in SAR before checkout, and track delivery or airport booking progress from your Alabiq account.',
    },
  };

  return (
    <div className="min-h-screen bg-light-surface-storefront text-light-on-background flex flex-col">
      {/* 1. Sticky Glassmorphic Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-[64px] bg-light-surface/88 backdrop-blur-md border-b border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-6">
          {/* Left: Official Alabiq Scooter Mark + Wordmark */}
          <div className="flex items-center gap-2 shrink-0 min-w-0">
            <AlabiqLogo
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              variant="icon"
              className="h-14 w-14 p-0"
            />
            <span className="font-display text-title-lg font-bold text-light-on-surface whitespace-nowrap">
              Alabiq
            </span>
          </div>

          {/* Right: Desktop Navigation Links */}
          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-4 xl:gap-6 ml-auto"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="font-label text-[13.5px] xl:text-[14px] font-medium text-light-on-surface-variant hover:text-light-on-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 py-1.5"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right: Cart, account actions, and mobile drawer toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping cart"
              className="w-10 h-10 rounded-full text-light-on-surface hover:bg-brand-peach inline-flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                shopping_cart
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate('login')}
              className="hidden sm:inline-flex min-h-[40px] px-4 rounded-full border border-light-outline-variant font-label text-label-md font-semibold text-light-on-surface hover:bg-brand-peach hover:text-light-on-primary-container transition-all duration-state-change whitespace-nowrap shrink-0 active:scale-[0.97] items-center justify-center"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => openRegistration('customer')}
              className="hidden sm:inline-flex min-h-[40px] px-4 sm:px-5 bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary rounded-full font-label text-label-md font-semibold shadow-sm transition-all duration-state-change whitespace-nowrap shrink-0 active:scale-[0.97] items-center justify-center"
            >
              Sign Up
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="landing-mobile-drawer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-[44px] h-[44px] rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-brand-peach inline-flex items-center justify-center transition-all duration-state-change active:scale-[0.94] shrink-0"
            >
              <span className="material-symbols-rounded text-[22px]" aria-hidden="true">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="landing-mobile-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
              className="lg:hidden absolute inset-x-0 top-[64px] bg-light-surface/98 backdrop-blur-lg border-b border-light-outline-variant shadow-xl px-4 pt-3 pb-5 flex flex-col gap-3"
            >
              <nav aria-label="Mobile sections" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className="w-full min-h-[44px] px-3 rounded-md text-left font-label text-label-lg text-light-on-surface hover:bg-brand-peach hover:text-light-on-primary-container flex items-center justify-between transition-colors"
                  >
                    <span>{link.label}</span>
                    <span
                      className="material-symbols-rounded text-[18px] text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  </button>
                ))}
              </nav>

              <div className="h-px bg-light-outline-variant" />

              <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate('login');
                  }}
                  className="min-h-[44px] px-4 rounded-full border border-light-outline-variant bg-light-surface font-label text-label-md font-semibold text-light-on-surface hover:bg-brand-peach inline-flex items-center justify-center whitespace-nowrap active:scale-[0.97]"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openRegistration('customer');
                  }}
                  className="min-h-[44px] px-4 rounded-full bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-md font-semibold shadow-sm inline-flex items-center justify-center whitespace-nowrap active:scale-[0.97]"
                >
                  Sign Up
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* 2. High-Impact Split Hero Section */}
        <section className="relative overflow-x-clip bg-gradient-to-b from-brand-peach via-brand-peach/55 to-light-surface-storefront border-b border-light-outline-variant/80">
          {/* Subtle Warm Architectural Glow Accent (Alabiq apricot tone) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-brand-apricot/70 blur-3xl opacity-70"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-20 pb-10 sm:pb-14 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Proposition & Dual Action Bar */}
              <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface border border-brand-border-accent font-label text-[12px] sm:text-[13px] font-semibold text-light-on-primary-container shadow-xs">
                    <span
                      className="material-symbols-rounded filled text-[15px] text-light-primary shrink-0"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <span>Food · Stores · Airport Pick &amp; Drop · Open 24/7</span>
                  </span>
                </div>

                <h1 className="font-display text-[36px] leading-[42px] sm:text-[46px] sm:leading-[52px] xl:text-[54px] xl:leading-[60px] tracking-[-0.025em] font-bold text-light-on-background text-balance">
                  Cravings, Groceries &amp; Airport Rides — Delivered in Minutes.
                </h1>

                <p className="font-body text-[16px] leading-[25px] sm:text-[17px] sm:leading-[27px] text-light-on-surface-variant max-w-xl text-pretty">
                  Order from local kitchens, shop everyday essentials, or book fixed-fare airport
                  pick &amp; drop at King Fahd Intl (DMM), King Khalid Intl (RUH), and King Abdulaziz
                  Intl (JED).
                </p>

                {/* Dual Action Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => enterCustomerVertical('all')}
                    className="min-h-[52px] px-6 sm:px-7 bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary rounded-lg font-label text-label-lg font-semibold shadow-sm inline-flex items-center justify-center gap-2 transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>Order Food &amp; Groceries</span>
                    <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={enterAirportBooking}
                    className="min-h-[52px] px-6 bg-light-surface text-light-on-surface border border-brand-border-accent hover:bg-brand-peach hover:border-brand-orange rounded-lg font-label text-label-lg font-semibold inline-flex items-center justify-center gap-2 transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
                  >
                    <span
                      className="material-symbols-rounded text-[20px] text-light-primary shrink-0"
                      aria-hidden="true"
                    >
                      flight_takeoff
                    </span>
                    <span>Book Airport Pick &amp; Drop</span>
                  </button>
                </div>

                <p className="font-body text-[13px] leading-5 text-light-on-surface-variant">
                  Create an account to order from local kitchens, shop stores, and book airport
                  transfers{' '}
                  <span aria-hidden="true">→</span>{' '}
                  <button
                    type="button"
                    onClick={() => openRegistration('customer')}
                    className="font-label font-semibold text-light-on-primary-container hover:underline whitespace-nowrap"
                  >
                    Sign Up
                  </button>
                </p>
              </div>

              {/* Right Column: Layered, Floating Mobile UI Preview Showcase */}
              <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[460px] sm:py-6 sm:px-6 lg:px-4">
                  {/* Floating Card A (Top-Right): Live Home -> Terminal 1 Driver Status Pill */}
                  <motion.button
                    type="button"
                    onClick={enterAirportBooking}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                    className="w-full sm:w-auto sm:absolute sm:-top-1 sm:right-0 z-20 mb-3 sm:mb-0 bg-brand-dark text-light-surface border border-white/10 rounded-full px-4 py-2.5 shadow-xl flex items-center justify-between sm:justify-start gap-3 hover:opacity-95 transition-all active:scale-[0.98] text-left"
                  >
                    <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-rounded text-[17px]" aria-hidden="true">
                        flight_takeoff
                      </span>
                    </span>
                    <span className="flex flex-col min-w-0">
                      <span className="font-label text-[12px] font-semibold leading-tight text-light-surface whitespace-nowrap">
                        Airport Pick &amp; Drop · Driver Assigned
                      </span>
                      <span className="font-mono text-[11px] text-brand-border-accent tabular-nums whitespace-nowrap">
                        {AIRPORT_FARE.total.toFixed(2)} SAR Fixed
                      </span>
                    </span>
                    <span
                      className="material-symbols-rounded text-[16px] text-brand-border-accent shrink-0"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </motion.button>

                  {/* Primary Center Mobile Preview Frame: Live food order */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                    className="relative z-10 bg-light-surface border border-light-outline-variant rounded-xl shadow-xl overflow-hidden"
                  >
                    {/* Compact App Status Bar Header */}
                    <div className="px-4 py-3 bg-brand-peach/70 border-b border-brand-border-accent/40 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                          <span className="material-symbols-rounded text-[15px]" aria-hidden="true">
                            two_wheeler
                          </span>
                        </span>
                        <div className="min-w-0">
                          <p className="font-label text-[12px] font-semibold text-light-on-surface truncate">
                            Live Order #ALB-4821
                          </p>
                          <p className="font-body text-[11px] text-light-on-surface-variant truncate">
                            Food order · Live tracking
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-success-bg text-success-text font-label text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0">
                        8 mins away
                      </span>
                    </div>

                    {/* Dish Photo Preview */}
                    <button
                      type="button"
                      onClick={() => enterCustomerVertical('food', 'restaurants-section')}
                      className="block w-full text-left group"
                    >
                      <div className="relative aspect-[16/10] bg-brand-peach overflow-hidden">
                        <DishImage
                          src="/src/assets/images/smash-grill-gourmet-burger.jpg"
                          alt="Smash & Grill — Smoked Brisket Smash Burger"
                          loading="eager"
                          fetchPriority="high"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
                        />
                        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
                          <div className="min-w-0">
                            <p className="font-label text-[11px] font-medium text-brand-apricot truncate">
                              Smash &amp; Grill · 4.9 ★
                            </p>
                            <p className="font-title text-[16px] font-semibold leading-tight truncate">
                              Smoked Brisket Smash Burger
                            </p>
                          </div>
                          <span className="font-mono text-[13px] font-semibold tabular-nums whitespace-nowrap shrink-0 bg-brand-dark/80 backdrop-blur-sm px-2.5 py-1 rounded-md">
                            29.00 SAR
                          </span>
                        </div>
                      </div>

                      {/* Order Progress Track inside Mobile Card */}
                      <div className="p-4 sm:pb-10 flex flex-col gap-3">
                        <div className="flex items-center justify-between text-[12px] font-label">
                          <span className="text-light-on-surface font-semibold">
                            Arriving · 3.4 km away
                          </span>
                          <span className="text-success-text font-semibold">Free delivery</span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                          <span className="h-1.5 rounded-full bg-light-primary" />
                          <span className="h-1.5 rounded-full bg-light-primary" />
                          <span className="h-1.5 rounded-full bg-light-primary" />
                          <span className="h-1.5 rounded-full bg-brand-apricot overflow-hidden">
                            <span className="block h-full w-2/3 rounded-full bg-light-primary" />
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[12px] text-light-on-surface-variant font-body pt-0.5">
                          <span className="truncate">2 × Smash Burger · 1 × Truffle Swiss</span>
                          <span className="font-mono font-semibold text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                            90.50 SAR
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.div>

                  {/* Floating Card B (Bottom-Left): Express Grocery Cart Preview */}
                  <motion.button
                    type="button"
                    onClick={() => enterCustomerVertical('shop', 'stores-section')}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.08, ease: [0.32, 0.72, 0, 1] }}
                    className="w-full sm:w-[276px] sm:absolute sm:-bottom-2 sm:-left-2 z-20 mt-3 sm:mt-0 bg-light-surface border border-brand-border-accent/80 rounded-lg p-3 shadow-lg hover:shadow-xl transition-all active:scale-[0.98] text-left flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold text-light-on-primary-container">
                        <span className="material-symbols-rounded text-[15px]" aria-hidden="true">
                          shopping_basket
                        </span>
                        <span>Express Grocery Cart</span>
                      </span>
                      <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums">
                        2 items · Same-day
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex -space-x-2 shrink-0">
                        <div className="w-10 h-10 rounded-md overflow-hidden border-2 border-light-surface bg-brand-peach">
                          <DishImage
                            src="/src/assets/images/almarai_milk_dairy_1796558741781.jpg"
                            alt="Almarai Fresh Milk"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-10 h-10 rounded-md overflow-hidden border-2 border-light-surface bg-brand-peach">
                          <DishImage
                            src="/src/assets/images/sukkary_dates_box_1796558742326.jpg"
                            alt="Sukkary Rutab Dates"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-label text-[12px] font-semibold text-light-on-surface truncate">
                          Almarai Milk &amp; Sukkary Dates
                        </p>
                        <p className="font-mono text-[11.5px] font-semibold text-light-on-primary-container tabular-nums">
                          39.50 SAR · Fresh Pantry
                        </p>
                      </div>
                    </div>
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Full-Width Trust Metrics Strip */}
            <div
              aria-label="Alabiq service information"
              className="mt-10 sm:mt-14 bg-light-surface border border-light-outline-variant rounded-xl px-5 py-4 sm:px-8 sm:py-5 shadow-xs"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 lg:divide-x lg:divide-light-outline-variant">
                <div className="flex flex-col gap-0.5 lg:pr-4">
                  <span className="font-headline text-[20px] sm:text-[22px] font-bold text-light-on-surface tabular-nums inline-flex items-center gap-1">
                    <span>4.9</span>
                    <span
                      className="material-symbols-rounded filled text-[19px] text-light-primary"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    App Rating
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 lg:px-6">
                  <span className="font-headline text-[20px] sm:text-[22px] font-bold text-light-on-surface tabular-nums">
                    15–25 min
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Avg Delivery · Open 24/7
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 lg:px-6">
                  <span className="font-mono text-[19px] sm:text-[21px] font-bold text-light-on-surface tabular-nums">
                    {AIRPORT_FARE.total.toFixed(2)} SAR
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Fixed Airport Fare (incl. VAT)
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 lg:pl-6">
                  <span className="font-headline text-[19px] sm:text-[21px] font-bold text-light-on-surface">
                    STC Pay &amp; Cash
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Plus Apple Pay &amp; Mada cards
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 3-Vertical Interactive Service Showcase Cards */}
        <section
          id="services"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 flex flex-col gap-8 sm:gap-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                FOOD · STORES · AIRPORT PICK &amp; DROP
              </span>
              <h2 className="font-display text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] font-bold text-light-on-background text-balance">
                One marketplace for everyday needs and airport transfers.
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Switch smoothly between hot kitchen orders, same-day grocery restocks, and
              door-to-terminal airport rides with transparent SAR pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Vertical 1: Food Delivery */}
            <article
              id="food-delivery"
              className="scroll-mt-20 bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand-border-accent transition-all duration-state-change flex flex-col justify-between group"
            >
              <div className="flex flex-col">
                <div className="relative aspect-[16/10] bg-brand-peach overflow-hidden">
                  <DishImage
                    src="/src/assets/images/al_romansiah_kabsa_1796561508942.jpg"
                    alt="Saudi Kabsa, Shawarma, and Smash Burgers"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Mini dish preview trio inside bottom-left */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-light-surface/95 backdrop-blur-sm p-1 rounded-lg border border-light-outline-variant shadow-sm">
                    <div className="w-8 h-8 rounded overflow-hidden">
                      <DishImage
                        src="/src/assets/images/smash-grill-gourmet-burger.jpg"
                        alt="Burgers"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-8 h-8 rounded overflow-hidden">
                      <DishImage
                        src="/src/assets/images/shawarma_house_platter_1796561507068.jpg"
                        alt="Shawarma"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-8 h-8 rounded overflow-hidden">
                      <DishImage
                        src="/src/assets/images/al_baik_broasted_platter_1796558741277.jpg"
                        alt="Broasted"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                        restaurant
                      </span>
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-headline text-[20px] leading-[25px] font-bold text-light-on-surface">
                        Food Delivery
                      </h3>
                      <p className="font-label text-[12.5px] font-medium text-light-on-primary-container tabular-nums">
                        From 10.00 SAR · Local Kitchens
                      </p>
                    </div>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Order flame-grilled smash burgers, crispy broasted chicken, Lebanese charcoal
                    shawarma, and heritage Saudi Kabsa delivered hot to your door.
                  </p>

                  <p className="font-label text-[12.5px] text-light-on-surface-variant pt-1 border-t border-light-outline-variant/80">
                    Smash &amp; Grill · Al Baik Grill House · Shawarma House · Najd Village ·
                    Al Romansiah
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => enterCustomerVertical('food', 'restaurants-section')}
                  className="w-full min-h-[44px] px-4 rounded-lg bg-brand-peach border border-brand-border-accent text-light-on-primary-container hover:bg-brand-apricot font-label text-label-md font-semibold inline-flex items-center justify-between transition-all duration-state-change active:scale-[0.98]"
                >
                  <span>Browse Restaurants</span>
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* Vertical 2: Stores & Groceries */}
            <article
              id="stores-groceries"
              className="scroll-mt-20 bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand-border-accent transition-all duration-state-change flex flex-col justify-between group"
            >
              <div className="flex flex-col">
                <div className="relative aspect-[16/10] bg-brand-peach overflow-hidden">
                  <DishImage
                    src="/src/assets/images/sukkary_dates_box_1796558742326.jpg"
                    alt="Sukkary Rutab Dates and fresh groceries"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-light-surface/95 backdrop-blur-sm p-1 rounded-lg border border-light-outline-variant shadow-sm">
                    <div className="w-8 h-8 rounded overflow-hidden">
                      <DishImage
                        src="/src/assets/images/almarai_milk_dairy_1796558741781.jpg"
                        alt="Fresh Dairy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-8 h-8 rounded overflow-hidden">
                      <DishImage
                        src="/src/assets/images/pharmacy_pain_relief_pack_1796558742203.jpg"
                        alt="Pharmacy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-8 h-8 rounded overflow-hidden">
                      <DishImage
                        src="/src/assets/images/electronics_usbc_charger_1796558742558.jpg"
                        alt="Electronics"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                        shopping_basket
                      </span>
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-headline text-[20px] leading-[25px] font-bold text-light-on-surface">
                        Stores &amp; Groceries
                      </h3>
                      <p className="font-label text-[12.5px] font-medium text-light-on-primary-container">
                        Same-Day Delivery
                      </p>
                    </div>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Restock chilled dairy, Qassim Sukkary dates, hydration packs, fast USB-C
                    chargers, and sealed pharmacy essentials straight to your door.
                  </p>

                  <p className="font-label text-[12.5px] text-light-on-surface-variant pt-1 border-t border-light-outline-variant/80">
                    Alabiq Express Mart · Fresh Pantry · CarePlus Pharmacy
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => enterCustomerVertical('shop', 'stores-section')}
                  className="w-full min-h-[44px] px-4 rounded-lg bg-brand-peach border border-brand-border-accent text-light-on-primary-container hover:bg-brand-apricot font-label text-label-md font-semibold inline-flex items-center justify-between transition-all duration-state-change active:scale-[0.98]"
                >
                  <span>Shop Essentials</span>
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* Vertical 3: Airport Pick & Drop */}
            <article
              id="airport-rides"
              className="scroll-mt-20 bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand-border-accent transition-all duration-state-change flex flex-col justify-between group"
            >
              <div className="flex flex-col">
                <div className="relative aspect-[16/10] bg-brand-dark overflow-hidden">
                  <DishImage
                    src="/src/assets/images/airport-pick-and-drop-sedan.jpg"
                    alt="Executive sedan pickup at a Saudi international airport"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-3 left-3 bg-brand-dark/90 backdrop-blur-sm text-light-surface px-3 py-1.5 rounded-lg font-mono text-[12px] font-semibold tabular-nums shadow-sm">
                    {AIRPORT_FARE.total.toFixed(2)} SAR · Incl. 15% VAT
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-brand-dark text-light-primary inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                        flight_takeoff
                      </span>
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-headline text-[20px] leading-[25px] font-bold text-light-on-surface">
                        Airport Pick &amp; Drop
                      </h3>
                      <p className="font-label text-[12.5px] font-medium text-light-on-primary-container tabular-nums">
                        Fixed SAR Fare · DMM · RUH · JED
                      </p>
                    </div>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Reliable Home → Airport and Airport → Home transfers at King Fahd Intl (DMM),
                    King Khalid Intl (RUH), and King Abdulaziz Intl (JED).
                  </p>

                  <p className="font-label text-[12.5px] text-light-on-surface-variant pt-1 border-t border-light-outline-variant/80">
                    Home → Airport · Airport → Home · Zero surge pricing
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={enterAirportBooking}
                  className="w-full min-h-[44px] px-4 rounded-lg bg-brand-dark text-light-surface hover:opacity-92 font-label text-label-md font-semibold inline-flex items-center justify-between transition-all duration-state-change active:scale-[0.98]"
                >
                  <span>Schedule Ride</span>
                  <span
                    className="material-symbols-rounded text-[18px] text-light-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* 4. How It Works & Payment Trust Banner */}
        <section
          id="how-it-works"
          className="scroll-mt-16 bg-light-surface border-y border-light-outline-variant py-14 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
            <HowItWorksContent />

            {/* Payment Trust Banner */}
            <div className="bg-brand-peach border border-brand-border-accent/70 rounded-xl px-5 py-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-light-surface border border-brand-border-accent text-success-text inline-flex items-center justify-center shrink-0 shadow-xs">
                  <span className="material-symbols-rounded filled text-[22px]" aria-hidden="true">
                    verified_user
                  </span>
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Trusted Saudi payments &amp; upfront SAR totals
                  </h3>
                  <p className="font-body text-[14px] text-light-on-surface-variant">
                    Zero hidden fees — VAT and delivery rates are shown clearly before you confirm.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
                {[
                  { label: 'STC Pay', icon: 'account_balance_wallet' },
                  { label: 'Apple Pay', icon: 'smartphone' },
                  { label: 'Mada / Card', icon: 'credit_card' },
                  { label: 'Cash on Delivery', icon: 'payments' },
                ].map((method) => (
                  <span
                    key={method.label}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-light-surface border border-light-outline-variant font-label text-[13px] font-semibold text-light-on-surface whitespace-nowrap"
                  >
                    <span
                      className="material-symbols-rounded text-[16px] text-light-on-primary-container"
                      aria-hidden="true"
                    >
                      {method.icon}
                    </span>
                    <span>{method.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4.5 About Alabiq Section */}
        <section
          id="about-us"
          aria-labelledby="landing-about-heading"
          className="scroll-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-2"
        >
          <AboutContent headingLevel="h2" />
        </section>

        {/* 5. Rider & Driver Partner Recruitment Banner ("Earn with Alabiq") */}
        <section
          id="drive-with-us"
          className="scroll-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
        >
          <div className="relative overflow-hidden bg-brand-dark text-light-surface rounded-xl border border-white/10 shadow-xl p-6 sm:p-10 lg:p-12">
            {/* Subtle Warm Ambient Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-[380px] h-[380px] rounded-full bg-light-primary/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -bottom-24 w-[320px] h-[320px] rounded-full bg-brand-orange-deep/15 blur-3xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy & CTA */}
              <div className="lg:col-span-7 flex flex-col gap-5">
                <span className="font-label text-label-sm uppercase text-brand-border-accent tracking-wider">
                  EARN WITH ALABIQ · PARTNER FLEET
                </span>

                <h2 className="font-display text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] font-bold text-light-surface text-balance">
                  Drive across Food, Grocery &amp; Airport Pick &amp; Drop on your own hours.
                </h2>

                <p className="font-body text-[16px] leading-[24px] text-light-surface/80 max-w-xl text-pretty">
                  One partner account connects you to restaurant orders, same-day store runs, and
                  airport pick &amp; drop offers.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-start gap-3">
                    <span className="w-9 h-9 rounded-full bg-light-primary/20 text-brand-border-accent inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-rounded text-[19px]" aria-hidden="true">
                        verified_user
                      </span>
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-[14px] font-semibold text-light-surface">
                        6-Document Fast KYC
                      </span>
                      <span className="font-body text-[13px] text-light-surface/75">
                        Upload Iqama/ID, license, Istimara, insurance &amp; plate right in-app.
                      </span>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-start gap-3">
                    <span className="w-9 h-9 rounded-full bg-light-primary/20 text-brand-border-accent inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-rounded text-[19px]" aria-hidden="true">
                        account_balance_wallet
                      </span>
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-[14px] font-semibold text-light-surface">
                        Instant SAR Cashouts
                      </span>
                      <span className="font-body text-[13px] text-light-surface/75">
                        Live daily trip payouts with fast requests straight to your account.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openRegistration('rider')}
                    className="min-h-[52px] px-6 sm:px-7 bg-light-primary text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary rounded-lg font-label text-label-lg font-semibold shadow-md inline-flex items-center justify-center gap-2 transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>Register as a Rider / Driver</span>
                    <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => switchRolePortal('rider')}
                    className="min-h-[52px] px-5 rounded-lg border border-white/20 text-light-surface hover:bg-white/10 font-label text-label-md font-semibold inline-flex items-center justify-center gap-1.5 transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>Preview Rider Portal</span>
                    <span className="material-symbols-rounded text-[17px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              {/* Right: Live Dispatch Payout Examples Card */}
              <div className="lg:col-span-5">
                <div className="bg-white/6 backdrop-blur-sm border border-white/12 rounded-xl p-5 flex flex-col gap-3.5">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                    <span className="font-label text-[12px] font-semibold uppercase tracking-wider text-brand-border-accent">
                      Sample Partner Offers
                    </span>
                    <span className="font-mono text-[12px] text-light-surface/80 tabular-nums">
                      Sedan · SUV · Bike
                    </span>
                  </div>

                  {SAMPLE_DRIVER_JOBS.map((job) => (
                    <div
                      key={job.id}
                      className="bg-white/5 border border-white/10 rounded-lg p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                            {job.icon}
                          </span>
                        </span>
                        <div className="min-w-0">
                          <p className="font-label text-[13px] font-semibold text-light-surface truncate">
                            {job.route}
                          </p>
                          <p className="font-body text-[11.5px] text-light-surface/70 truncate">
                            {job.category} · {job.meta}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[13.5px] font-bold text-brand-border-accent tabular-nums whitespace-nowrap shrink-0">
                        {job.payout}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Four-Column Footer */}
      <footer className="bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8">
            <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-2"
                aria-label="Alabiq home"
              >
                <AlabiqLogo variant="icon" className="h-14 w-14 p-0" />
                <span className="font-display text-title-lg font-bold text-light-on-surface">
                  Alabiq
                </span>
              </button>
              <p className="max-w-xs font-body text-[14px] leading-6 text-light-on-surface-variant">
                Food, local stores, and airport pick &amp; drop—connected in one Alabiq marketplace.
              </p>
              <div className="flex items-center gap-2 pt-1" aria-label="Social media">
                {[Facebook, Twitter, Instagram].map((Icon, index) => {
                  const network = ['Facebook', 'Twitter', 'Instagram'][index];
                  return (
                    <span
                      key={network}
                      role="img"
                      aria-label={network}
                      className="w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface-variant inline-flex items-center justify-center"
                    >
                      <Icon size={17} aria-hidden="true" />
                    </span>
                  );
                })}
              </div>
            </div>

            <FooterLinkColumn
              title="Company"
              links={[
                { label: 'About Us', onClick: () => scrollToSection('about-us') },
                { label: 'Careers', onClick: () => setLegalModal('careers') },
                { label: 'Press', onClick: () => setLegalModal('press') },
              ]}
            />
            <FooterLinkColumn
              title="Support"
              links={[
                { label: 'Help Center', onClick: () => setLegalModal('help') },
                { label: 'Contact Us', onClick: () => setLegalModal('contact') },
                { label: 'FAQ', onClick: () => setLegalModal('faq') },
              ]}
            />
            <FooterLinkColumn
              title="Legal"
              links={[
                { label: 'Privacy Policy', onClick: () => setLegalModal('privacy') },
                { label: 'Terms of Service', onClick: () => setLegalModal('terms') },
                { label: 'Cookie Policy', onClick: () => setLegalModal('cookies') },
              ]}
            />
            <div className="flex flex-col gap-3">
              <h2 className="font-title text-title-sm font-semibold text-light-on-surface">
                Download App
              </h2>
              <div className="flex flex-col items-start gap-2">
                {['App Store', 'Google Play'].map((store) => (
                  <span
                    key={store}
                    className="min-h-[40px] px-3 rounded-md border border-light-outline-variant bg-light-surface-subtle font-label text-label-sm text-light-on-surface-variant inline-flex items-center gap-2"
                    aria-label={`${store} download link unavailable`}
                  >
                    <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                      {store === 'App Store' ? 'smartphone' : 'play_arrow'}
                    </span>
                    {store}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] font-label text-light-on-surface-variant">
            <span>© 2026 Alabiq. All rights reserved.</span>
            <span className="tabular-nums">
              All prices shown in Saudi Riyal (SAR) · 15% VAT transparent
            </span>
          </div>
        </div>
      </footer>

      {/* Accessible footer information dialog */}
      <AnimatePresence>
        {legalModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setLegalModal(null)}
              className="absolute inset-0 bg-brand-dark/45 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
              className="relative z-10 w-full max-w-lg bg-light-surface border border-light-outline-variant rounded-xl shadow-2xl p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h2
                  id="legal-modal-title"
                  className="font-headline text-headline-lg text-light-on-surface"
                >
                  {modalContent[legalModal].title}
                </h2>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  aria-label="Close dialog"
                  className="w-10 h-10 rounded-full bg-light-surface-subtle border border-light-outline-variant hover:bg-brand-peach inline-flex items-center justify-center text-light-on-surface"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="font-body text-body-md text-light-on-surface-variant flex flex-col gap-3 max-h-[60vh] overflow-y-auto pr-1">
                <p>{modalContent[legalModal].body}</p>
              </div>

              <div className="pt-2 border-t border-light-outline-variant flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="min-h-[42px] px-5 rounded-lg bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-md font-semibold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
