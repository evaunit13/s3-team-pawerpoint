import { useEffect, useState } from "react";
import { subscribeToVendorReviews } from "./reviewService";
import "./reviews.css";

export default function VendorReviews({ vendorId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!vendorId) return;
    const unsubscribe = subscribeToVendorReviews(vendorId, (data) => {
      setReviews(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [vendorId]);

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length).toFixed(1)
      : null;

  return (
    <section className="reviews-section" aria-label="Student Reviews">
      <div className="reviews-header">
        <h3>Student Ratings & Reviews</h3>
        {averageRating ? (
          <div className="reviews-summary-badge">
            <span className="star-filled">★</span>
            <strong>{averageRating}</strong>
            <span className="reviews-count">({reviews.length} reviews)</span>
          </div>
        ) : (
          <span className="reviews-count">No ratings yet</span>
        )}
      </div>

      {loading && reviews.length === 0 ? (
        <p className="reviews-muted">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="reviews-muted">
          Be the first to rate this stall after completing an order!
        </p>
      ) : (
        <div className="reviews-list">
          {reviews.map((rev) => (
            <article key={rev.id} className="review-card">
              <div className="review-card-top">
                <span className="review-author">{rev.userName || "IIUM Student"}</span>
                <span className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                  {"★".repeat(rev.rating)}
                  {"☆".repeat(5 - rev.rating)}
                </span>
              </div>
              {rev.comment && <p className="review-comment">{rev.comment}</p>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}