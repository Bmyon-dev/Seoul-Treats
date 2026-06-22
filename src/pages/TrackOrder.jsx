import { useState } from "react";
import { Search, Package, CheckCircle2, Clock, Star } from "lucide-react";
import { getOrderByTrackingId } from "../lib/orders";
import { BUSINESS } from "../data/business";

const STATUS_CONFIG = {
  awaiting_payment: { label: "Awaiting payment confirmation", icon: Clock },
  whatsapp_pending: { label: "Pending confirmation on WhatsApp", icon: Clock },
  paid: { label: "Paid — preparing your order", icon: Package },
  delivered: { label: "Delivered", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", icon: Clock },
};

export default function TrackOrder() {
  const [trackingId, setTrackingId] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    if (!trackingId.trim() || !email.trim()) {
      setError("Please enter both your tracking ID and email.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await getOrderByTrackingId(trackingId, email);
      setOrder(result);
      setSearched(true);
      if (!result) setError("We couldn't find that order. Check your tracking ID and email and try again.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const statusInfo = order ? STATUS_CONFIG[order.status] : null;
  const StatusIcon = statusInfo?.icon || Clock;

  return (
    <div className="container page-track">
      <header className="page-header">
        <span className="eyebrow">Order tracking</span>
        <h1>Where's my order?</h1>
        <p>Enter your tracking ID and the email you used at checkout.</p>
      </header>

      <form className="track-form card" onSubmit={handleSearch}>
        <label className="field">
          <span>Tracking ID</span>
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="e.g. STN-7K2P9Q"
          />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>
        {error && <p className="field-error">{error}</p>}
        <button className="btn btn-primary btn-block" disabled={loading}>
          <Search size={18} /> {loading ? "Searching..." : "Track order"}
        </button>
      </form>

      {searched && order && (
        <div className="track-result card">
          <div className="track-result__status">
            <StatusIcon size={32} />
            <div>
              <h2>{statusInfo.label}</h2>
              <p>Tracking ID: {order.trackingId}</p>
            </div>
          </div>

          <ul className="checkout-summary__items">
            {order.items.map((item, idx) => (
              <li key={idx}>
                <span>
                  {item.qty}x {item.name}
                </span>
                <span>
                  {BUSINESS.currency}
                  {(item.price * item.qty).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>

          <div className="cart-summary__row cart-summary__row--total">
            <span>Total</span>
            <span>
              {BUSINESS.currency}
              {order.total.toLocaleString()}
            </span>
          </div>

          <p className="track-result__delivery">Delivering to: {order.deliveryPoint}</p>

          {order.status === "delivered" && (
            <div className="review-prompt">
              <Star size={24} />
              <h3>How was your order?</h3>
              <p>We'd love to hear what you thought — it helps other students know what to expect.</p>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                  `Hi! Leaving a review for order ${order.trackingId}: `
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Leave a review on WhatsApp
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
