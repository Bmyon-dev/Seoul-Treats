import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X, Circle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { BUSINESS, isStoreOpenNow } from "../data/business";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount } = useCart();
  const open = isStoreOpenNow();

  const links = [
    { to: "/products", label: "Menu" },
    { to: "/how-to-prepare", label: "How to Prepare" },
    { to: "/track-order", label: "Track Order" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" onClick={() => setMenuOpen(false)}>
          <span className="site-header__logo-mark">ST</span>
          <span className="site-header__logo-text">
            Seoul Treats <span>NG</span>
          </span>
        </Link>

        <nav className={`site-header__nav ${menuOpen ? "is-open" : ""}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className="site-header__link"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <div className="site-header__status site-header__status--mobile">
            <Circle size={8} fill={open ? "#7A8B5C" : "#E8442C"} stroke="none" />
            {open ? "Open now" : "Closed now"} · {BUSINESS.hoursText}
          </div>
        </nav>

        <div className="site-header__actions">
          <div className="site-header__status">
            <Circle size={8} fill={open ? "#7A8B5C" : "#E8442C"} stroke="none" />
            {open ? "Open now" : "Closed"}
          </div>
          <Link to="/cart" className="site-header__cart" aria-label={`Cart, ${totalCount} items`}>
            <ShoppingBag size={20} />
            {totalCount > 0 && <span className="site-header__cart-badge">{totalCount}</span>}
          </Link>
          <button
            className="site-header__menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
