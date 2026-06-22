import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { BUSINESS } from "../data/business";

export default function Cart() {
  const { items, setQty, removeItem, subtotal, total, deliveryFee } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container empty-state">
        <ShoppingBag size={48} />
        <h1>Your cart is empty</h1>
        <p>Add some snacks to get started.</p>
        <Link to="/products" className="btn btn-primary">
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container page-cart">
      <header className="page-header">
        <span className="eyebrow">Your cart</span>
        <h1>Check your order</h1>
      </header>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item__img" />
              <div className="cart-item__info">
                <h3>{item.name}</h3>
                <span className="cart-item__price">
                  {BUSINESS.currency}
                  {item.price.toLocaleString()} each
                </span>
              </div>
              <div className="cart-item__qty">
                <button
                  onClick={() => setQty(item.id, item.qty - 1)}
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  <Minus size={14} />
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => setQty(item.id, item.qty + 1)}
                  aria-label={`Increase ${item.name} quantity`}
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="cart-item__total">
                {BUSINESS.currency}
                {(item.price * item.qty).toLocaleString()}
              </span>
              <button
                className="cart-item__remove"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.name} from cart`}
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>

        <aside className="cart-summary card">
          <h2>Order summary</h2>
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
          <button className="btn btn-primary btn-block" onClick={() => navigate("/checkout")}>
            Continue to checkout <ArrowRight size={18} />
          </button>
          <Link to="/products" className="cart-summary__continue">
            ← Add more items
          </Link>
        </aside>
      </div>
    </div>
  );
}
