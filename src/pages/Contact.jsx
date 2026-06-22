import { MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import { BUSINESS, DELIVERY_POINTS, isStoreOpenNow } from "../data/business";

export default function Contact() {
  const open = isStoreOpenNow();

  return (
    <div className="container page-contact">
      <header className="page-header">
        <span className="eyebrow">Get in touch</span>
        <h1>We're a message away</h1>
      </header>

      <div className="contact-grid">
        <a
          href={`https://wa.me/${BUSINESS.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="contact-card card"
        >
          <MessageCircle size={28} />
          <h3>WhatsApp</h3>
          <p>{BUSINESS.whatsappDisplay}</p>
          <span className="contact-card__cta">Chat now →</span>
        </a>

        <a href={`mailto:${BUSINESS.supportEmail}`} className="contact-card card">
          <Mail size={28} />
          <h3>Email</h3>
          <p>{BUSINESS.supportEmail}</p>
          <span className="contact-card__cta">Send a message →</span>
        </a>

        <div className="contact-card card">
          <Clock size={28} />
          <h3>Hours</h3>
          <p>{BUSINESS.hoursText}</p>
          <span className={`contact-card__status ${open ? "is-open" : "is-closed"}`}>
            {open ? "Open right now" : "Currently closed"}
          </span>
        </div>
      </div>

      <section className="delivery-points-section">
        <div className="delivery-points-section__header">
          <MapPin size={22} />
          <h2>Where we deliver</h2>
        </div>
        <p>All deliveries around FUTA and environs — flat ₦{BUSINESS.deliveryFee} fee.</p>
        <ul className="delivery-points-list">
          {DELIVERY_POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
