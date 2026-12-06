import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import {
  ALL_CATALOG_ITEMS,
  MENU_ITEMS,
  PARTNER_STORES,
  RESTAURANTS,
  STORE_PRODUCTS,
} from '../../data/mockData';
import { MenuCategory, MenuItem, Restaurant } from '../../types/alabiq';
import { DishImage } from '../ui/DishImage';
import { QuantityStepper } from '../ui/QuantityStepper';
import { CustomerTopBar } from './CustomerTopBar';

const ALL_CATEGORIES: Array<{ id: MenuCategory | 'All'; icon: string }> = [
  { id: 'All', icon: 'apps' },
  { id: 'Burgers', icon: 'lunch_dining' },
  { id: 'Grills', icon: 'outdoor_grill' },
  { id: 'Traditional', icon: 'rice_bowl' },
  { id: 'Pizza', icon: 'local_pizza' },
  { id: 'Pasta', icon: 'ramen_dining' },
  { id: 'Salads', icon: 'eco' },
  { id: 'Desserts', icon: 'icecream' },
  { id: 'Drinks', icon: 'local_bar' },
];

type RestaurantFilter =
  | 'All'
  | 'Burgers & Grills'
  | 'Broasted & Shawarma'
  | 'Traditional Saudi'
  | 'Free Delivery';

const RESTAURANT_FILTERS: Array<{ id: RestaurantFilter; label: string; icon: string }> = [
  { id: 'All', label: 'All', icon: 'apps' },
  { id: 'Burgers & Grills', label: 'Burgers & Grills', icon: 'lunch_dining' },
  { id: 'Broasted & Shawarma', label: 'Broasted & Shawarma', icon: 'outdoor_grill' },
  { id: 'Traditional Saudi', label: 'Traditional Saudi', icon: 'rice_bowl' },
  { id: 'Free Delivery', label: 'Free Delivery', icon: 'local_shipping' },
];

export const StorefrontScreen: React.FC = () => {
  const {
    activeVertical,
    setActiveVertical,
    activeRestaurantId,
    setActiveRestaurantId,
    selectedStoreId,
    setSelectedStoreId,
    searchQuery,
    setSearchQuery,
    orders,
    setActiveTrackingOrderId,
    cartItems,
    totalCartItems,
    cartSubtotal,
    addToCart,
    savedDishIds,
    toggleSavedDish,
    setIsCartSheetOpen,
    navigate,
  } = useApp();

  const [restaurantFilter, setRestaurantFilter] = useState<RestaurantFilter>('All');
  const [selectedFoodFilter, setSelectedFoodFilter] = useState<MenuCategory | 'All'>('All');
  const [steppers, setSteppers] = useState<Record<string, number>>({});

  // Dish quick-view & kitchen customization sheet state
  const [quickViewItem, setQuickViewItem] = useState<MenuItem | null>(null);
  const [quickViewQty, setQuickViewQty] = useState<number>(1);
  const [quickViewNote, setQuickViewNote] = useState<string>('');

  const restaurant =
    RESTAURANTS.find((r) => r.id === activeRestaurantId) || RESTAURANTS[0];

  const liveOrder = orders.find((o) => o.stage !== 'Delivered') || null;

  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      if (restaurantFilter === 'Free Delivery') return r.deliveryFee === 0;
      if (restaurantFilter !== 'All') {
        return (
          r.cuisineLabel === restaurantFilter ||
          Boolean(r.filterTags?.includes(restaurantFilter))
        );
      }
      return true;
    });
  }, [restaurantFilter]);

  // Group filtered restaurants into pages of 2 stacked horizontal cards
  const restaurantPages = useMemo(() => {
    const pages: Restaurant[][] = [];
    for (let i = 0; i < filteredRestaurants.length; i += 2) {
      pages.push(filteredRestaurants.slice(i, i + 2));
    }
    return pages;
  }, [filteredRestaurants]);

  const availableCategories = useMemo(() => {
    const restaurantCategories = new Set(
      MENU_ITEMS.filter((item) => item.restaurantId === restaurant.id).map((item) => item.category)
    );
    return ALL_CATEGORIES.filter(
      (cat) => cat.id === 'All' || restaurantCategories.has(cat.id as MenuCategory)
    );
  }, [restaurant.id]);

  // Ensure selected category exists on the active restaurant
  useEffect(() => {
    const exists = availableCategories.some((c) => c.id === selectedFoodFilter);
    if (!exists) setSelectedFoodFilter('All');
  }, [availableCategories, selectedFoodFilter]);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearchingAirport =
    trimmedQuery.includes('airport') ||
    trimmedQuery.includes('terminal') ||
    trimmedQuery.includes('flight') ||
    trimmedQuery.includes('ride');

  const filteredFoodItems = useMemo(() => {
    if (trimmedQuery) {
      return MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmedQuery) ||
          item.description.toLowerCase().includes(trimmedQuery) ||
          item.category.toLowerCase().includes(trimmedQuery)
      );
    }
    return MENU_ITEMS.filter((item) => {
      const matchesRest = item.restaurantId === restaurant.id;
      const matchesCat =
        selectedFoodFilter === 'All' || item.category === selectedFoodFilter;
      return matchesRest && matchesCat;
    });
  }, [trimmedQuery, restaurant.id, selectedFoodFilter]);

  const filteredStoreProducts = useMemo(() => {
    return STORE_PRODUCTS.filter((product) => {
      const matchesStore = selectedStoreId === 'all' || product.storeId === selectedStoreId;
      const matchesQuery =
        !trimmedQuery ||
        product.name.toLowerCase().includes(trimmedQuery) ||
        product.description.toLowerCase().includes(trimmedQuery) ||
        product.category.toLowerCase().includes(trimmedQuery);
      return matchesStore && matchesQuery;
    });
  }, [selectedStoreId, trimmedQuery]);

  // Restaurant 2-card horizontal snap carousel refs & dynamic page counter
  const restaurantRailRef = useRef<HTMLDivElement | null>(null);
  const restaurantPageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [restaurantPageIndex, setRestaurantPageIndex] = useState(0);
  const [restaurantRailMeta, setRestaurantRailMeta] = useState({
    canScrollLeft: false,
    canScrollRight: true,
  });

  const updateRestaurantRailMetrics = useCallback(() => {
    const el = restaurantRailRef.current;
    const totalPages = restaurantPages.length;
    if (!el || totalPages <= 1) {
      setRestaurantPageIndex(0);
      setRestaurantRailMeta({ canScrollLeft: false, canScrollRight: false });
      return;
    }

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const padLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;

    let nextIndex = 0;
    if (maxScroll > 4 && scrollLeft >= maxScroll - 10) {
      nextIndex = totalPages - 1;
    } else if (scrollLeft > 6) {
      let minDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < totalPages; i += 1) {
        const pageEl = restaurantPageRefs.current[i];
        if (!pageEl) continue;
        const targetLeft = Math.max(0, pageEl.offsetLeft - padLeft);
        const dist = Math.abs(scrollLeft - targetLeft);
        if (dist < minDist) {
          minDist = dist;
          nextIndex = i;
        }
      }
    }

    setRestaurantPageIndex(nextIndex);
    setRestaurantRailMeta({
      canScrollLeft: scrollLeft > 6 && nextIndex > 0,
      canScrollRight: maxScroll > 6 && scrollLeft < maxScroll - 10 && nextIndex < totalPages - 1,
    });
  }, [restaurantPages.length]);

  useEffect(() => {
    const el = restaurantRailRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }
    setRestaurantPageIndex(0);
    updateRestaurantRailMetrics();
  }, [restaurantFilter, updateRestaurantRailMetrics]);

  useEffect(() => {
    updateRestaurantRailMetrics();
    const el = restaurantRailRef.current;
    window.addEventListener('resize', updateRestaurantRailMetrics);
    let observer: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateRestaurantRailMetrics);
      observer.observe(el);
    }
    return () => {
      window.removeEventListener('resize', updateRestaurantRailMetrics);
      observer?.disconnect();
    };
  }, [updateRestaurantRailMetrics]);

  const scrollToRestaurantPage = useCallback(
    (targetIndex: number) => {
      const el = restaurantRailRef.current;
      const totalPages = restaurantPages.length;
      if (!el || totalPages === 0) return;

      const clamped = Math.max(0, Math.min(totalPages - 1, targetIndex));
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const padLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;

      if (clamped === 0) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (clamped === totalPages - 1) {
        el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        const pageEl = restaurantPageRefs.current[clamped];
        const targetLeft = pageEl ? Math.max(0, pageEl.offsetLeft - padLeft) : maxScroll;
        el.scrollTo({ left: Math.min(maxScroll, targetLeft), behavior: 'smooth' });
      }
      setRestaurantPageIndex(clamped);
    },
    [restaurantPages.length]
  );

  const stepRestaurantCarousel = (direction: 'left' | 'right') => {
    const next = direction === 'right' ? restaurantPageIndex + 1 : restaurantPageIndex - 1;
    scrollToRestaurantPage(next);
  };

  // Category rail swipe psychology refs
  const categoryRailRef = useRef<HTMLDivElement | null>(null);
  const categoryBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [scrollMeta, setScrollMeta] = useState({
    canScrollLeft: false,
    canScrollRight: false,
    thumbLeftPct: 0,
    thumbWidthPct: 48,
    hasOverflow: false,
  });
  const [hasInteractedRail, setHasInteractedRail] = useState(false);

  const updateRailMetrics = useCallback(() => {
    const el = categoryRailRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const hasOverflow = maxScroll > 6;
    const widthPct =
      scrollWidth > 0 ? Math.min(100, Math.max(24, (clientWidth / scrollWidth) * 100)) : 100;
    const leftPct = maxScroll > 0 ? (scrollLeft / maxScroll) * (100 - widthPct) : 0;

    setScrollMeta({
      canScrollLeft: scrollLeft > 6,
      canScrollRight: scrollLeft < maxScroll - 6,
      thumbLeftPct: leftPct,
      thumbWidthPct: widthPct,
      hasOverflow,
    });
  }, []);

  useEffect(() => {
    updateRailMetrics();
    const el = categoryRailRef.current;
    window.addEventListener('resize', updateRailMetrics);
    let observer: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateRailMetrics);
      observer.observe(el);
    }
    return () => {
      window.removeEventListener('resize', updateRailMetrics);
      observer?.disconnect();
    };
  }, [updateRailMetrics, availableCategories.length]);

  const scrollCategoryRail = (direction: 'left' | 'right') => {
    const el = categoryRailRef.current;
    if (!el) return;
    setHasInteractedRail(true);
    const delta = Math.max(150, Math.round(el.clientWidth * 0.55));
    el.scrollBy({ left: direction === 'right' ? delta : -delta, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!quickViewItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewItem]);

  const getQtyInOrder = (itemId: string) =>
    cartItems.find((c) => c.menuItem.id === itemId)?.quantity || 0;

  const getStepper = (itemId: string) => steppers[itemId] ?? 1;

  const setStepperValue = (itemId: string, nextValue: number) => {
    const clamped = Math.min(99, Math.max(1, Math.round(nextValue)));
    setSteppers((prev) => ({ ...prev, [itemId]: clamped }));
  };

  const adjustStepper = (itemId: string, delta: number) => {
    setSteppers((prev) => {
      const current = prev[itemId] ?? 1;
      return { ...prev, [itemId]: Math.min(99, Math.max(1, current + delta)) };
    });
  };

  const handleAdd = (itemId: string) => {
    const qty = getStepper(itemId);
    addToCart(itemId, qty);
    setSteppers((prev) => ({ ...prev, [itemId]: 1 }));
  };

  const handleSelectRestaurant = (restaurantId: string) => {
    setActiveRestaurantId(restaurantId);
    setActiveVertical('food');
    setSearchQuery('');
    setSelectedFoodFilter('All');
    document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openQuickView = (item: MenuItem) => {
    const existing = cartItems.find((c) => c.menuItem.id === item.id);
    setQuickViewItem(item);
    setQuickViewQty(getStepper(item.id));
    setQuickViewNote(existing?.note || '');
  };

  const handleQuickViewAdd = () => {
    if (!quickViewItem) return;
    addToCart(quickViewItem.id, quickViewQty, quickViewNote);
    setQuickViewItem(null);
    setQuickViewNote('');
  };

  const showFoodSection =
    activeVertical === 'all' || activeVertical === 'food' || Boolean(trimmedQuery);
  const showShopSection =
    activeVertical === 'all' || activeVertical === 'shop' || Boolean(trimmedQuery);

  return (
    <div
      className={`bg-light-surface-storefront min-h-full lg:pb-20 ${
        totalCartItems > 0 ? 'pb-56' : 'pb-40'
      }`}
    >
      <CustomerTopBar />

      {/* Mobile Search + Dual Quick Actions + Docked Live Order Pill (non-sticky for <= 15% mobile sticky cap) */}
      <div className="md:hidden bg-light-surface border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-col gap-gutter-sm">
        <div className="relative flex items-center">
          <span
            className="material-symbols-rounded text-[19px] text-light-on-surface-variant absolute left-3 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search restaurants, stores, or airport terminal..."
            className="w-full min-h-[42px] pl-9 pr-9 bg-light-surface-input border border-light-outline-variant rounded-full font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-1.5 w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant"
            >
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                close
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-gutter-xs">
          <button
            type="button"
            onClick={() => {
              setActiveVertical('food');
              document.getElementById('restaurants-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="min-h-[42px] px-gutter-sm bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full font-label text-label-md inline-flex items-center justify-center gap-1 whitespace-nowrap active:scale-[0.97]"
          >
            <span className="material-symbols-rounded text-[17px]" aria-hidden="true">
              restaurant_menu
            </span>
            <span>Browse Food</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('airport-booking')}
            className="min-h-[42px] px-gutter-sm bg-brand-peach text-light-on-primary-container border border-brand-border-accent rounded-full font-label text-label-md inline-flex items-center justify-center gap-1 whitespace-nowrap active:scale-[0.97]"
          >
            <span className="material-symbols-rounded text-[17px]" aria-hidden="true">
              flight_takeoff
            </span>
            <span>Book a Ride</span>
          </button>
        </div>

        {/* Docked Mobile Live Delivery Status Pill (keeps bottom space unobstructed for cards) */}
        {liveOrder && (
          <button
            type="button"
            onClick={() => {
              setActiveTrackingOrderId(liveOrder.id);
              navigate('tracking');
            }}
            aria-label={`Track live order ${liveOrder.id}, ETA ${liveOrder.etaMins} mins`}
            className="w-full min-h-[42px] px-gutter-md py-gutter-xs bg-brand-dark text-light-surface rounded-full shadow-sm flex items-center justify-between gap-gutter-sm hover:opacity-95 active:scale-[0.98] transition-all"
          >
            <span className="inline-flex items-center gap-gutter-xs min-w-0">
              <span
                className="w-2 h-2 rounded-full bg-light-primary animate-pulse shrink-0"
                aria-hidden="true"
              />
              <span
                className="material-symbols-rounded text-[18px] text-light-primary shrink-0"
                aria-hidden="true"
              >
                {liveOrder.serviceType === 'airport' ? 'flight_takeoff' : 'two_wheeler'}
              </span>
              <span className="font-label text-label-md tabular-nums truncate">
                {liveOrder.id} · {liveOrder.etaMins} mins · {liveOrder.restaurantName}
              </span>
            </span>
            <span
              className="material-symbols-rounded text-[16px] text-brand-border-accent shrink-0"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>
        )}
      </div>

      {/* Super-App 3-Vertical Service Hub */}
      <section className="bg-brand-peach px-gutter-lg pt-gutter-lg pb-gutter-xl border-b border-brand-border-accent/40">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                ALABIQ MARKETPLACE
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Food, Stores &amp; Airport Pick &amp; Drop
              </h1>
            </div>

            {activeVertical !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveVertical('all')}
                className="min-h-[40px] px-gutter-md bg-light-surface border border-brand-border-accent rounded-full font-label text-label-md text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-apricot transition-all whitespace-nowrap active:scale-[0.97]"
              >
                <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                  apps
                </span>
                <span>Show All Services</span>
              </button>
            )}
          </div>

          {/* 3 Service Selector Cards */}
          <div
            role="group"
            aria-label="Alabiq Services"
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md"
          >
            {/* Card 1: Food */}
            <button
              type="button"
              onClick={() => {
                setActiveVertical('food');
                document.getElementById('restaurants-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`p-gutter-lg rounded-lg border text-left flex items-start gap-gutter-md transition-all duration-state-change active:scale-[0.98] ${
                activeVertical === 'food'
                  ? 'bg-light-surface border-brand-orange ring-2 ring-brand-orange shadow-md'
                  : 'bg-light-surface border-brand-border-accent/70 shadow-sm hover:shadow-md'
              }`}
            >
              <span className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                  restaurant
                </span>
              </span>
              <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-headline text-title-md text-light-on-surface">Food</span>
                  <span className="material-symbols-rounded text-[18px] text-light-on-primary-container" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Multiple Restaurants · From 10.00 SAR · 15 min avg
                </span>
              </div>
            </button>

            {/* Card 2: Shop */}
            <button
              type="button"
              onClick={() => {
                setActiveVertical('shop');
                document.getElementById('stores-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`p-gutter-lg rounded-lg border text-left flex items-start gap-gutter-md transition-all duration-state-change active:scale-[0.98] ${
                activeVertical === 'shop'
                  ? 'bg-light-surface border-brand-orange ring-2 ring-brand-orange shadow-md'
                  : 'bg-light-surface border-brand-border-accent/70 shadow-sm hover:shadow-md'
              }`}
            >
              <span className="w-12 h-12 rounded-full bg-brand-apricot text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                  shopping_basket
                </span>
              </span>
              <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-headline text-title-md text-light-on-surface">Shop</span>
                  <span className="material-symbols-rounded text-[18px] text-light-on-primary-container" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Stores &amp; Groceries · Same-day delivery
                </span>
              </div>
            </button>

            {/* Card 3: Airport Pick & Drop */}
            <button
              type="button"
              onClick={() => navigate('airport-booking')}
              className="p-gutter-lg rounded-lg border bg-light-surface border-brand-border-accent/70 shadow-sm hover:shadow-md text-left flex items-start gap-gutter-md transition-all duration-state-change active:scale-[0.98]"
            >
              <span className="w-12 h-12 rounded-full bg-brand-dark text-light-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                  flight_takeoff
                </span>
              </span>
              <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-headline text-title-md text-light-on-surface">
                    Airport Pick &amp; Drop
                  </span>
                  <span className="material-symbols-rounded text-[18px] text-light-on-primary-container" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Door to terminal · Fixed SAR fare
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      <main className="flex flex-col gap-gutter-xl pt-gutter-lg">
        {/* Global Airport Search Shortcut when query matches terminal/airport */}
        {isSearchingAirport && (
          <section className="px-gutter-lg">
            <div className="bg-brand-peach border border-brand-border-accent rounded-lg p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md shadow-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-12 h-12 rounded-full bg-brand-dark text-light-primary inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[24px]" aria-hidden="true">
                    flight_takeoff
                  </span>
                </span>
                <div className="min-w-0">
                  <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                    KING KHALID INTL AIRPORT (RUH)
                  </span>
                  <h2 className="font-headline text-headline-lg text-light-on-surface">
                    Book Airport Pick &amp; Drop · Fixed 119.31 SAR
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Terminals 1–5 · Home → Airport or Airport → Home · STC Pay or Cash
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('airport-booking')}
                className="min-h-[44px] px-gutter-lg bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center gap-1.5 hover:bg-light-secondary whitespace-nowrap active:scale-[0.97]"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  flight_takeoff
                </span>
                <span>Book a Ride</span>
              </button>
            </div>
          </section>
        )}

        {/* FOOD VERTICAL: Multiple Restaurants + Menu */}
        {showFoodSection && (
          <div className="flex flex-col gap-gutter-lg">
            {/* Multiple Food Restaurants Section — Compact Horizontal Cards + Filter Chips */}
            <section id="restaurants-section" className="px-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                    FOOD DELIVERY
                  </span>
                  <h2 className="font-headline text-headline-lg text-light-on-surface">
                    Popular Restaurants
                  </h2>
                </div>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'kitchen' : 'open kitchens'}
                </span>
              </div>

              {/* Horizontal Filter Chips */}
              <div
                role="tablist"
                aria-label="Filter restaurants"
                className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-1"
              >
                {RESTAURANT_FILTERS.map((chip) => {
                  const isActive = restaurantFilter === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setRestaurantFilter(chip.id)}
                      className={`shrink-0 min-h-[40px] px-gutter-md rounded-full font-label text-label-md inline-flex items-center gap-1.5 transition-all duration-state-change whitespace-nowrap active:scale-[0.97] ${
                        isActive
                          ? 'bg-brand-peach border border-brand-orange text-light-on-primary-container shadow-sm'
                          : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-brand-peach/60'
                      }`}
                    >
                      <span className="material-symbols-rounded text-[17px]" aria-hidden="true">
                        {chip.icon}
                      </span>
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Swipe Header & Controls — mirrors the "Swipe categories →" bar below */}
              {restaurantPages.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-x-gutter-xs gap-y-1.5 pt-0.5">
                  <span className="font-label text-[11px] uppercase tracking-wider text-light-on-surface-variant tabular-nums shrink-0">
                    POPULAR RESTAURANTS ·{' '}
                    {Math.min(restaurantPageIndex + 1, restaurantPages.length)} /{' '}
                    {restaurantPages.length}
                  </span>

                  {restaurantPages.length > 1 && (
                    <div className="inline-flex items-center gap-1.5 shrink-0 ml-auto">
                      {restaurantRailMeta.canScrollRight ? (
                        <button
                          type="button"
                          onClick={() => stepRestaurantCarousel('right')}
                          className="min-h-[32px] px-2.5 py-0.5 rounded-full bg-brand-peach border border-brand-border-accent/60 font-label text-[11px] text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-apricot transition-all duration-state-change whitespace-nowrap active:scale-[0.97]"
                        >
                          <span
                            className="material-symbols-rounded text-[14px] shrink-0"
                            aria-hidden="true"
                          >
                            swipe_left
                          </span>
                          <span>Swipe kitchens</span>
                          <span
                            className="material-symbols-rounded text-[14px] shrink-0"
                            aria-hidden="true"
                          >
                            arrow_forward
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => scrollToRestaurantPage(0)}
                          className="min-h-[32px] px-2.5 py-0.5 rounded-full bg-light-surface-subtle border border-light-outline-variant font-label text-[11px] text-light-on-surface-variant inline-flex items-center gap-1 hover:bg-brand-peach transition-all duration-state-change whitespace-nowrap active:scale-[0.97]"
                        >
                          <span
                            className="material-symbols-rounded text-[14px] shrink-0"
                            aria-hidden="true"
                          >
                            arrow_back
                          </span>
                          <span>Back to start</span>
                        </button>
                      )}

                      {restaurantRailMeta.canScrollLeft && (
                        <button
                          type="button"
                          onClick={() => stepRestaurantCarousel('left')}
                          aria-label="Previous restaurants"
                          className="w-8 h-8 rounded-full bg-light-surface border border-brand-border-accent text-light-on-primary-container shadow-sm hover:bg-brand-peach inline-flex items-center justify-center transition-all duration-state-change active:scale-[0.94] shrink-0"
                        >
                          <span
                            className="material-symbols-rounded text-[18px]"
                            aria-hidden="true"
                          >
                            chevron_left
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          restaurantRailMeta.canScrollRight
                            ? stepRestaurantCarousel('right')
                            : scrollToRestaurantPage(0)
                        }
                        aria-label={
                          restaurantRailMeta.canScrollRight
                            ? 'Next restaurants'
                            : 'Return to first restaurants'
                        }
                        className={`w-8 h-8 rounded-full border shadow-sm inline-flex items-center justify-center transition-all duration-state-change active:scale-[0.94] shrink-0 ${
                          restaurantRailMeta.canScrollRight
                            ? 'bg-brand-peach border-brand-border-accent text-light-on-primary-container hover:bg-brand-apricot'
                            : 'bg-light-surface-subtle border-light-outline-variant text-light-on-surface-variant hover:bg-brand-peach'
                        }`}
                      >
                        <span
                          className="material-symbols-rounded text-[18px]"
                          aria-hidden="true"
                        >
                          {restaurantRailMeta.canScrollRight ? 'chevron_right' : 'first_page'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Horizontal 2-Card Snap Carousel (2 stacked horizontal restaurant cards per viewport page with edge peek) */}
              <div
                ref={restaurantRailRef}
                onScroll={updateRestaurantRailMetrics}
                aria-label="Popular restaurants carousel"
                className="relative -mx-gutter-lg px-gutter-lg scroll-pl-4 scroll-pr-4 py-1 flex items-stretch gap-2.5 sm:gap-gutter-md overflow-x-auto no-scrollbar snap-x snap-mandatory"
              >
                {restaurantPages.map((pageRestaurants, pageIdx) => {
                  const hasMultiplePages = restaurantPages.length > 1;
                  const isLastPage = pageIdx === restaurantPages.length - 1;
                  return (
                    <div
                      key={`restaurant-page-${pageIdx}`}
                      ref={(el) => {
                        restaurantPageRefs.current[pageIdx] = el;
                      }}
                      className={`shrink-0 flex flex-col gap-gutter-sm sm:gap-gutter-md ${
                        isLastPage && hasMultiplePages ? 'snap-end' : 'snap-start'
                      } ${
                        hasMultiplePages
                          ? 'w-[calc(100%-20px)] sm:w-[calc(100%-44px)] lg:w-[calc(100%-64px)]'
                          : 'w-full'
                      }`}
                    >
                      {pageRestaurants.map((r) => {
                        const isSelected = r.id === restaurant.id;
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => handleSelectRestaurant(r.id)}
                            aria-pressed={isSelected}
                            className={`w-full text-left bg-light-surface rounded-lg border p-2.5 sm:p-gutter-md shadow-sm flex items-center gap-2.5 sm:gap-gutter-md transition-all duration-state-change active:scale-[0.985] ${
                              isSelected
                                ? 'border-brand-orange ring-2 ring-brand-orange/30 bg-brand-peach/20'
                                : 'border-light-outline-variant hover:border-brand-border-accent hover:shadow-md'
                            }`}
                          >
                            {/* 96x96px Rounded Food Thumbnail */}
                            <div className="w-24 h-24 rounded-md overflow-hidden bg-brand-peach shrink-0">
                              <DishImage
                                src={r.coverImageUrl}
                                alt={r.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Right Column: Full-Width Title (never truncated), Open 24/7 Pill on line beneath, Cuisine, Rating, Delivery Fee, ETA */}
                            <div className="min-w-0 flex-1 flex flex-col justify-center gap-1">
                              <h3 className="font-title text-[15.5px] sm:text-title-md leading-[20px] sm:leading-[22px] font-semibold text-light-on-surface break-words">
                                {r.name}
                              </h3>

                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                {r.isOpen247 && (
                                  <span className="px-2 py-0.5 bg-success-bg text-success-text rounded-full font-label text-[11px] font-semibold shrink-0 whitespace-nowrap leading-tight">
                                    Open 24/7
                                  </span>
                                )}
                                <span className="font-body text-[13.5px] sm:text-body-md leading-[18px] text-light-on-surface-variant">
                                  {r.cuisineLabel}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-label text-label-sm text-light-on-surface tabular-nums pt-0.5">
                                <span className="inline-flex items-center gap-0.5 text-light-on-surface">
                                  <span
                                    className="material-symbols-rounded filled text-[15px] text-light-primary"
                                    aria-hidden="true"
                                  >
                                    star
                                  </span>
                                  <span>{r.rating.toFixed(1)}</span>
                                </span>
                                <span
                                  className="text-light-on-surface-variant"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                                <span
                                  className={
                                    r.deliveryFee === 0
                                      ? 'text-success-text'
                                      : 'text-light-on-surface-variant'
                                  }
                                >
                                  {r.deliveryFeeLabel}
                                </span>
                                <span
                                  className="text-light-on-surface-variant"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                                <span className="text-light-on-surface-variant">
                                  {r.etaRange}
                                </span>
                              </div>
                            </div>

                            {/* Subtle Chevron Indicator */}
                            <span
                              className={`material-symbols-rounded text-[20px] sm:text-[22px] shrink-0 transition-transform ${
                                isSelected
                                  ? 'text-light-primary translate-x-0.5'
                                  : 'text-light-on-surface-variant'
                              }`}
                              aria-hidden="true"
                            >
                              chevron_right
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* Subtle Interactive Page Indicator Dots */}
              {restaurantPages.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Restaurant carousel pages"
                  className="flex items-center justify-center gap-1.5 pt-0.5"
                >
                  {restaurantPages.map((_, pageIdx) => {
                    const isActivePage = pageIdx === restaurantPageIndex;
                    return (
                      <button
                        key={`dot-${pageIdx}`}
                        type="button"
                        role="tab"
                        aria-selected={isActivePage}
                        aria-label={`Show restaurants page ${pageIdx + 1} of ${restaurantPages.length}`}
                        onClick={() => scrollToRestaurantPage(pageIdx)}
                        className={`h-1.5 rounded-full transition-all duration-state-change ${
                          isActivePage
                            ? 'w-6 bg-light-primary'
                            : 'w-1.5 bg-light-outline-variant hover:bg-brand-border-accent'
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </section>

            {/* Sticky Translucent Horizontal Category Rail with Swipe Psychology */}
            <nav
              aria-label="Menu categories"
              className="sticky top-[62px] z-10 bg-light-surface/92 backdrop-blur-md border-y border-light-outline-variant px-gutter-lg pt-gutter-xs pb-gutter-sm"
            >
              {scrollMeta.hasOverflow && (
                <div className="flex items-center justify-between gap-gutter-xs pb-1.5">
                  <span className="font-label text-[11px] uppercase tracking-wider text-light-on-surface-variant tabular-nums shrink-0">
                    {restaurant.name} ·{' '}
                    {availableCategories.findIndex((c) => c.id === selectedFoodFilter) + 1}/
                    {availableCategories.length}
                  </span>

                  {scrollMeta.canScrollRight ? (
                    <button
                      type="button"
                      onClick={() => scrollCategoryRail('right')}
                      className="min-h-[32px] max-w-full px-2.5 py-0.5 rounded-full bg-brand-peach border border-brand-border-accent/60 font-label text-[11px] text-light-on-primary-container inline-flex items-center gap-1 hover:bg-brand-apricot transition-all whitespace-nowrap min-w-0"
                    >
                      <span className="material-symbols-rounded text-[14px] shrink-0" aria-hidden="true">
                        swipe_left
                      </span>
                      <span className="truncate">
                        {hasInteractedRail ? 'More categories' : 'Swipe categories'}
                      </span>
                      <span className="material-symbols-rounded text-[14px] shrink-0" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollCategoryRail('left')}
                      className="min-h-[32px] px-2.5 py-0.5 rounded-full bg-light-surface-subtle border border-light-outline-variant font-label text-[11px] text-light-on-surface-variant inline-flex items-center gap-1 hover:bg-brand-peach whitespace-nowrap shrink-0"
                    >
                      <span className="material-symbols-rounded text-[14px]" aria-hidden="true">
                        arrow_back
                      </span>
                      <span>Back to start</span>
                    </button>
                  )}
                </div>
              )}

              <div className="relative">
                {scrollMeta.canScrollLeft && (
                  <button
                    type="button"
                    onClick={() => scrollCategoryRail('left')}
                    aria-label="Scroll categories left"
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-[40px] h-[40px] inline-flex items-center justify-start"
                  >
                    <span className="w-8 h-8 rounded-full bg-light-surface border border-brand-border-accent text-light-on-primary-container shadow-md inline-flex items-center justify-center">
                      <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                        chevron_left
                      </span>
                    </span>
                  </button>
                )}

                <div
                  ref={categoryRailRef}
                  onScroll={() => {
                    setHasInteractedRail(true);
                    updateRailMetrics();
                  }}
                  className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar snap-x snap-proximity pr-8"
                >
                  {availableCategories.map((category) => {
                    const isActive = !trimmedQuery && selectedFoodFilter === category.id;
                    return (
                      <button
                        key={category.id}
                        ref={(el) => {
                          categoryBtnRefs.current[category.id] = el;
                        }}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => {
                          setHasInteractedRail(true);
                          setSearchQuery('');
                          setSelectedFoodFilter(category.id);
                        }}
                        className={`snap-start shrink-0 min-h-[44px] px-gutter-lg py-gutter-sm rounded-full font-label text-label-md inline-flex items-center justify-center gap-1.5 transition-all duration-state-change whitespace-nowrap active:scale-[0.97] ${
                          isActive
                            ? 'bg-light-primary text-light-on-primary shadow-sm'
                            : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-brand-peach'
                        }`}
                      >
                        <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                          {category.icon}
                        </span>
                        <span>{category.id}</span>
                      </button>
                    );
                  })}
                </div>

                {scrollMeta.canScrollRight && (
                  <button
                    type="button"
                    onClick={() => scrollCategoryRail('right')}
                    aria-label="Scroll to see more categories"
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-[40px] h-[40px] inline-flex items-center justify-end"
                  >
                    <span className="w-8 h-8 rounded-full bg-brand-peach border border-brand-border-accent text-light-on-primary-container shadow-md inline-flex items-center justify-center">
                      <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                        chevron_right
                      </span>
                    </span>
                  </button>
                )}
              </div>
            </nav>

            {/* Food Dishes Feed */}
            <section id="menu-section" className="px-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-headline-lg text-light-on-surface truncate">
                  {trimmedQuery
                    ? `Matching Dishes (${filteredFoodItems.length})`
                    : `${restaurant.name} Menu`}
                </h3>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                  {filteredFoodItems.length} {filteredFoodItems.length === 1 ? 'dish' : 'dishes'}
                </span>
              </div>

              {filteredFoodItems.length === 0 ? (
                <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    No matching dishes found in restaurants.
                  </p>
                  {trimmedQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="min-h-[40px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-md inline-flex items-center gap-1"
                    >
                      <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                        close
                      </span>
                      <span>Clear search</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg">
                  {filteredFoodItems.map((item) => {
                    const qtyInOrder = getQtyInOrder(item.id);
                    const isSaved = savedDishIds.includes(item.id);
                    const stepVal = getStepper(item.id);
                    const itemRest =
                      RESTAURANTS.find((r) => r.id === item.restaurantId) || restaurant;

                    return (
                      <article
                        key={item.id}
                        className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col justify-between transition-shadow duration-state-change hover:shadow-md"
                      >
                        <div>
                          <div className="relative aspect-[16/10] bg-brand-peach overflow-hidden group">
                            <button
                              type="button"
                              onClick={() => openQuickView(item)}
                              aria-label={`Customize ${item.name}`}
                              className="block w-full h-full text-left focus:outline-none"
                            >
                              <DishImage
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </button>

                            <span className="pointer-events-none absolute top-gutter-md left-gutter-md px-gutter-md py-gutter-xs bg-light-surface/95 backdrop-blur-sm rounded-full font-label text-label-md text-light-on-surface shadow-sm whitespace-nowrap">
                              {item.category}
                            </span>

                            <button
                              type="button"
                              onClick={() => toggleSavedDish(item.id)}
                              aria-label={`Save ${item.name}`}
                              aria-pressed={isSaved}
                              className={`absolute top-gutter-sm right-gutter-sm w-[44px] h-[44px] bg-light-surface/95 backdrop-blur-sm rounded-full inline-flex items-center justify-center shadow-sm transition-all duration-state-change hover:bg-brand-peach active:scale-[0.92] ${
                                isSaved ? 'text-brand-red' : 'text-light-on-surface'
                              }`}
                            >
                              <span
                                className={`material-symbols-rounded text-[20px] ${
                                  isSaved ? 'filled' : ''
                                }`}
                                aria-hidden="true"
                              >
                                {isSaved ? 'favorite' : 'favorite_border'}
                              </span>
                            </button>

                            {qtyInOrder > 0 && (
                              <span className="pointer-events-none absolute bottom-gutter-md left-gutter-md px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-md shadow-sm tabular-nums whitespace-nowrap">
                                {qtyInOrder} in your order
                              </span>
                            )}
                          </div>

                          <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                            <header className="flex items-start justify-between gap-gutter-sm">
                              <button
                                type="button"
                                onClick={() => openQuickView(item)}
                                className="text-left font-title text-title-md text-light-on-surface inline-flex items-center gap-gutter-xs hover:text-brand-orange-deep transition-colors min-w-0"
                              >
                                <span className="truncate">{item.name}</span>
                                {item.isVerified && (
                                  <span
                                    className="material-symbols-rounded text-success-text text-[16px] shrink-0"
                                    aria-hidden="true"
                                  >
                                    verified
                                  </span>
                                )}
                              </button>
                              <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0 whitespace-nowrap">
                                {item.price.toFixed(2)} SAR
                              </span>
                            </header>

                            <p className="font-body text-body-md text-light-on-surface-variant text-pretty line-clamp-2">
                              {item.description}
                            </p>

                            <div className="flex items-center justify-between gap-gutter-sm">
                              <span className="font-label text-label-md text-success-text truncate">
                                {itemRest.deliveryFeeLabel} · {item.etaRange}
                              </span>
                              <button
                                type="button"
                                onClick={() => openQuickView(item)}
                                className="font-label text-label-sm uppercase text-light-on-primary-container hover:underline whitespace-nowrap shrink-0 min-h-[28px] inline-flex items-center gap-0.5"
                              >
                                <span>Customize</span>
                                <span className="material-symbols-rounded text-[14px]" aria-hidden="true">
                                  tune
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>

                        <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex flex-wrap sm:flex-nowrap items-center justify-between gap-gutter-sm">
                          <QuantityStepper
                            value={stepVal}
                            onChange={(nextValue) => setStepperValue(item.id, nextValue)}
                            onDecrement={() => adjustStepper(item.id, -1)}
                            onIncrement={() => adjustStepper(item.id, 1)}
                            itemLabel={item.name}
                          />

                          <button
                            type="button"
                            onClick={() => handleAdd(item.id)}
                            className="flex-1 min-w-[116px] min-h-[44px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.97] whitespace-nowrap"
                          >
                            <span>Add</span>
                            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                              add
                            </span>
                          </button>
                        </footer>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}

        {/* SHOP VERTICAL: Stores & Groceries Populated With Example Products */}
        {showShopSection && (
          <section
            id="stores-section"
            className="px-gutter-lg pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                  SAME-DAY STORE DELIVERY
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  Stores &amp; Groceries
                </h2>
              </div>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                {filteredStoreProducts.length} essentials ready
              </span>
            </div>

            {/* Partner Store Filter Chips */}
            <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setSelectedStoreId('all')}
                className={`shrink-0 min-h-[42px] px-gutter-md rounded-full font-label text-label-md inline-flex items-center gap-1.5 transition-all whitespace-nowrap active:scale-[0.97] ${
                  selectedStoreId === 'all'
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-brand-peach'
                }`}
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  storefront
                </span>
                <span>All Stores</span>
              </button>

              {PARTNER_STORES.map((store) => {
                const active = selectedStoreId === store.id;
                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => setSelectedStoreId(store.id)}
                    className={`shrink-0 min-h-[42px] px-gutter-md rounded-full font-label text-label-md inline-flex items-center gap-1.5 transition-all whitespace-nowrap active:scale-[0.97] ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-brand-peach'
                    }`}
                  >
                    <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                      {store.icon}
                    </span>
                    <span>{store.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Store Products Grid */}
            {filteredStoreProducts.length === 0 ? (
              <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg text-center">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  No matching store products found.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg">
                {filteredStoreProducts.map((product) => {
                  const qtyInOrder = getQtyInOrder(product.id);
                  const isSaved = savedDishIds.includes(product.id);
                  const stepVal = getStepper(product.id);
                  const store = PARTNER_STORES.find((s) => s.id === product.storeId);

                  return (
                    <article
                      key={product.id}
                      className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col justify-between transition-shadow duration-state-change hover:shadow-md"
                    >
                      <div>
                        <div className="relative aspect-[16/10] bg-brand-peach overflow-hidden">
                          <DishImage
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />

                          {product.badgeLabel && (
                            <span
                              className={`pointer-events-none absolute top-gutter-md left-gutter-md px-gutter-md py-gutter-xs rounded-full font-label text-label-sm shadow-sm whitespace-nowrap ${
                                product.badgeLabel === 'Best Seller'
                                  ? 'bg-light-primary text-light-on-primary'
                                  : product.badgeLabel === 'In Stock'
                                  ? 'bg-success-bg text-success-text'
                                  : 'bg-light-surface/95 text-light-on-primary-container border border-brand-border-accent'
                              }`}
                            >
                              {product.badgeLabel}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleSavedDish(product.id)}
                            aria-label={`Save ${product.name}`}
                            aria-pressed={isSaved}
                            className={`absolute top-gutter-sm right-gutter-sm w-[44px] h-[44px] bg-light-surface/95 backdrop-blur-sm rounded-full inline-flex items-center justify-center shadow-sm transition-all hover:bg-brand-peach active:scale-[0.92] ${
                              isSaved ? 'text-brand-red' : 'text-light-on-surface'
                            }`}
                          >
                            <span
                              className={`material-symbols-rounded text-[20px] ${
                                isSaved ? 'filled' : ''
                              }`}
                              aria-hidden="true"
                            >
                              {isSaved ? 'favorite' : 'favorite_border'}
                            </span>
                          </button>

                          {qtyInOrder > 0 && (
                            <span className="pointer-events-none absolute bottom-gutter-md left-gutter-md px-gutter-md py-gutter-xs bg-success-bg text-success-text rounded-full font-label text-label-md shadow-sm tabular-nums whitespace-nowrap">
                              {qtyInOrder} in cart
                            </span>
                          )}
                        </div>

                        <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                            {store?.name || 'Alabiq Express Mart'} · {product.etaRange}
                          </span>
                          <div className="flex items-start justify-between gap-gutter-sm">
                            <h3 className="font-title text-title-md text-light-on-surface">
                              {product.name}
                            </h3>
                            <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0 whitespace-nowrap">
                              {product.price.toFixed(2)} SAR
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex flex-wrap sm:flex-nowrap items-center justify-between gap-gutter-sm">
                        <QuantityStepper
                          value={stepVal}
                          onChange={(nextValue) => setStepperValue(product.id, nextValue)}
                          onDecrement={() => adjustStepper(product.id, -1)}
                          onIncrement={() => adjustStepper(product.id, 1)}
                          itemLabel={product.name}
                        />

                        <button
                          type="button"
                          onClick={() => handleAdd(product.id)}
                          className="flex-1 min-w-[116px] min-h-[44px] px-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-1 transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.97] whitespace-nowrap"
                        >
                          <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                            add_shopping_cart
                          </span>
                          <span>+ Add</span>
                        </button>
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Floating #F97316 Cart Bar anchored above Tab Bar on mobile, bottom-right on desktop */}
      <AnimatePresence>
        {totalCartItems > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="fixed bottom-[76px] lg:bottom-6 left-1/2 lg:left-auto lg:right-6 -translate-x-1/2 lg:translate-x-0 w-[calc(100%-32px)] max-w-[404px] z-30"
          >
            <button
              type="button"
              onClick={() => setIsCartSheetOpen(true)}
              className="w-full min-h-[52px] px-gutter-md sm:px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary rounded-lg shadow-lg flex items-center justify-between gap-gutter-sm transition-all duration-state-change hover:bg-light-secondary hover:text-light-on-secondary active:scale-[0.98]"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="px-gutter-sm py-gutter-xs bg-light-surface text-light-on-surface rounded-full font-label text-label-md tabular-nums whitespace-nowrap shrink-0">
                  {totalCartItems} {totalCartItems === 1 ? 'item' : 'items'}
                </span>
                <span className="font-label text-label-lg truncate">View Current Order</span>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0 whitespace-nowrap">
                <span className="font-mono text-mono-md tabular-nums">
                  {cartSubtotal.toFixed(2)} SAR
                </span>
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dish Quick-View & Kitchen Note Sheet */}
      <AnimatePresence>
        {quickViewItem && (
          <div
            className="fixed inset-0 z-50 flex flex-col justify-end lg:items-center lg:justify-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setQuickViewItem(null)}
              className="absolute inset-0 bg-light-on-background/35 backdrop-blur-[3px]"
              aria-hidden="true"
            />
            <motion.section
              initial={{ y: '100%', opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 34, mass: 0.9 }}
              className="relative z-10 w-full max-w-[430px] lg:max-w-[500px] mx-auto bg-light-surface rounded-t-xl lg:rounded-xl border-t lg:border border-light-outline-variant shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-brand-peach shrink-0">
                <DishImage
                  src={quickViewItem.imageUrl}
                  alt={quickViewItem.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setQuickViewItem(null)}
                  aria-label="Close dish customization"
                  className="absolute top-gutter-sm right-gutter-sm w-[44px] h-[44px] bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-brand-peach active:scale-[0.94]"
                >
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="p-gutter-lg flex-1 overflow-y-auto flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-md">
                  <div className="min-w-0">
                    <span className="font-label text-label-sm uppercase text-light-on-primary-container">
                      {quickViewItem.category} · {quickViewItem.etaRange}
                    </span>
                    <h2 id="quick-view-title" className="font-headline text-headline-lg text-light-on-surface mt-0.5">
                      {quickViewItem.name}
                    </h2>
                  </div>
                  <span className="font-mono text-title-md text-light-on-surface tabular-nums whitespace-nowrap shrink-0">
                    {quickViewItem.price.toFixed(2)} SAR
                  </span>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {quickViewItem.description}
                </p>

                <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <label
                    htmlFor="kitchen-note"
                    className="font-label text-label-md text-light-on-surface inline-flex items-center justify-between"
                  >
                    <span>Special instructions</span>
                    <span className="text-light-on-surface-variant font-body text-body-sm">Optional</span>
                  </label>
                  <textarea
                    id="kitchen-note"
                    rows={2}
                    maxLength={140}
                    value={quickViewNote}
                    onChange={(e) => setQuickViewNote(e.target.value)}
                    placeholder="e.g. No pickles, sauce on the side, call at gate..."
                    className="w-full px-gutter-md py-gutter-sm bg-light-surface-input border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-brand-orange-deep resize-none"
                  />
                </div>
              </div>

              <footer className="px-gutter-lg py-gutter-md pb-gutter-lg bg-light-surface border-t border-light-outline-variant flex flex-wrap sm:flex-nowrap items-center justify-between gap-gutter-sm">
                <QuantityStepper
                  value={quickViewQty}
                  onChange={(nextValue) => setQuickViewQty(nextValue)}
                  heightClass="h-[48px]"
                  itemLabel={quickViewItem.name}
                />

                <button
                  type="button"
                  onClick={handleQuickViewAdd}
                  className="flex-1 min-w-[180px] min-h-[48px] px-gutter-lg bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary hover:text-light-on-secondary transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
                >
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    add_shopping_cart
                  </span>
                  <span>Add to Order</span>
                  <span className="font-mono tabular-nums">
                    · {(quickViewItem.price * quickViewQty).toFixed(2)} SAR
                  </span>
                </button>
              </footer>
            </motion.section>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
