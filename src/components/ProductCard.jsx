import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import SpiceMeter from "./SpiceMeter";
import { BUSINESS } from "../data/business";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.spiceLevel > 0 && (
          <div className="product-card__spice-badge">
            <SpiceMeter level={product.spiceLevel} size="sm" />
          </div>
        )}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.shortName}</h3>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__footer">
          <span className="product-card__price">
            {BUSINESS.currency}
            {product.price.toLocaleString()}
          </span>
          <button
            className={`product-card__add ${added ? "is-added" : ""}`}
            onClick={handleAdd}
            aria-label={`Add ${product.shortName} to cart`}
          >
            {added ? <Check size={18} /> : <Plus size={18} />}
          </button>
        </div>
      </div>
    </article>
  );
}
