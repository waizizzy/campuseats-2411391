import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase.js";

// Available order statuses.
export const STATUSES = ["Received", "Preparing", "Ready", "Collected"];

// Create one order per vendor, all in a single batch.
export async function placeOrders(user, cart, details) {
  const byVendor = new Map();

  for (const line of cart) {
    const vendorId = line.item.vendorId;
    const lines = byVendor.get(vendorId) ?? [];
    byVendor.set(vendorId, [...lines, line]);
  }

  const batch = writeBatch(db);

  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, "orders"));

    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].item.vendorName,
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,
      items: lines.map(({ item, qty }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
      })),
      total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
      status: "Received",
      createdAt: serverTimestamp(),
    });
  }

  await batch.commit();
}

// Listen only to the signed-in student's orders.
export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(collection(db, "orders"), where("studentUid", "==", uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? Date.now()) -
          (a.createdAt?.toMillis?.() ?? Date.now()),
      );

      onData(orders);
    },
    onError,
  );
}

// Listen only to orders belonging to this vendor owner.
export function subscribeToVendorOrders(ownerUid, onData, onError) {
  const q = query(
    collection(db, "orders"),
    where("vendorOwnerUid", "==", ownerUid),
  );

  return onSnapshot(
    q,
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })),
      ),
    onError,
  );
}

// Update an order's status.
export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, "orders", orderId), { status });

// Change the pickup time of an existing order.
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, "orders", orderId), { pickupTime });
}

// Cancel an existing order.
export function cancelOrder(orderId) {
  return deleteDoc(doc(db, "orders", orderId));
}
