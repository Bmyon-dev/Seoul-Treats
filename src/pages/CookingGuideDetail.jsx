import { useParams, Link } from "react-router-dom";
import { Clock, Users, Plus, Lightbulb } from "lucide-react";
import { getCookingGuide } from "../data/cookingGuides";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import SpiceMeter from "../components/SpiceMeter";

export default function CookingGuideDetail() {
  const { slug } = useParams();
  const guide = getCookingGuide(slug);
  const product = PRODUCTS.find((p) => p.cookSlug === slug);
  const { addItem } = useCart();

  if (!guide) {
    return (
      <div className="container empty-state">
        <h1>Guide not found</h1>
        <Link to="/how-to-prepare" className="btn btn-primary">
          Back to guides
        </Link>
      </div>
    );
  }

  return (
    <div className="container page-guide-detail">
      <Link to="/how-to-prepare" className="back-link">
        ← All cooking guides
      </Link>

      <header className="guide-header">
        <span className="eyebrow">Cooking guide</span>
        <h1>{guide.title}</h1>
        <p>{guide.subtitle}</p>
        <div className="guide-header__meta">
          <span>
            <Clock size={16} /> {guide.time}
          </span>
          <span>
            <Users size={16} /> {guide.serves}
          </span>
          {product?.spiceLevel > 0 && <SpiceMeter level={product.spiceLevel} />}
        </div>
      </header>

      {guide.spiceNote && (
        <div className="guide-notice">
          <p>{guide.spiceNote}</p>
        </div>
      )}

      <ol className="guide-steps">
        {guide.steps.map((step, idx) => (
          <li key={idx} className="guide-step">
            <span className="guide-step__num">{idx + 1}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      {guide.tips?.length > 0 && (
        <div className="guide-tips card">
          <h3>
            <Lightbulb size={18} /> Tips
          </h3>
          <ul>
            {guide.tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {product && (
        <div className="guide-cta card">
          <img src={product.image} alt={product.name} />
          <div>
            <h3>Want to make this?</h3>
            <p>{product.shortName} — ₦{product.price.toLocaleString()}</p>
          </div>
          <button className="btn btn-primary" onClick={() => addItem(product, 1)}>
            <Plus size={18} /> Add to cart
          </button>
        </div>
      )}
    </div>
  );
}
