import { useState } from "react";
import { submitVendorReview } from "./reviewService";
import "./reviews.css";

export default function ReviewFormModal({ order, user, onClose, onSuccess }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!order) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await submitVendorReview({
        vendorId: order.vendorId,
        vendorName: order.vendorName,
        orderId: order.id,
        userId: user.uid,
        userName: user.displayName || user.email?.split("@")[0] || "Student",
        rating,
        comment,
      });
      if (onSuccess) onSuccess(order.id);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="review-modal-backdrop" role="dialog" aria-modal="true">
      <div className="review-modal">
        <div className="review-modal-header">
          <h4>Rate {order.vendorName || "Vendor"}</h4>
          <button type="button" className="review-close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="review-form">
          <label className="review-label">Tap to select rating:</label>
          <div className="star-picker">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                className={`star-btn ${num <= rating ? "active" : ""}`}
                onClick={() => setRating(num)}
                aria-label={`${num} stars`}
              >
                ★
              </button>
            ))}
          </div>

          <label className="review-label" htmlFor="review-comment">
            Review (optional)
          </label>
          <textarea
            id="review-comment"
            rows="3"
            maxLength={250}
            placeholder="How was the food portion, taste, and pickup speed?"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          {error && <p className="review-error">{error}</p>}

          <div className="review-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}