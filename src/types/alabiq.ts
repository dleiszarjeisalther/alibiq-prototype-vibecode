export type UserRole = 'customer' | 'rider';

export type ServiceVertical = 'food' | 'shop' | 'airport';

export type ScreenId =
  | 'landing'
  | 'storefront'
  | 'checkout'
  | 'tracking'
  | 'dashboard'
  | 'orders'
  | 'saved'
  | 'notifications'
  | 'settings'
  | 'how-it-works'
  | 'about'
  | 'airport-booking'
  | 'login'
  | 'register'
  | 'rider-dashboard'
  | 'rider-deliveries'
  | 'rider-live-route'
  | 'rider-earnings'
  | 'rider-profile'
  | 'rider-verification';

export type MenuCategory = 'Burgers' | 'Pizza' | 'Pasta' | 'Salads' | 'Desserts' | 'Drinks' | 'Grills' | 'Traditional';

export interface Restaurant {
  id: string;
  name: string;
  cuisineLabel: string;
  filterTags?: string[];
  tagline: string;
  rating: number;
  etaRange: string;
  deliveryFeeLabel: string;
  deliveryFee: number;
  neighborhood: string;
  isOpen247: boolean;
  coverImageUrl: string;
}

export interface PartnerStore {
  id: string;
  name: string;
  categoryLabel: string;
  etaRange: string;
  neighborhood: string;
  icon: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  storeId?: string;
  vertical: 'food' | 'shop';
  name: string;
  description: string;
  price: number;
  category: MenuCategory | 'Groceries' | 'Electronics' | 'Pharmacy';
  badgeLabel?: string;
  imageUrl: string;
  isVerified: boolean;
  etaRange: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  note?: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  street: string;
  icon: 'location_on' | 'work' | 'home';
  isDefault: boolean;
}

export type PaymentMethodId = 'apple-pay' | 'card' | 'cod';

export type AirportDirection = 'home-to-airport' | 'airport-to-home';

export type AirportPaymentMethod = 'stc-pay' | 'cash';

export interface AirportBookingInput {
  direction: AirportDirection;
  terminal: string;
  pickupDateTime: string;
  address: string;
  streetOptional?: string;
  buildingOptional?: string;
  passengerName: string;
  whatsapp: string;
  paymentMethod: AirportPaymentMethod;
  stcScreenshotName?: string;
}

export type OrderStage = 'Confirmed' | 'Preparing' | 'Picked Up' | 'Arriving' | 'Delivered';

export interface CustomerOrder {
  id: string;
  serviceType: ServiceVertical;
  restaurantName: string;
  items: CartItem[];
  totalSar: number;
  paymentMethodLabel: string;
  deliveryAddress: string;
  stage: OrderStage;
  etaMins: number;
  distanceKm: number;
  riderName: string;
  riderRating: number;
  riderVehicle: string;
  riderWhatsapp?: string;
  placedAt: string;
  customerRating?: number;
  airportMeta?: {
    direction: AirportDirection;
    terminal: string;
    pickupDateTime: string;
    paymentStatusLabel: string;
  };
}

export type DeliveryStatus = 'offer' | 'active' | 'completed';

export interface RiderDelivery {
  id: string;
  orderCode: string;
  serviceType: ServiceVertical;
  status: DeliveryStatus;
  statusBadge: string;
  itemCount: number;
  payoutSar: number;
  pickupName: string;
  pickupDistanceKm?: string;
  dropoffAddress: string;
  customerName: string;
  customerWhatsapp?: string;
  paymentType: 'Prepaid' | 'Cash on Delivery' | 'STC Pay Verified' | 'Collect 119.31 SAR Cash';
  etaText: string;
  completedAt?: string;
  airportDetails?: {
    direction: AirportDirection;
    terminal: string;
    serviceAddress: string;
    scheduledTime: string;
  };
}

export interface PayoutEntry {
  id: string;
  title: string;
  timestamp: string;
  amountSar: number;
  isPositive: boolean;
  statusLabel: 'Completed' | 'Settled' | 'Requested';
}

export type DriverVerificationStatus = 'pending' | 'verified';

export type KycDocStatus = 'not_uploaded' | 'uploaded' | 'verified';

export interface KycDocument {
  id: string;
  title: string;
  status: KycDocStatus;
  fileName?: string;
  updatedAt?: string;
}

export interface UserProfile {
  name: string;
  firstName?: string;
  lastName?: string;
  shortName: string;
  initial: string;
  email: string;
  phone: string;
  whatsapp?: string;
  dob?: string;
  gender?: string;
  role: UserRole;
  nationalId?: string;
  vehicleType?: string;
  plateNumber?: string;
  riderId?: string;
  verificationStatus?: DriverVerificationStatus;
}

export interface RegistrationPayload {
  role: UserRole;
  firstName: string;
  lastName: string;
  mobile: string;
  whatsapp: string;
  dob: string;
  gender: string;
  email: string;
  nationalId?: string;
  vehicleType?: string;
  plateNumber?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  icon: string;
  targetScreen?: ScreenId;
}

export interface CustomerSettings {
  orderUpdates: boolean;
  riderArrivalPush: boolean;
  contactlessDropoff: boolean;
  promoAlerts: boolean;
}
