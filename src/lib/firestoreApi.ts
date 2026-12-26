import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from './firebase';
import type {
  CartItem,
  LayerDesignRecord,
  OrderItemRecord,
  OrderRecord,
  PaymentMethod,
  Product,
  StudioBackground,
  StudioTemplateId,
  UserProfile,
  WishlistItem,
} from '../types';

const ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
const HEX_PATTERN = /^#[0-9a-fA-F]{3,8}$/;
const ORDER_NUM_PATTERN = /^ZZ-[0-9]{4,8}$/;

function clampStr(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

function toMs(value: unknown): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  if (typeof value === 'number') return value;
  return Date.now();
}

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const id = `${prefix}_${Date.now().toString(36)}_${rand}`.replace(/[^a-zA-Z0-9_\-]/g, '');
  return id.slice(0, 64);
}

// ---------- User Profile (Isolated PII under users/{uid}/profile/info) ----------

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  if (!ID_PATTERN.test(uid)) return null;
  const path = `users/${uid}/profile/info`;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'profile', 'info'));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      userId: String(data.userId || uid),
      fullName: String(data.fullName || ''),
      email: String(data.email || ''),
      phone: String(data.phone || ''),
      addressLine: String(data.addressLine || ''),
      city: String(data.city || ''),
      postalCode: String(data.postalCode || ''),
      notes: String(data.notes || ''),
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserProfile(
  uid: string,
  input: Omit<UserProfile, 'userId' | 'createdAt' | 'updatedAt'>,
  existsAlready: boolean
): Promise<void> {
  const path = `users/${uid}/profile/info`;
  const ref = doc(db, 'users', uid, 'profile', 'info');
  const fullName = clampStr(input.fullName || 'Client', 120) || 'Client';
  const email = clampStr(input.email || '', 160);
  const phone = clampStr(input.phone || '', 40);
  const addressLine = clampStr(input.addressLine || '', 240);
  const city = clampStr(input.city || '', 80);
  const postalCode = clampStr(input.postalCode || '', 24);
  const notes = clampStr(input.notes || '', 400);

  try {
    if (existsAlready) {
      await updateDoc(ref, {
        fullName,
        email,
        phone,
        addressLine,
        city,
        postalCode,
        notes,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: uid,
        fullName,
        email,
        phone,
        addressLine,
        city,
        postalCode,
        notes,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existsAlready ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

// ---------- Wishlist ----------

export async function fetchWishlist(uid: string): Promise<WishlistItem[]> {
  const path = `users/${uid}/wishlist`;
  try {
    const q = query(
      collection(db, 'users', uid, 'wishlist'),
      where('userId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        userId: String(data.userId),
        productId: String(data.productId),
        productName: String(data.productName),
        category: data.category,
        finish: String(data.finish),
        price: Number(data.price),
        createdAt: data.createdAt,
      } as WishlistItem;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addWishlistItem(
  uid: string,
  product: Product,
  finishLabel: string,
  unitPrice: number
): Promise<WishlistItem> {
  const path = `users/${uid}/wishlist/${product.id}`;
  const payload = {
    userId: uid,
    productId: product.id,
    productName: clampStr(product.name, 120),
    category: product.category,
    finish: clampStr(finishLabel, 80),
    price: Math.max(0, Math.min(500000, Number(unitPrice))),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'users', uid, 'wishlist', product.id), payload);
    return {
      ...payload,
      createdAt: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeWishlistItem(uid: string, productId: string): Promise<void> {
  const path = `users/${uid}/wishlist/${productId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'wishlist', productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------- Orders & Atomic Line Items ----------

export interface CreateOrderInput {
  items: CartItem[];
  paymentMethod: PaymentMethod;
  recipientName: string;
  phone: string;
  addressLine: string;
  city: string;
  postalCode: string;
  notes: string;
  subtotal: number;
  tax: number;
  shippingFee: number;
  total: number;
}

export async function createOrderAtomic(
  uid: string,
  input: CreateOrderInput
): Promise<OrderRecord> {
  const orderId = makeSafeId('ord');
  const numericSuffix = Math.floor(100000 + Math.random() * 899999).toString();
  const orderNumber = `ZZ-${numericSuffix}`;
  if (!ORDER_NUM_PATTERN.test(orderNumber)) {
    throw new Error('Invalid order number format generated.');
  }

  const totalCount = input.items.reduce((sum, item) => sum + item.quantity, 0);
  const firstItem = input.items[0];
  const summaryRaw =
    input.items.length === 1
      ? `${firstItem.name} (${firstItem.finish}) × ${firstItem.quantity}`
      : `${firstItem.name} + ${input.items.length - 1} more (${totalCount} items)`;
  const summary = clampStr(summaryRaw, 240);

  const batch = writeBatch(db);
  const orderRef = doc(db, 'orders', orderId);

  const orderDoc = {
    userId: uid,
    orderNumber,
    status: 'Confirmed' as const,
    paymentMethod: input.paymentMethod,
    subtotal: Number(input.subtotal.toFixed(2)),
    tax: Number(input.tax.toFixed(2)),
    shippingFee: Number(input.shippingFee.toFixed(2)),
    total: Number(input.total.toFixed(2)),
    itemCount: totalCount,
    summary,
    recipientName: clampStr(input.recipientName, 120),
    phone: clampStr(input.phone, 40),
    addressLine: clampStr(input.addressLine, 240),
    city: clampStr(input.city, 80),
    postalCode: clampStr(input.postalCode, 24),
    notes: clampStr(input.notes, 400),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  batch.set(orderRef, orderDoc);

  input.items.forEach((item, idx) => {
    const itemId = `item_${idx + 1}_${item.productId}`.replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 64);
    const itemRef = doc(db, 'orders', orderId, 'items', itemId);
    batch.set(itemRef, {
      orderId,
      userId: uid,
      productId: item.productId,
      sku: clampStr(item.sku, 40),
      name: clampStr(item.name, 120),
      finish: clampStr(item.finish, 80),
      unitPrice: Number(item.unitPrice.toFixed(2)),
      quantity: item.quantity,
      lineTotal: Number((item.unitPrice * item.quantity).toFixed(2)),
    });
  });

  try {
    await batch.commit();
    const now = Date.now();
    return {
      id: orderId,
      userId: uid,
      orderNumber,
      status: 'Confirmed',
      paymentMethod: input.paymentMethod,
      subtotal: orderDoc.subtotal,
      tax: orderDoc.tax,
      shippingFee: orderDoc.shippingFee,
      total: orderDoc.total,
      itemCount: totalCount,
      summary,
      recipientName: orderDoc.recipientName,
      phone: orderDoc.phone,
      addressLine: orderDoc.addressLine,
      city: orderDoc.city,
      postalCode: orderDoc.postalCode,
      notes: orderDoc.notes,
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `orders/${orderId}`);
  }
}

export async function fetchUserOrders(uid: string): Promise<OrderRecord[]> {
  const path = 'orders';
  try {
    const q = query(
      collection(db, 'orders'),
      where('userId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    const rows = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId),
        orderNumber: String(data.orderNumber),
        status: data.status,
        paymentMethod: data.paymentMethod,
        subtotal: Number(data.subtotal),
        tax: Number(data.tax),
        shippingFee: Number(data.shippingFee),
        total: Number(data.total),
        itemCount: Number(data.itemCount),
        summary: String(data.summary),
        recipientName: String(data.recipientName),
        phone: String(data.phone),
        addressLine: String(data.addressLine),
        city: String(data.city),
        postalCode: String(data.postalCode),
        notes: String(data.notes || ''),
        createdAtMs: toMs(data.createdAt),
        updatedAtMs: toMs(data.updatedAt),
      } as OrderRecord;
    });
    rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
    return rows;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchOrderItems(uid: string, orderId: string): Promise<OrderItemRecord[]> {
  const path = `orders/${orderId}/items`;
  try {
    const q = query(
      collection(db, 'orders', orderId, 'items'),
      where('userId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        orderId: String(data.orderId),
        userId: String(data.userId),
        productId: String(data.productId),
        sku: String(data.sku),
        name: String(data.name),
        finish: String(data.finish),
        unitPrice: Number(data.unitPrice),
        quantity: Number(data.quantity),
        lineTotal: Number(data.lineTotal),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function cancelUserOrder(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status: 'Cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ---------- Saved Layer Studio Designs ----------

export interface SaveLayerDesignInput {
  id?: string;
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
}

function normalizeHex(hex: string, fallback: string): string {
  return HEX_PATTERN.test(hex) ? hex : fallback;
}

export async function fetchLayerDesigns(uid: string): Promise<LayerDesignRecord[]> {
  const path = 'layerDesigns';
  try {
    const q = query(
      collection(db, 'layerDesigns'),
      where('userId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    const list = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId),
        title: String(data.title),
        templateId: data.templateId as StudioTemplateId,
        background: data.background as StudioBackground,
        primaryColor: String(data.primaryColor),
        secondaryColor: String(data.secondaryColor),
        accentColor: String(data.accentColor),
        headlineText: String(data.headlineText || ''),
        sublineText: String(data.sublineText || ''),
        monogramText: String(data.monogramText || ''),
        layerOrder: Array.isArray(data.layerOrder) ? data.layerOrder.map(String) : [],
        hiddenLayerIds: Array.isArray(data.hiddenLayerIds) ? data.hiddenLayerIds.map(String) : [],
        createdAtMs: toMs(data.createdAt),
        updatedAtMs: toMs(data.updatedAt),
      } as LayerDesignRecord;
    });
    list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveLayerDesign(
  uid: string,
  input: SaveLayerDesignInput
): Promise<LayerDesignRecord> {
  const isUpdate = Boolean(input.id && ID_PATTERN.test(input.id));
  const designId = isUpdate ? (input.id as string) : makeSafeId('dsn');
  const path = `layerDesigns/${designId}`;
  const ref = doc(db, 'layerDesigns', designId);

  const core = {
    title: clampStr(input.title || 'Untitled Design', 100) || 'Untitled Design',
    templateId: input.templateId,
    background: input.background,
    primaryColor: normalizeHex(input.primaryColor, '#C9A456'),
    secondaryColor: normalizeHex(input.secondaryColor, '#1D3354'),
    accentColor: normalizeHex(input.accentColor, '#F3EFE6'),
    headlineText: clampStr(input.headlineText, 60),
    sublineText: clampStr(input.sublineText, 80),
    monogramText: clampStr(input.monogramText, 16),
    layerOrder: input.layerOrder.slice(0, 24).map((s) => clampStr(s, 64)),
    hiddenLayerIds: input.hiddenLayerIds.slice(0, 24).map((s) => clampStr(s, 64)),
  };

  try {
    if (isUpdate) {
      await updateDoc(ref, {
        ...core,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: uid,
        ...core,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    const now = Date.now();
    return {
      id: designId,
      userId: uid,
      ...core,
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteLayerDesign(designId: string): Promise<void> {
  const path = `layerDesigns/${designId}`;
  try {
    await deleteDoc(doc(db, 'layerDesigns', designId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
