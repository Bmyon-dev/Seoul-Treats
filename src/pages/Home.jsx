import { Link } from "react-router-dom";
import { ArrowRight, Truck, MessageCircle, Mail } from "lucide-react";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import { BUSINESS } from "../data/business";

export default function Home() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">Korean snacks, delivered around FUTA</span>
            <h1 className="hero__title">
              Your cravings just found a <span>fast lane.</span>
            </h1>
            <p className="hero__sub">
              From fire-hot buldak ramen to honey butter chips — Seoul Treats NG
              brings Korea's favorite snack aisle straight to your hostel.
            </p>
            <div className="hero__cta-row">
              <Link to="/products" className="btn btn-primary">
                Shop the menu <ArrowRight size={18} />
              </Link>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1612927601601-6638404737ce?w=900&q=80"
              alt=""
            />
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="container how-it-works__grid">
          <div className="how-it-works__item">
            <span className="how-it-works__num">01</span>
            <h3>Pick your snacks</h3>
            <p>Browse the menu and add your favorites — ramen, chips, sweets, drinks.</p>
          </div>
          <div className="how-it-works__item">
            <span className="how-it-works__num">02</span>
            <h3>Choose delivery point</h3>
            <p>
              Northgate, Southgate, hostels and more — pick where you'll be.
              Flat {BUSINESS.currency}{BUSINESS.deliveryFee} delivery fee.
            </p>
          </div>
          <div className="how-it-works__item">
            <span className="how-it-works__num">03</span>
            <h3>Pay by transfer</h3>
            <p>Make your transfer, get a tracking ID, and we confirm by email or WhatsApp.</p>
          </div>
          <div className="how-it-works__item">
            <span className="how-it-works__num">04</span>
            <h3>We deliver, you enjoy</h3>
            <p>Track your order anytime, and tell us what you thought once it arrives.</p>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="container">
          <div className="featured__header">
            <div>
              <span className="eyebrow">Available now</span>
              <h2>Best sellers this week</h2>
            </div>
            <Link to="/products" className="btn btn-outline">
              See full menu <ArrowRight size={16} />
            </Link>
          </div>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="delivery-banner">
        <div className="container delivery-banner__inner">
          <Truck size={28} />
          <p>
            We deliver around FUTA — Northgate, Southgate, Westgate, Wesco, and
            most major hostels.{" "}
            <Link to="/products">See delivery points at checkout →</Link>
          </p>
        </div>
      </section>

      <section className="contact-strip">
        <div className="container contact-strip__inner">
          <div>
            <h3>Questions before you order?</h3>
            <p>We reply fast on WhatsApp during open hours.</p>
          </div>
          <div className="contact-strip__actions">
            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} /> {BUSINESS.whatsappDisplay}
            </a>
            <a href={`mailto:${BUSINESS.supportEmail}`} className="btn btn-outline">
              <Mail size={18} /> Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
