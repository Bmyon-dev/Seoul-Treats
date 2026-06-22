import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CheckCircle, Copy, Check, MessageCircle } from "lucide-react";
import { BANK_DETAILS, BUSINESS } from "../data/business";

export default function OrderPlaced() {
  const [params] = useSearchParams();
  const trackingId = params.get("tracking");
  const channel = params.get("channel");
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);

  function copyAccountNumber() {
    navigator.clipboard.writeText(BANK_DETAILS.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="container page-order-placed">
      <div className="order-placed__card card">
        <CheckCircle size={48} className="order-placed__icon" />
        <h1>Order placed successfully</h1>
        <p className="order-placed__tracking">
          Your tracking ID is <strong>{trackingId}</strong>
        </p>
        <p className="order-placed__note">
          Save this ID — you'll need it (with your email) to check your order
          status anytime on our{" "}
          <Link to="/track-order">order tracking page</Link>.
        </p>

        {channel === "whatsapp" && (
          <div className="order-placed__section">
            <h2>What happens next</h2>
            <p>
              We've opened WhatsApp for you with your order details, and a PDF
              summary has downloaded to your device — please attach it to the
              chat. We'll confirm your order and delivery time right there.
            </p>
            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} /> Reopen WhatsApp chat
            </a>
          </div>
        )}

        {channel === "online" && !confirmed && (
          <div className="order-placed__section">
            <h2>Make your transfer</h2>
            <div className="bank-details">
              <div className="bank-details__row">
                <span>Account name</span>
                <strong>{BANK_DETAILS.accountName}</strong>
              </div>
              <div className="bank-details__row">
                <span>Account number</span>
                <button className="bank-details__copy" onClick={copyAccountNumber}>
                  <strong>{BANK_DETAILS.accountNumber}</strong>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <div className="bank-details__row">
                <span>Bank</span>
                <strong>{BANK_DETAILS.bankName}</strong>
              </div>
            </div>
            <p className="order-placed__note">{BANK_DETAILS.note}</p>
            <button className="btn btn-primary btn-block" onClick={() => setConfirmed(true)}>
              I have made the transfer
            </button>
          </div>
        )}

        {channel === "online" && confirmed && (
          <div className="order-placed__section order-placed__section--confirmed">
            <CheckCircle size={32} />
            <h2>Thanks — we've got it!</h2>
            <p>
              We'll check our bank account and send your payment confirmation
              by email shortly. You can also reach us on WhatsApp if you'd
              like updates there instead.
            </p>
            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                `Hi! I just made a transfer for order ${trackingId}. Please confirm when you can.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} /> Notify us on WhatsApp too
            </a>
          </div>
        )}

        <Link to="/products" className="order-placed__continue">
          ← Continue shopping
        </Link>
      </div>
    </div>
  );
}
