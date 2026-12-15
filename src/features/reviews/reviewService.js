import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  getDocs,
} from "firebase/firestore";
import { db } from "../../firebase";

const CACHE_PREFIX = "campuseats_reviews_";

export function subscribeToVendorReviews(vendorId, callback) {
  try {
    const cached = localStorage.getItem(`${CACHE_PREFIX}${vendorId}`);
    if (cached) {
      callback(JSON.parse(cached));
    }
  } catch {
    // Ignore storage errors
  }

  const q = query(
    collection(db, "reviews"),
    where("vendorId", "==", String(vendorId)),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const reviews = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      try {
        localStorage.setItem(`${CACHE_PREFIX}${vendorId}`, JSON.stringify(reviews));
      } catch {
        // Ignore quota errors
      }
      callback(reviews);
    },
    (error) => {
      console.error("Error fetching vendor reviews:", error);
    }
  );
}

export async function submitVendorReview({
  vendorId,
  vendorName,
  orderId,
  userId,
  userName,
  rating,
  comment,
}) {
  const existingQ = query(
    collection(db, "reviews"),
    where("orderId", "==", orderId),
    where("userId", "==", userId)
  );
  const existingSnap = await getDocs(existingQ);
  if (!existingSnap.empty) {
    throw new Error("You have already reviewed this order.");
  }

  return addDoc(collection(db, "reviews"), {
    vendorId: String(vendorId),
    vendorName: vendorName || "Campus Vendor",
    orderId,
    userId,
    userName: userName || "IIUM Student",
    rating: Number(rating),
    comment: comment.trim(),
    createdAt: serverTimestamp(),
  });
}