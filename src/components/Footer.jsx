import { Link } from "react-router-dom";
import { MessageCircle, Mail } from "lucide-react";
import { BUSINESS } from "../data/business";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__logo">
            Seoul Treats <span>NG</span>
          </span>
          <p>{BUSINESS.tagline}</p>
          <p className="site-footer__hours">{BUSINESS.hoursText}</p>
        </div>

        <div className="site-footer__col">
          <h4>Shop</h4>
          <Link to="/products">Full menu</Link>
          <Link to="/how-to-prepare">How to prepare</Link>
          <Link to="/track-order">Track an order</Link>
        </div>

        <div className="site-footer__col">
          <h4>Reach us</h4>
          <a
            href={`https://wa.me/${BUSINESS.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> WhatsApp: {BUSINESS.whatsappDisplay}
          </a>
          <a href={`mailto:${BUSINESS.supportEmail}`}>
            <Mail size={16} /> {BUSINESS.supportEmail}
          </a>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>
          &copy; {new Date().getFullYear()} Seoul Treats NG. Delivering around FUTA and environs.
        </p>
      </div>
    </footer>
  );
}
