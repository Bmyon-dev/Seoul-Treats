import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { MessageCircle, CreditCard, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { DELIVERY_POINTS, BUSINESS } from "../data/business";
import { createOrder } from "../lib/orders";
import { downloadOrderPdf } from "../lib/pdfGenerator";

export default function Checkout() {
  const { items, subtotal, total, deliveryFee, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    deliveryPoint: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.phone.trim()) return "Please enter a phone number.";
    if (!form.deliveryPoint) return "Please choose a delivery point.";
    return "";
  }

  async function handleWhatsAppCheckout() {
    const err = validate();
    if (err) return setError(err);
    setError("");
    setSubmitting(true);

    try {
      const orderData = {
        items,
        customer: { name: form.name, phone: form.phone, email: form.email },
        deliveryPoint: form.deliveryPoint,
        subtotal,
        deliveryFee,
        total,
        channel: "whatsapp",
      };
      const { trackingId } = await createOrder(orderData);

      downloadOrderPdf({ ...orderData, trackingId });

      const itemLines = items
        .map((i) => `${i.qty}x ${i.name} — ${BUSINESS.currency}${(i.price * i.qty).toLocaleString()}`)
        .join("\n");
      const message = encodeURIComponent(
        `Hi Seoul Treats NG! I'd like to place this order:\n\n` +
          `Tracking ID: ${trackingId}\n` +
          `Name: ${form.name}\n` +
          `Phone: ${form.phone}\n` +
          `Delivery point: ${form.deliveryPoint}\n\n` +
          `${itemLines}\n\n` +
          `Subtotal: ${BUSINESS.currency}${subtotal.toLocaleString()}\n` +
          `Delivery: ${BUSINESS.currency}${deliveryFee.toLocaleString()}\n` +
          `Total: ${BUSINESS.currency}${total.toLocaleString()}\n\n` +
          `(I've downloaded a PDF summary of this order to send along too.)`
      );

      clearCart();
      window.open(`https://wa.me/${BUSINESS.whatsappNumber}?text=${message}`, "_blank");
      navigate(`/order-placed?tracking=${trackingId}&channel=whatsapp`);
    } catch (e) {
      setError("Something went wrong placing your order. Please try again.");
      setSubmitting(false);
    }
  }

  async function handleOnlineCheckout() {
    const err = validate();
    if (!form.email.trim()) {
      setError("Please enter your email — we'll send your confirmation there.");
      return;
    }
    if (err) return setError(err);
    setError("");
    setSubmitting(true);

    try {
      const orderData = {
        items,
        customer: { name: form.name, phone: form.phone, email: form.email },
        deliveryPoint: form.deliveryPoint,
        subtotal,
        deliveryFee,
        total,
        channel: "online",
      };
      const { trackingId } = await createOrder(orderData);
      clearCart();
      navigate(`/order-placed?tracking=${trackingId}&channel=online`);
    } catch (e) {
      setError("Something went wrong placing your order. Please try again.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="container empty-state">
        <h1>Your cart is empty</h1>
        <Link to="/products" className="btn btn-primary">
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container page-checkout">
      <header className="page-header">
        <span className="eyebrow">Checkout</span>
        <h1>Almost there</h1>
      </header>

      <div className="checkout-layout">
        <div className="checkout-form card">
          <h2>Your details</h2>

          <label className="field">
            <span>Full name</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="e.g. Aisha Bello"
            />
          </label>

          <label className="field">
            <span>Phone number</span>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="e.g. 080..."
            />
          </label>

          <label className="field">
            <span>Email {`(needed for order tracking and confirmation)`}</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label className="field">
            <span>Delivery point</span>
            <select
              value={form.deliveryPoint}
              onChange={(e) => update("deliveryPoint", e.target.value)}
            >
              <option value="">Select a location</option>
              {DELIVERY_POINTS.map((point) => (
                <option key={point} value={point}>
                  {point}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="field-error">{error}</p>}
        </div>

        <aside className="checkout-summary card">
          <h2>Order summary</h2>
          <ul className="checkout-summary__items">
            {items.map((item) => (
              <li key={item.id}>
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
          <div className="cart-summary__row">
            <span>Subtotal</span>
            <span>
              {BUSINESS.currency}
              {subtotal.toLocaleString()}
            </span>
          </div>
          <div className="cart-summary__row">
            <span>Delivery fee</span>
            <span>
              {BUSINESS.currency}
              {deliveryFee.toLocaleString()}
            </span>
          </div>
          <div className="cart-summary__row cart-summary__row--total">
            <span>Total</span>
            <span>
              {BUSINESS.currency}
              {total.toLocaleString()}
            </span>
          </div>

          <div className="checkout-options">
            <p className="checkout-options__label">How would you like to complete your order?</p>
            <button
              className="btn btn-whatsapp btn-block"
              onClick={handleWhatsAppCheckout}
              disabled={submitting}
            >
              <MessageCircle size={18} /> Continue on WhatsApp
            </button>
            <button
              className="btn btn-primary btn-block"
              onClick={handleOnlineCheckout}
              disabled={submitting}
            >
              <CreditCard size={18} /> Pay by transfer online <ArrowRight size={16} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
