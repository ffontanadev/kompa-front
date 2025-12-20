// API Endpoints

const API_BASE_URL = 'http://localhost:3000/api';
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH: `${API_BASE_URL}/auth/refresh`,
    FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
    RESET_PASSWORD: `${API_BASE_URL}/auth/reset-password`,
    VERIFY_EMAIL: `${API_BASE_URL}/auth/verify-email`,
    VERIFY_PHONE: `${API_BASE_URL}/auth/verify-phone`,
  },
  // Users
  USERS: {
    ME: `${API_BASE_URL}/users/me`,
    PROFILE: `${API_BASE_URL}/users/profile`,
    ADDRESSES: `${API_BASE_URL}/users/addresses`,
    PAYMENT_METHODS: `${API_BASE_URL}/users/payment-methods`,
  },
  // Products
  PRODUCTS: {
    LIST: `${API_BASE_URL}/products`,
    DETAIL: (id: number) => `${API_BASE_URL}/products/${id}`,
    CREATE: `${API_BASE_URL}/products`,
    UPDATE: (id: number) => `${API_BASE_URL}/products/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/products/${id}`,
    QUESTIONS: (id: number) => `${API_BASE_URL}/products/${id}/questions`,
  },
  // Categories
  CATEGORIES: {
    LIST: `${API_BASE_URL}/categories`,
    DETAIL: (id: number) => `${API_BASE_URL}/categories/${id}`,
  },
  // Cart
  CART: {
    GET: `${API_BASE_URL}/cart`,
    ADD: `${API_BASE_URL}/cart/items`,
    UPDATE: (itemId: number) => `${API_BASE_URL}/cart/items/${itemId}`,
    REMOVE: (itemId: number) => `${API_BASE_URL}/cart/items/${itemId}`,
    CLEAR: `${API_BASE_URL}/cart`,
  },
  // Orders
  ORDERS: {
    LIST: `${API_BASE_URL}/orders`,
    DETAIL: (id: number) => `${API_BASE_URL}/orders/${id}`,
    CREATE: `${API_BASE_URL}/orders`,
    CANCEL: (id: number) => `${API_BASE_URL}/orders/${id}/cancel`,
  },
  // Seller
  SELLER: {
    DASHBOARD: `${API_BASE_URL}/seller/dashboard`,
    PRODUCTS: `${API_BASE_URL}/seller/products`,
    ORDERS: `${API_BASE_URL}/seller/orders`,
    REVIEWS: `${API_BASE_URL}/seller/reviews`,
    QUESTIONS: `${API_BASE_URL}/seller/questions`,
  },
  // Reviews
  REVIEWS: {
    CREATE: `${API_BASE_URL}/reviews`,
    LIST: (productId: number) => `${API_BASE_URL}/products/${productId}/reviews`,
    PENDING: `${API_BASE_URL}/reviews/pending`,
  },
  // Shipping
  SHIPPING: {
    CALCULATE: `${API_BASE_URL}/shipping/calculate`,
    TRACK: (trackingNumber: string) => `${API_BASE_URL}/shipping/track/${trackingNumber}`,
  },
  // Support
  SUPPORT: {
    TICKETS: `${API_BASE_URL}/support/tickets`,
    TICKET: (id: number) => `${API_BASE_URL}/support/tickets/${id}`,
    ARTICLES: `${API_BASE_URL}/support/articles`,
  },
} as const;

// Route Paths
export const ROUTES = {
  HOME: '/',

  // Auth
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  VERIFY_EMAIL: '/verify-email',

  // User Profile
  PROFILE: '/profile',
  PROFILE_ADDRESSES: '/profile/addresses',
  PROFILE_SECURITY: '/profile/security',
  PROFILE_PAYMENT_METHODS: '/profile/payment-methods',

  // Products
  SEARCH: '/search',
  CATEGORY: (id: string | number = ':categoryId') => `/category/${id}`,
  PRODUCT: (id: string | number = ':productId') => `/product/${id}`,

  // Cart & Checkout
  CART: '/cart',
  CHECKOUT: '/checkout',
  CHECKOUT_SUCCESS: (orderId: string | number = ':orderId') => `/checkout/success/${orderId}`,

  // Orders
  ORDERS: '/orders',
  ORDER_DETAIL: (id: string | number = ':orderId') => `/orders/${id}`,

  // Seller
  SELLER_DASHBOARD: '/seller/dashboard',
  SELLER_PRODUCTS: '/seller/products',
  SELLER_PRODUCT_NEW: '/seller/products/new',
  SELLER_PRODUCT_EDIT: (id: string | number = ':productId') => `/seller/products/${id}/edit`,
  SELLER_ORDERS: '/seller/orders',
  SELLER_REVIEWS: '/seller/reviews',
  SELLER_QUESTIONS: '/seller/questions',

  // Reviews
  REVIEWS_PENDING: '/reviews/pending',
  REVIEW_WRITE: (orderItemId: string | number = ':orderItemId') => `/reviews/write/${orderItemId}`,
  SELLER_REVIEWS_PUBLIC: (sellerId: string | number = ':sellerId') => `/seller/${sellerId}/reviews`,

  // Support
  HELP: '/help',
  HELP_ARTICLE: (articleId: string | number = ':articleId') => `/help/article/${articleId}`,
  SUPPORT_CONTACT: '/support/contact',
  SUPPORT_TICKETS: '/support/tickets',
  SUPPORT_TICKET: (ticketId: string | number = ':ticketId') => `/support/ticket/${ticketId}`,

  // Tracking
  TRACKING: (trackingNumber: string = ':trackingNumber') => `/tracking/${trackingNumber}`,
} as const;

// Order Status Labels
export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING_PAYMENT: 'Pending Payment',
  PAID: 'Paid',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded',
};

// Order Status Colors
export const ORDER_STATUS_COLORS: Record<string, string> = {
  PENDING_PAYMENT: 'warning',
  PAID: 'primary',
  PROCESSING: 'primary',
  SHIPPED: 'secondary',
  DELIVERED: 'success',
  CANCELLED: 'error',
  REFUNDED: 'error',
};

// Product Condition Labels
export const PRODUCT_CONDITION_LABELS: Record<string, string> = {
  NEW: 'New',
  USED: 'Used',
  REFURBISHED: 'Refurbished',
};

// Document Type Labels
export const DOCUMENT_TYPE_LABELS: Record<string, string> = {
  CI: 'Cédula de Identidad',
  RUT: 'RUT',
  PASSPORT: 'Passport',
};

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Image Placeholders
export const PLACEHOLDER_IMAGES = {
  PRODUCT: '/images/placeholder-product.png',
  AVATAR: '/images/placeholder-avatar.png',
  CATEGORY: '/images/placeholder-category.png',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  CART_GUEST: 'kompa_guest_cart',
  RECENT_SEARCHES: 'kompa_recent_searches',
  VIEWED_PRODUCTS: 'kompa_viewed_products',
} as const;