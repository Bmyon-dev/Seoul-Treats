import {
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  query,
  where,
  getDocs,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// Generates a short, friendly tracking ID like "STN-7K2P9Q"
export function generateTrackingId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars (0,O,1,I)
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `STN-${code}`;
}

export const ORDER_STATUS = {
  AWAITING_PAYMENT: "awaiting_payment", // online flow, not yet confirmed
  WHATSAPP_PENDING: "whatsapp_pending", // sent to WhatsApp, not yet confirmed
  PAID: "paid",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

/**
 * Creates a new order document in Firestore.
 * @param {object} orderData - { items, customer, deliveryPoint, total, channel }
 * @returns {Promise<{trackingId: string, id: string}>}
 */
export async function createOrder(orderData) {
  const trackingId = generateTrackingId();

  const docRef = await addDoc(collection(db, "orders"), {
    trackingId,
    items: orderData.items, // [{ id, name, price, qty }]
    customer: orderData.customer, // { name, phone, email }
    deliveryPoint: orderData.deliveryPoint,
    subtotal: orderData.subtotal,
    deliveryFee: orderData.deliveryFee,
    total: orderData.total,
    channel: orderData.channel, // "whatsapp" | "online"
    status:
      orderData.channel === "whatsapp"
        ? ORDER_STATUS.WHATSAPP_PENDING
        : ORDER_STATUS.AWAITING_PAYMENT,
    reviewRequested: false,
    createdAt: serverTimestamp(),
  });

  return { trackingId, id: docRef.id };
}

export async function getOrderByTrackingId(trackingId, email) {
  const q = query(
    collection(db, "orders"),
    where("trackingId", "==", trackingId.toUpperCase().trim())
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;

  const order = snap.docs[0];
  const data = order.data();

  // Light verification: email must match what was provided at checkout
  if (
    email &&
    data.customer?.email?.toLowerCase().trim() !== email.toLowerCase().trim()
  ) {
    return null;
  }

  return { id: order.id, ...data };
}

export async function getAllOrders() {
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateOrderStatus(orderId, status) {
  await updateDoc(doc(db, "orders", orderId), { status });
}

export async function getOrderById(orderId) {
  const snap = await getDoc(doc(db, "orders", orderId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}
