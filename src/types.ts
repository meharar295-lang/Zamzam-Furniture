export type ProductCategory = 'Living' | 'Dining' | 'Bedroom' | 'Storage' | 'Accents';

export type OrderStatus = 'Confirmed' | 'Crafting' | 'In Transit' | 'Delivered' | 'Cancelled';

export type PaymentMethod = 'Cash on Delivery' | 'Bank Wire';

export type StudioTemplateId =
  | 'fountain-crest'
  | 'atelier-plaque'
  | 'salon-plan'
  | 'armchair-elevation';

export type StudioBackground = 'midnight' | 'alabaster' | 'walnut' | 'transparent';

export type AppView = 'home' | 'catalog';

export type DashboardTab = 'overview' | 'orders' | 'wishlist' | 'designs' | 'profile';

export interface ProductFinish {
  id: string;
  label: string;
  swatchHex: string;
  priceDelta: number;
  skuSuffix: string;
}

export type ElevationKind = 'coffee-table' | 'floor-lamp' | 'console-desk' | 'arch-mirror';

export interface Product {
  id: string;
  skuBase: string;
  name: string;
  category: ProductCategory;
  shortTag?: string;
  price: number;
  leadTime: string;
  dimensions: string;
  materials: string;
  description: string;
  craftNote: string;
  imageUrl?: string;
  elevationKind?: ElevationKind;
  featured?: boolean;
  finishes: ProductFinish[];
}

export interface CartItem {
  productId: string;
  sku: string;
  name: string;
  category: ProductCategory;
  finish: string;
  swatchHex: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  elevationKind?: ElevationKind;
}

export interface UserProfile {
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  postalCode: string;
  notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface WishlistItem {
  userId: string;
  productId: string;
  productName: string;
  category: ProductCategory;
  finish: string;
  price: number;
  createdAt?: unknown;
}

export interface OrderRecord {
  id: string;
  userId: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  subtotal: number;
  tax: number;
  shippingFee: number;
  total: number;
  itemCount: number;
  summary: string;
  recipientName: string;
  phone: string;
  addressLine: string;
  city: string;
  postalCode: string;
  notes: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface OrderItemRecord {
  id: string;
  orderId: string;
  userId: string;
  productId: string;
  sku: string;
  name: string;
  finish: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface LayerDesignRecord {
  id: string;
  userId: string;
  title: string;
  templateId: StudioTemplateId;
  background: StudioBackground;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headlineText: string;
  sublineText: string;
  monogramText: string;
  layerOrder: string[];
  hiddenLayerIds: string[];
  createdAtMs: number;
  updatedAtMs: number;
}
