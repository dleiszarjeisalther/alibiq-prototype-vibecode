import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AIRPORT_FARE,
  ALL_CATALOG_ITEMS,
  EMPTY_KYC_DOCUMENTS,
  INITIAL_ADDRESSES,
  INITIAL_CART_QUANTITIES,
  INITIAL_CUSTOMER,
  INITIAL_KYC_DOCUMENTS,
  INITIAL_LIVE_ORDER,
  INITIAL_PAYOUTS,
  INITIAL_RIDER,
  INITIAL_RIDER_DELIVERIES,
  PARTNER_STORES,
  RESTAURANTS,
} from '../data/mockData';
import {
  AirportBookingInput,
  AppNotification,
  CartItem,
  CustomerOrder,
  CustomerSettings,
  KycDocument,
  MenuCategory,
  OrderStage,
  PaymentMethodId,
  PayoutEntry,
  RegistrationPayload,
  RiderDelivery,
  SavedAddress,
  ScreenId,
  UserProfile,
  UserRole,
} from '../types/alabiq';
import { getPathForScreen, getScreenForPath } from '../seo/routes';

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'default' | 'success' | 'danger';
}

export interface ConfirmDialogOptions {
  title: string;
  description: string;
  confirmLabel: string;
  confirmIcon?: string;
  cancelLabel?: string;
  tone?: 'primary' | 'danger';
  icon?: string;
  onConfirm: () => void;
}

interface AppContextValue {
  // Navigation & Role
  role: UserRole;
  isAuthenticated: boolean;
  activeScreen: ScreenId;
  navigate: (screen: ScreenId) => void;
  registerRolePreset: UserRole;
  openRegistration: (rolePreset?: UserRole) => void;
  switchRolePortal: (nextRole: UserRole) => void;
  loginUser: (email: string, roleHint?: UserRole, fullName?: string) => void;
  registerAccount: (payload: RegistrationPayload) => void;
  logoutUser: () => void;
  requestLogout: () => void;

  // Confirmation Dialog
  confirmDialog: ConfirmDialogOptions | null;
  requestConfirm: (options: ConfirmDialogOptions) => void;
  closeConfirmDialog: () => void;

  // Sound Alerts
  soundAlertsEnabled: boolean;
  toggleSoundAlerts: () => void;

  // User profiles
  customerProfile: UserProfile;
  riderProfile: UserProfile;

  // Storefront, Super-App Verticals & Cart
  activeVertical: 'all' | 'food' | 'shop';
  setActiveVertical: (v: 'all' | 'food' | 'shop') => void;
  activeRestaurantId: string;
  setActiveRestaurantId: (id: string) => void;
  selectedStoreId: string;
  setSelectedStoreId: (id: string) => void;
  selectedCategory: MenuCategory;
  setSelectedCategory: (cat: MenuCategory) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cartItems: CartItem[];
  totalCartItems: number;
  cartSubtotal: number;
  addToCart: (itemId: string, quantity: number, note?: string) => void;
  updateCartItemQty: (itemId: string, nextQty: number) => void;
  removeFromCart: (itemId: string) => void;

  // Saved / Wishlist
  savedDishIds: string[];
  toggleSavedDish: (itemId: string) => void;

  // Bottom Sheets & Drawers
  isCartSheetOpen: boolean;
  setIsCartSheetOpen: (open: boolean) => void;
  isAccountSheetOpen: boolean;
  setIsAccountSheetOpen: (open: boolean) => void;
  isMoreSheetOpen: boolean;
  setIsMoreSheetOpen: (open: boolean) => void;

  // Notifications & Settings
  notifications: AppNotification[];
  unreadNotificationCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  customerSettings: CustomerSettings;
  toggleCustomerSetting: (key: keyof CustomerSettings) => void;

  // Addresses & Checkout
  addresses: SavedAddress[];
  defaultAddress: SavedAddress;
  setDefaultAddress: (addressId: string) => void;
  addAddress: (label: string, street: string) => void;
  updateAddress: (id: string, label: string, street: string) => void;
  paymentMethod: PaymentMethodId;
  setPaymentMethod: (method: PaymentMethodId) => void;

  // Customer Orders, Airport Bookings & Tracking
  orders: CustomerOrder[];
  activeTrackingOrder: CustomerOrder | null;
  setActiveTrackingOrderId: (orderId: string) => void;
  placeOrder: () => CustomerOrder | null;
  bookAirportRide: (booking: AirportBookingInput) => CustomerOrder;
  advanceOrderStage: (orderId: string) => void;
  rateOrder: (orderId: string, stars: number) => void;
  reorderItems: (orderId: string) => void;

  // Rider Portal & KYC Verification State
  isRiderOnline: boolean;
  toggleRiderOnline: () => void;
  kycDocuments: KycDocument[];
  uploadKycDocument: (docId: string, fileName: string) => void;
  refreshKycStatus: () => void;
  riderDeliveries: RiderDelivery[];
  activeRiderDelivery: RiderDelivery | null;
  acceptDeliveryOffer: (deliveryId: string) => void;
  declineDeliveryOffer: (deliveryId: string) => void;
  completeRiderDelivery: (deliveryId: string) => void;
  todayEarningsSar: number;
  availableBalanceSar: number;
  thisWeekEarningsSar: number;
  completedTripsCount: number;
  cashoutRequested: boolean;
  requestCashout: () => void;
  payouts: PayoutEntry[];

  // Toast / Quick feedback
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'default' | 'success' | 'danger') => void;
}

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Order #ALB-4821 is 8 mins away',
    body: 'Dleiszar Jeisalther Lagariza is approaching with your order from Smash & Grill.',
    time: 'Just now',
    unread: true,
    icon: 'two_wheeler',
    targetScreen: 'tracking',
  },
  {
    id: 'notif-2',
    title: 'Airport Pick & Drop fixed fare: 119.31 SAR',
    body: 'Book reliable door-to-terminal rides for King Khalid Intl Terminals 1–5 with STC Pay or Cash.',
    time: '14 mins ago',
    unread: true,
    icon: 'flight_takeoff',
    targetScreen: 'airport-booking',
  },
  {
    id: 'notif-3',
    title: 'Free delivery unlocked',
    body: 'Enjoy 0.00 SAR delivery fees on featured restaurants and express stores all evening.',
    time: 'Today, 6:30 PM',
    unread: false,
    icon: 'local_offer',
    targetScreen: 'storefront',
  },
];

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{
  children: React.ReactNode;
  initialScreen?: ScreenId;
}> = ({ children, initialScreen }) => {
  const [role, setRole] = useState<UserRole>('customer');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeScreen, setActiveScreen] = useState<ScreenId>(() =>
    initialScreen ||
    (typeof window === 'undefined'
      ? 'landing'
      : getScreenForPath(window.location.pathname) || 'landing')
  );
  const isInitialRouteSync = useRef(true);
  const [registerRolePreset, setRegisterRolePreset] = useState<UserRole>('customer');

  const [customerProfile, setCustomerProfile] = useState<UserProfile>(INITIAL_CUSTOMER);
  const [riderProfile, setRiderProfile] = useState<UserProfile>(INITIAL_RIDER);
  const [kycDocuments, setKycDocuments] = useState<KycDocument[]>(INITIAL_KYC_DOCUMENTS);

  const [soundAlertsEnabled, setSoundAlertsEnabled] = useState<boolean>(true);
  const [activeVertical, setActiveVertical] = useState<'all' | 'food' | 'shop'>('all');
  const [activeRestaurantId, setActiveRestaurantId] = useState<string>(RESTAURANTS[0].id);
  const [selectedStoreId, setSelectedStoreId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Burgers');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    INITIAL_CART_QUANTITIES.map(({ itemId, qty }) => ({
      menuItem: ALL_CATALOG_ITEMS.find((m) => m.id === itemId)!,
      quantity: qty,
    })).filter((c) => Boolean(c.menuItem))
  );

  const [savedDishIds, setSavedDishIds] = useState<string[]>(['burger-truffle', 'store-sukkary-dates']);

  const [isCartSheetOpen, setIsCartSheetOpenState] = useState<boolean>(false);
  const [isAccountSheetOpen, setIsAccountSheetOpenState] = useState<boolean>(false);
  const [isMoreSheetOpen, setIsMoreSheetOpenState] = useState<boolean>(false);

  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [customerSettings, setCustomerSettings] = useState<CustomerSettings>({
    orderUpdates: true,
    riderArrivalPush: true,
    contactlessDropoff: false,
    promoAlerts: true,
  });

  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('apple-pay');

  const [orders, setOrders] = useState<CustomerOrder[]>([INITIAL_LIVE_ORDER]);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string>(INITIAL_LIVE_ORDER.id);

  // Rider state
  const [isRiderOnline, setIsRiderOnline] = useState<boolean>(true);
  const [riderDeliveries, setRiderDeliveries] = useState<RiderDelivery[]>(INITIAL_RIDER_DELIVERIES);
  const [todayEarningsSar, setTodayEarningsSar] = useState<number>(142.5);
  const [availableBalanceSar, setAvailableBalanceSar] = useState<number>(1284.5);
  const [thisWeekEarningsSar, setThisWeekEarningsSar] = useState<number>(486.0);
  const [completedTripsCount, setCompletedTripsCount] = useState<number>(9);
  const [cashoutRequested, setCashoutRequested] = useState<boolean>(false);
  const [payouts, setPayouts] = useState<PayoutEntry[]>(INITIAL_PAYOUTS);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogOptions | null>(null);

  useEffect(() => {
    const path = getPathForScreen(activeScreen);
    if (window.location.pathname !== path) {
      const updateHistory = isInitialRouteSync.current ? 'replaceState' : 'pushState';
      window.history[updateHistory]({ screen: activeScreen }, '', path);
    }
    isInitialRouteSync.current = false;
  }, [activeScreen]);

  useEffect(() => {
    const onPopState = () => {
      const screen = getScreenForPath(window.location.pathname);
      if (screen) {
        setActiveScreen(screen);
      } else {
        window.history.replaceState({ screen: 'landing' }, '', getPathForScreen('landing'));
        setActiveScreen('landing');
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = (text: string, tone: 'default' | 'success' | 'danger' = 'default') => {
    setToast({ id: Date.now(), text, tone });
  };

  const requestConfirm = (options: ConfirmDialogOptions) => {
    setConfirmDialog(options);
  };

  const closeConfirmDialog = () => {
    setConfirmDialog(null);
  };

  const toggleSoundAlerts = () => {
    setSoundAlertsEnabled((prev) => {
      const next = !prev;
      showToast(next ? 'Sound alerts turned on' : 'Sound alerts muted');
      return next;
    });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const setIsCartSheetOpen = (open: boolean) => {
    if (open) {
      setIsAccountSheetOpenState(false);
      setIsMoreSheetOpenState(false);
    }
    setIsCartSheetOpenState(open);
  };

  const setIsAccountSheetOpen = (open: boolean) => {
    if (open) {
      setIsCartSheetOpenState(false);
      setIsMoreSheetOpenState(false);
    }
    setIsAccountSheetOpenState(open);
  };

  const setIsMoreSheetOpen = (open: boolean) => {
    if (open) {
      setIsCartSheetOpenState(false);
      setIsAccountSheetOpenState(false);
    }
    setIsMoreSheetOpenState(open);
  };

  const navigate = (screen: ScreenId) => {
    setIsCartSheetOpenState(false);
    setIsAccountSheetOpenState(false);
    setIsMoreSheetOpenState(false);
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRegistration = (rolePreset: UserRole = 'customer') => {
    setRegisterRolePreset(rolePreset);
    setIsCartSheetOpenState(false);
    setIsAccountSheetOpenState(false);
    setIsMoreSheetOpenState(false);
    setActiveScreen('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchRolePortal = (nextRole: UserRole) => {
    setIsCartSheetOpenState(false);
    setIsAccountSheetOpenState(false);
    setIsMoreSheetOpenState(false);
    setRole(nextRole);
    setIsAuthenticated(true);
    setActiveScreen(nextRole === 'rider' ? 'rider-dashboard' : 'storefront');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loginUser = (email: string, roleHint?: UserRole, fullName?: string) => {
    const lower = email.trim().toLowerCase();
    const resolvedRole: UserRole =
      roleHint || (lower.includes('dle') || lower.includes('rider') ? 'rider' : 'customer');

    if (resolvedRole === 'rider') {
      if (fullName && fullName.trim()) {
        const cleanName = fullName.trim();
        setRiderProfile((prev) => ({
          ...prev,
          name: cleanName,
          shortName: cleanName,
          initial: cleanName.charAt(0).toUpperCase(),
          email: email || prev.email,
        }));
      }
      setRole('rider');
      setIsAuthenticated(true);
      setActiveScreen('rider-dashboard');
      showToast('Signed in to Alabiq Rider', 'success');
    } else {
      if (fullName && fullName.trim()) {
        const cleanName = fullName.trim();
        setCustomerProfile((prev) => ({
          ...prev,
          name: cleanName,
          shortName: cleanName,
          initial: cleanName.charAt(0).toUpperCase(),
          email: email || prev.email,
        }));
      }
      setRole('customer');
      setIsAuthenticated(true);
      setActiveScreen('storefront');
      showToast('Welcome back to Alabiq', 'success');
    }
  };

  const registerAccount = (payload: RegistrationPayload) => {
    const fullName = `${payload.firstName.trim()} ${payload.lastName.trim()}`.trim();
    const initial = fullName.charAt(0).toUpperCase() || 'A';

    if (payload.role === 'rider') {
      setRiderProfile({
        name: fullName,
        firstName: payload.firstName.trim(),
        lastName: payload.lastName.trim(),
        shortName: fullName,
        initial,
        email: payload.email.trim(),
        phone: payload.mobile.trim(),
        whatsapp: payload.whatsapp.trim(),
        dob: payload.dob,
        gender: payload.gender,
        role: 'rider',
        nationalId: payload.nationalId?.trim() || '1084729310',
        vehicleType: payload.vehicleType || 'Sedan',
        plateNumber: payload.plateNumber?.trim().toUpperCase() || 'ABC 1234',
        riderId: `RDR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        verificationStatus: 'pending',
      });
      setKycDocuments(EMPTY_KYC_DOCUMENTS.map((doc) => ({ ...doc })));
      setIsRiderOnline(false);
      setRole('rider');
      setIsAuthenticated(true);
      setActiveScreen('rider-verification');
      showToast('Driver account created! Upload your 6 verification documents.', 'success');
    } else {
      setCustomerProfile({
        name: fullName,
        firstName: payload.firstName.trim(),
        lastName: payload.lastName.trim(),
        shortName: fullName,
        initial,
        email: payload.email.trim(),
        phone: payload.mobile.trim(),
        whatsapp: payload.whatsapp.trim(),
        dob: payload.dob,
        gender: payload.gender,
        role: 'customer',
      });
      setRole('customer');
      setIsAuthenticated(true);
      setActiveScreen('storefront');
      showToast(`Welcome to Alabiq, ${payload.firstName.trim()}!`, 'success');
    }
  };

  const uploadKycDocument = (docId: string, fileName: string) => {
    setKycDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? { ...doc, status: 'uploaded', fileName, updatedAt: 'Just now' }
          : doc
      )
    );
    showToast(`Uploaded ${fileName}`, 'success');
  };

  const refreshKycStatus = () => {
    const uploadedCount = kycDocuments.filter((d) => d.status !== 'not_uploaded').length;
    if (uploadedCount < kycDocuments.length) {
      const remaining = kycDocuments.length - uploadedCount;
      showToast(
        `${uploadedCount}/6 documents uploaded. Upload ${remaining} more ${
          remaining === 1 ? 'document' : 'documents'
        } for admin approval.`
      );
      return;
    }

    setKycDocuments((prev) => prev.map((d) => ({ ...d, status: 'verified', updatedAt: 'Verified' })));
    setRiderProfile((prev) => ({ ...prev, verificationStatus: 'verified' }));
    setIsRiderOnline(true);
    showToast('Admin approved! Your driver account is now Verified Partner ✓', 'success');
  };

  const logoutUser = () => {
    setIsCartSheetOpenState(false);
    setIsAccountSheetOpenState(false);
    setIsMoreSheetOpenState(false);
    setIsAuthenticated(false);
    setActiveScreen('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const requestLogout = () => {
    requestConfirm({
      title: 'Log out of Alabiq?',
      description:
        'You will be signed out of your current session. Your saved addresses and order history remain stored.',
      confirmLabel: 'Log Out',
      confirmIcon: 'logout',
      icon: 'logout',
      tone: 'danger',
      onConfirm: logoutUser,
    });
  };

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked as read', 'success');
  };

  const toggleCustomerSetting = (key: keyof CustomerSettings) => {
    setCustomerSettings((prev) => {
      const nextVal = !prev[key];
      showToast('Preference updated', 'success');
      return { ...prev, [key]: nextVal };
    });
  };

  const totalCartItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0),
    [cartItems]
  );

  const addToCart = (itemId: string, quantity: number, note?: string) => {
    const found = ALL_CATALOG_ITEMS.find((m) => m.id === itemId);
    const safeQty = Math.min(99, Math.max(1, Math.round(quantity)));
    if (!found || Number.isNaN(quantity) || quantity <= 0) return;

    setCartItems((prev) => {
      const existing = prev.find((c) => c.menuItem.id === itemId);
      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === itemId
            ? {
                ...c,
                quantity: Math.min(99, c.quantity + safeQty),
                note: note?.trim() ? note.trim() : c.note,
              }
            : c
        );
      }
      return [...prev, { menuItem: found, quantity: safeQty, note: note?.trim() || undefined }];
    });
    showToast(`Added ${safeQty} × ${found.name}`, 'success');
  };

  const updateCartItemQty = (itemId: string, nextQty: number) => {
    if (Number.isNaN(nextQty) || nextQty <= 0) {
      setCartItems((prev) => prev.filter((c) => c.menuItem.id !== itemId));
      return;
    }
    const clampedQty = Math.min(99, Math.max(1, Math.round(nextQty)));
    setCartItems((prev) =>
      prev.map((c) => (c.menuItem.id === itemId ? { ...c, quantity: clampedQty } : c))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCartItems((prev) => prev.filter((c) => c.menuItem.id !== itemId));
  };

  const toggleSavedDish = (itemId: string) => {
    setSavedDishIds((prev) => {
      const exists = prev.includes(itemId);
      const next = exists ? prev.filter((id) => id !== itemId) : [...prev, itemId];
      showToast(exists ? 'Removed from Saved' : 'Saved to favorites');
      return next;
    });
  };

  const defaultAddress = useMemo(
    () => addresses.find((a) => a.isDefault) || addresses[0],
    [addresses]
  );

  const setDefaultAddress = (addressId: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === addressId })));
    showToast('Default delivery address updated', 'success');
  };

  const addAddress = (label: string, street: string) => {
    const newId = `addr-${Date.now()}`;
    setAddresses((prev) => [
      ...prev.map((a) => ({ ...a, isDefault: false })),
      {
        id: newId,
        label: label.trim() || 'Other',
        street: street.trim(),
        icon: label.toLowerCase().includes('work') ? 'work' : 'location_on',
        isDefault: true,
      },
    ]);
    showToast('New address saved as default', 'success');
  };

  const updateAddress = (id: string, label: string, street: string) => {
    setAddresses((prev) =>
      prev.map((a) => (a.id === id ? { ...a, label: label.trim(), street: street.trim() } : a))
    );
    showToast('Address updated', 'success');
  };

  const activeTrackingOrder = useMemo(
    () => orders.find((o) => o.id === activeTrackingOrderId) || orders[0] || null,
    [orders, activeTrackingOrderId]
  );

  const placeOrder = (): CustomerOrder | null => {
    if (cartItems.length === 0) return null;
    const hasShopItems = cartItems.some((c) => c.menuItem.vertical === 'shop');
    const firstStoreId = cartItems.find((c) => c.menuItem.storeId)?.menuItem.storeId;
    const store = PARTNER_STORES.find((s) => s.id === firstStoreId);
    const restaurant = RESTAURANTS.find((r) => r.id === activeRestaurantId) || RESTAURANTS[0];
    const sourceName =
      hasShopItems && store
        ? store.name
        : hasShopItems
        ? 'Alabiq Express Mart'
        : restaurant.name;

    const orderNum = 4822 + orders.length;
    const paymentLabel =
      paymentMethod === 'apple-pay'
        ? 'Apple Pay'
        : paymentMethod === 'card'
        ? 'Mada / Credit Card (•••• 4821)'
        : 'Cash on Delivery';

    const newOrder: CustomerOrder = {
      id: hasShopItems ? `#SHP-${orderNum}` : `#ALB-${orderNum}`,
      serviceType: hasShopItems ? 'shop' : 'food',
      restaurantName: sourceName,
      items: cartItems.map((c) => ({ ...c })),
      totalSar: Number(cartSubtotal.toFixed(2)),
      paymentMethodLabel: paymentLabel,
      deliveryAddress: defaultAddress.street,
      stage: 'Arriving',
      etaMins: 12,
      distanceKm: 3.4,
      riderName: riderProfile.shortName,
      riderRating: 4.9,
      riderVehicle: riderProfile.vehicleType || 'Toyota Camry · KSA 4821 B',
      riderWhatsapp: riderProfile.whatsapp || riderProfile.phone,
      placedAt: 'Just now',
    };

    const newDispatch: RiderDelivery = {
      id: `del-${Date.now()}`,
      orderCode: newOrder.id,
      serviceType: newOrder.serviceType,
      status: 'offer',
      statusBadge: `${hasShopItems ? 'STORE OFFER' : 'FOOD OFFER'} · ${newOrder.id}`,
      itemCount: cartItems.reduce((s, c) => s + c.quantity, 0),
      payoutSar: hasShopItems ? 22.0 : 20.0,
      pickupName: sourceName,
      pickupDistanceKm: '1.6 km',
      dropoffAddress: defaultAddress.street,
      customerName: customerProfile.name,
      customerWhatsapp: customerProfile.whatsapp || customerProfile.phone,
      paymentType: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Prepaid',
      etaText: '12 mins away',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setRiderDeliveries((prev) => [newDispatch, ...prev]);
    setActiveTrackingOrderId(newOrder.id);
    setCartItems([]);
    setActiveScreen('tracking');
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Order ${newOrder.id} confirmed`,
        body: `${sourceName} received your order. Estimated arrival in ${newOrder.etaMins} mins.`,
        time: 'Just now',
        unread: true,
        icon: hasShopItems ? 'shopping_bag' : 'two_wheeler',
        targetScreen: 'tracking',
      },
      ...prev,
    ]);
    showToast(`Order ${newOrder.id} placed! Tracking live.`, 'success');
    return newOrder;
  };

  const bookAirportRide = (booking: AirportBookingInput): CustomerOrder => {
    const orderNum = 4831 + orders.length;
    const isHomeToAirport = booking.direction === 'home-to-airport';
    const fullAddress = [booking.address, booking.streetOptional, booking.buildingOptional]
      .filter((part) => Boolean(part && part.trim()))
      .join(', ');
    const paymentStatusLabel =
      booking.paymentMethod === 'stc-pay'
        ? 'STC Pay Verified'
        : `Collect ${AIRPORT_FARE.total.toFixed(2)} SAR Cash`;

    const directionLabel = isHomeToAirport ? 'Home → Airport' : 'Airport → Home';

    const newAirportOrder: CustomerOrder = {
      id: `#AIR-${orderNum}`,
      serviceType: 'airport',
      restaurantName: `${directionLabel} · ${booking.terminal.split(' — ')[0]}`,
      items: [],
      totalSar: AIRPORT_FARE.total,
      paymentMethodLabel:
        booking.paymentMethod === 'stc-pay' ? 'STC Pay Transfer' : 'Cash at Pickup',
      deliveryAddress: isHomeToAirport ? booking.terminal : fullAddress,
      stage: 'Picked Up',
      etaMins: 14,
      distanceKm: 26.4,
      riderName: riderProfile.shortName,
      riderRating: 4.9,
      riderVehicle: `${riderProfile.vehicleType || 'Sedan'} · ${riderProfile.plateNumber || 'KSA 4821 B'}`,
      riderWhatsapp: riderProfile.whatsapp || riderProfile.phone,
      placedAt: booking.pickupDateTime || 'Scheduled',
      airportMeta: {
        direction: booking.direction,
        terminal: booking.terminal,
        pickupDateTime: booking.pickupDateTime,
        paymentStatusLabel,
      },
    };

    const newRiderOffer: RiderDelivery = {
      id: `del-air-${Date.now()}`,
      orderCode: newAirportOrder.id,
      serviceType: 'airport',
      status: 'offer',
      statusBadge: directionLabel,
      itemCount: 1,
      payoutSar: 85.0,
      pickupName: isHomeToAirport ? fullAddress : booking.terminal,
      pickupDistanceKm: '2.4 km',
      dropoffAddress: isHomeToAirport ? booking.terminal : fullAddress,
      customerName: booking.passengerName || customerProfile.name,
      customerWhatsapp: booking.whatsapp || customerProfile.whatsapp || customerProfile.phone,
      paymentType:
        booking.paymentMethod === 'stc-pay' ? 'STC Pay Verified' : 'Collect 119.31 SAR Cash',
      etaText: booking.pickupDateTime || 'Scheduled pickup',
      airportDetails: {
        direction: booking.direction,
        terminal: booking.terminal,
        serviceAddress: fullAddress,
        scheduledTime: booking.pickupDateTime,
      },
    };

    setOrders((prev) => [newAirportOrder, ...prev]);
    setRiderDeliveries((prev) => [newRiderOffer, ...prev]);
    setActiveTrackingOrderId(newAirportOrder.id);
    setActiveScreen('tracking');
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Airport Ride ${newAirportOrder.id} confirmed`,
        body: `${directionLabel} (${booking.terminal}) · ${paymentStatusLabel}. Driver ${riderProfile.shortName} assigned.`,
        time: 'Just now',
        unread: true,
        icon: 'flight_takeoff',
        targetScreen: 'tracking',
      },
      ...prev,
    ]);
    showToast(`Airport ride ${newAirportOrder.id} booked! Tracking driver live.`, 'success');
    return newAirportOrder;
  };

  const advanceOrderStage = (orderId: string) => {
    const orderStages: OrderStage[] = ['Confirmed', 'Preparing', 'Picked Up', 'Arriving', 'Delivered'];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = orderStages.indexOf(o.stage);
        if (idx === -1 || idx >= orderStages.length - 1) return o;
        const nextStage = orderStages[idx + 1];
        const nextEta =
          nextStage === 'Preparing'
            ? 24
            : nextStage === 'Picked Up'
            ? 14
            : nextStage === 'Arriving'
            ? 8
            : 0;
        const nextDist =
          nextStage === 'Preparing'
            ? 4.8
            : nextStage === 'Picked Up'
            ? 4.1
            : nextStage === 'Arriving'
            ? 3.4
            : 0;
        showToast(
          nextStage === 'Delivered'
            ? `${o.serviceType === 'airport' ? 'Airport trip' : 'Order'} ${o.id} completed!`
            : `${o.id} is now ${nextStage}`,
          nextStage === 'Delivered' ? 'success' : 'default'
        );
        return { ...o, stage: nextStage, etaMins: nextEta, distanceKm: nextDist };
      })
    );
  };

  const rateOrder = (orderId: string, stars: number) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, customerRating: stars } : o))
    );
    showToast(`Rated ${stars} ★ — thank you for your feedback!`, 'success');
  };

  const reorderItems = (orderId: string) => {
    const found = orders.find((o) => o.id === orderId);
    if (!found) return;
    if (found.serviceType === 'airport' || found.items.length === 0) {
      navigate('airport-booking');
      return;
    }

    const applyReorder = () => {
      setCartItems(found.items.map((item) => ({ ...item })));
      setIsCartSheetOpen(true);
      showToast(`Loaded ${found.items.length} items into your cart`, 'success');
    };

    if (cartItems.length > 0) {
      requestConfirm({
        title: 'Replace current cart?',
        description: `You already have ${totalCartItems} ${
          totalCartItems === 1 ? 'item' : 'items'
        } in your cart. Reordering ${found.id} will replace your current bag.`,
        confirmLabel: 'Replace & Reorder',
        confirmIcon: 'replay',
        icon: 'replay',
        tone: 'primary',
        onConfirm: applyReorder,
      });
      return;
    }

    applyReorder();
  };

  const activeRiderDelivery = useMemo(
    () => riderDeliveries.find((d) => d.status === 'active') || null,
    [riderDeliveries]
  );

  const toggleRiderOnline = () => {
    if (!isRiderOnline && riderProfile.verificationStatus === 'pending') {
      showToast('Complete your 6-document verification before going online.', 'danger');
      navigate('rider-verification');
      return;
    }

    if (isRiderOnline && activeRiderDelivery) {
      requestConfirm({
        title: 'Go offline with active delivery?',
        description: `You currently have ${activeRiderDelivery.orderCode} in progress. Going offline pauses new dispatch offers while you finish this drop-off.`,
        confirmLabel: 'Go Offline',
        confirmIcon: 'sensors_off',
        icon: 'sensors_off',
        tone: 'danger',
        onConfirm: () => {
          setIsRiderOnline(false);
          showToast('You are now Offline');
        },
      });
      return;
    }

    setIsRiderOnline((prev) => {
      const next = !prev;
      showToast(next ? 'You are now Online' : 'You are now Offline');
      return next;
    });
  };

  const acceptDeliveryOffer = (deliveryId: string) => {
    if (riderProfile.verificationStatus === 'pending') {
      showToast('Driver accounts require admin approval before accepting rides.', 'danger');
      navigate('rider-verification');
      return;
    }

    setRiderDeliveries((prev) =>
      prev.map((d) =>
        d.id === deliveryId
          ? {
              ...d,
              status: 'active',
              statusBadge:
                d.serviceType === 'airport'
                  ? `Active · ${d.airportDetails?.direction === 'airport-to-home' ? 'Airport → Home' : 'Home → Airport'}`
                  : 'En Route to Customer',
              orderCode: d.orderCode.startsWith('Order') ? d.orderCode : `Order ${d.orderCode}`,
            }
          : d
      )
    );
    showToast('Job accepted — added to Active route', 'success');
  };

  const declineDeliveryOffer = (deliveryId: string) => {
    setRiderDeliveries((prev) => prev.filter((d) => d.id !== deliveryId));
    showToast('Dispatch offer declined');
  };

  const completeRiderDelivery = (deliveryId: string) => {
    const target = riderDeliveries.find((d) => d.id === deliveryId);
    if (!target || target.status === 'completed') return;

    const nowText = 'Completed just now';
    setRiderDeliveries((prev) =>
      prev.map((d) =>
        d.id === deliveryId
          ? {
              ...d,
              status: 'completed',
              statusBadge: 'Delivered',
              completedAt: nowText,
            }
          : d
      )
    );
    setTodayEarningsSar((prev) => Number((prev + target.payoutSar).toFixed(2)));
    setAvailableBalanceSar((prev) => Number((prev + target.payoutSar).toFixed(2)));
    setThisWeekEarningsSar((prev) => Number((prev + target.payoutSar).toFixed(2)));
    setCompletedTripsCount((prev) => prev + 1);
    setPayouts((prev) => [
      {
        id: `pay-${Date.now()}`,
        title: `${target.orderCode.replace('Order ', '')} · ${target.pickupName}`,
        timestamp: 'Just now',
        amountSar: target.payoutSar,
        isPositive: true,
        statusLabel: 'Completed',
      },
      ...prev,
    ]);
    showToast(`Completed — ${target.payoutSar.toFixed(2)} SAR earned`, 'success');
  };

  const requestCashout = () => {
    if (cashoutRequested) return;
    setCashoutRequested(true);
    showToast(
      `Payout requested (${availableBalanceSar.toLocaleString('en-US', {
        minimumFractionDigits: 2,
      })} SAR)`,
      'success'
    );
  };

  const value: AppContextValue = {
    role,
    isAuthenticated,
    activeScreen,
    navigate,
    registerRolePreset,
    openRegistration,
    switchRolePortal,
    loginUser,
    registerAccount,
    logoutUser,
    requestLogout,
    confirmDialog,
    requestConfirm,
    closeConfirmDialog,
    soundAlertsEnabled,
    toggleSoundAlerts,
    customerProfile,
    riderProfile,
    activeVertical,
    setActiveVertical,
    activeRestaurantId,
    setActiveRestaurantId,
    selectedStoreId,
    setSelectedStoreId,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    cartItems,
    totalCartItems,
    cartSubtotal,
    addToCart,
    updateCartItemQty,
    removeFromCart,
    savedDishIds,
    toggleSavedDish,
    isCartSheetOpen,
    setIsCartSheetOpen,
    isAccountSheetOpen,
    setIsAccountSheetOpen,
    isMoreSheetOpen,
    setIsMoreSheetOpen,
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
    customerSettings,
    toggleCustomerSetting,
    addresses,
    defaultAddress,
    setDefaultAddress,
    addAddress,
    updateAddress,
    paymentMethod,
    setPaymentMethod,
    orders,
    activeTrackingOrder,
    setActiveTrackingOrderId,
    placeOrder,
    bookAirportRide,
    advanceOrderStage,
    rateOrder,
    reorderItems,
    isRiderOnline,
    toggleRiderOnline,
    kycDocuments,
    uploadKycDocument,
    refreshKycStatus,
    riderDeliveries,
    activeRiderDelivery,
    acceptDeliveryOffer,
    declineDeliveryOffer,
    completeRiderDelivery,
    todayEarningsSar,
    availableBalanceSar,
    thisWeekEarningsSar,
    completedTripsCount,
    cashoutRequested,
    requestCashout,
    payouts,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
