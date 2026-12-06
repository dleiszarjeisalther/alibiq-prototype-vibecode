import type { ScreenId } from '../types/alabiq.ts';

export const SITE_NAME = 'Alabiq';
export const DEFAULT_SITE_URL = 'https://alabiq.sa';
export const SOCIAL_IMAGE_PATH = '/assets/brand/alabiq-logo-full.webp';
export const SOCIAL_IMAGE_WIDTH = 726;
export const SOCIAL_IMAGE_HEIGHT = 511;

export interface SeoPage {
  path: string;
  title: string;
  description: string;
  indexable: boolean;
}

export const SEO_PAGES: Record<ScreenId, SeoPage> = {
  landing: {
    path: '/',
    title: 'Alabiq | Food, Stores & Airport Pick & Drop in Saudi Arabia',
    description:
      'Order from local restaurants, shop stores, and book airport pick & drop with Alabiq. Clear SAR pricing and live tracking across Saudi Arabia.',
    indexable: true,
  },
  about: {
    path: '/about/',
    title: 'About Alabiq | Food, Stores & Airport Transfers',
    description:
      'Learn how Alabiq connects customers, restaurants, stores, riders, and drivers through one local delivery and airport transfer marketplace.',
    indexable: true,
  },
  'how-it-works': {
    path: '/how-it-works/',
    title: 'How Alabiq Works | Customers, Merchants & Riders',
    description:
      'See how customers, merchants, riders, and drivers use Alabiq to order, deliver, and book airport pick & drop with clear SAR pricing.',
    indexable: true,
  },
  login: {
    path: '/login/',
    title: 'Sign In | Alabiq',
    description: 'Sign in to your Alabiq customer or rider account.',
    indexable: false,
  },
  register: {
    path: '/register/',
    title: 'Create an Account | Alabiq',
    description: 'Create an Alabiq customer or delivery rider account.',
    indexable: false,
  },
  storefront: {
    path: '/app/explore/',
    title: 'Explore Restaurants and Stores | Alabiq',
    description: 'Browse restaurants, local stores and delivery options in the Alabiq app.',
    indexable: false,
  },
  checkout: {
    path: '/app/checkout/',
    title: 'Checkout | Alabiq',
    description: 'Review your Alabiq order and delivery details.',
    indexable: false,
  },
  tracking: {
    path: '/app/order-tracking/',
    title: 'Order Tracking | Alabiq',
    description: 'View delivery progress and order updates in the Alabiq app.',
    indexable: false,
  },
  dashboard: {
    path: '/app/home/',
    title: 'Customer Home | Alabiq',
    description: 'View your Alabiq customer home and available delivery services.',
    indexable: false,
  },
  orders: {
    path: '/app/orders/',
    title: 'My Orders | Alabiq',
    description: 'Review your Alabiq orders and order details.',
    indexable: false,
  },
  saved: {
    path: '/app/saved/',
    title: 'Saved Items | Alabiq',
    description: 'View saved restaurants, stores and menu items in the Alabiq app.',
    indexable: false,
  },
  notifications: {
    path: '/app/notifications/',
    title: 'Notifications | Alabiq',
    description: 'View order and account notifications in the Alabiq app.',
    indexable: false,
  },
  settings: {
    path: '/app/settings/',
    title: 'Account Settings | Alabiq',
    description: 'Manage your Alabiq account preferences.',
    indexable: false,
  },
  'airport-booking': {
    path: '/app/airport-pick-and-drop/',
    title: 'Airport Pick-Up and Drop-Off Booking | Alabiq',
    description: 'Book an airport pick-up or drop-off in the Alabiq app.',
    indexable: false,
  },
  'rider-dashboard': {
    path: '/rider/dashboard/',
    title: 'Rider Dashboard | Alabiq',
    description: 'Manage delivery availability and assignments in the Alabiq rider app.',
    indexable: false,
  },
  'rider-deliveries': {
    path: '/rider/deliveries/',
    title: 'Rider Deliveries | Alabiq',
    description: 'View delivery offers and active assignments in the Alabiq rider app.',
    indexable: false,
  },
  'rider-live-route': {
    path: '/rider/live-route/',
    title: 'Rider Live Route | Alabiq',
    description: 'View route details for an active Alabiq delivery.',
    indexable: false,
  },
  'rider-earnings': {
    path: '/rider/earnings/',
    title: 'Rider Earnings | Alabiq',
    description: 'Review delivery earnings in the Alabiq rider app.',
    indexable: false,
  },
  'rider-profile': {
    path: '/rider/profile/',
    title: 'Rider Profile | Alabiq',
    description: 'View rider profile details in the Alabiq rider app.',
    indexable: false,
  },
  'rider-verification': {
    path: '/rider/verification/',
    title: 'Rider Verification | Alabiq',
    description: 'Manage delivery rider verification documents in the Alabiq app.',
    indexable: false,
  },
};

export const INDEXABLE_SCREENS: ScreenId[] = ['landing', 'about', 'how-it-works'];

const SCREEN_BY_PATH = new Map(
  Object.entries(SEO_PAGES).map(([screen, page]) => [normalizePath(page.path), screen as ScreenId])
);

function normalizePath(path: string): string {
  if (path === '/') return path;
  return path.replace(/\/+$/, '');
}

export function getScreenForPath(path: string): ScreenId | undefined {
  return SCREEN_BY_PATH.get(normalizePath(path));
}

export function getPathForScreen(screen: ScreenId): string {
  return SEO_PAGES[screen].path;
}

export function normalizeSiteUrl(value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`VITE_SITE_URL must be an absolute URL. Received: ${value}`);
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error('VITE_SITE_URL must use http or https.');
  }

  return url.origin;
}

export function getCanonicalUrl(siteUrl: string, screen: ScreenId): string {
  return new URL(SEO_PAGES[screen].path, siteUrl).toString();
}

export function getStructuredData(screen: ScreenId, siteUrl: string): object | null {
  const page = SEO_PAGES[screen];
  if (!page.indexable) return null;

  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const canonicalUrl = getCanonicalUrl(siteUrl, screen);
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: SITE_NAME,
      url: siteUrl,
      logo: new URL(SOCIAL_IMAGE_PATH, siteUrl).toString(),
      areaServed: {
        '@type': 'Country',
        name: 'Saudi Arabia',
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: SITE_NAME,
      url: siteUrl,
      inLanguage: 'en-SA',
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      name: page.title,
      description: page.description,
      url: canonicalUrl,
      inLanguage: 'en-SA',
      isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
    },
  ];

  if (screen === 'landing') {
    graph.push({
      '@type': 'Service',
      name: 'Alabiq local delivery marketplace',
      serviceType: 'Food and local-store delivery, plus airport pick-up and drop-off',
      areaServed: {
        '@type': 'Country',
        name: 'Saudi Arabia',
      },
      provider: { '@id': organizationId },
    });
  }

  if (screen === 'about' || screen === 'how-it-works') {
    const breadcrumbName = screen === 'about' ? 'About Alabiq' : 'How it works';
    const breadcrumbId = `${canonicalUrl}#breadcrumb`;
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: breadcrumbName,
          item: canonicalUrl,
        },
      ],
    });
    graph[2] = {
      ...graph[2],
      breadcrumb: { '@id': breadcrumbId },
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
