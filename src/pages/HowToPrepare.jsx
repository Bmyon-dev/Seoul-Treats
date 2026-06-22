import { Link } from "react-router-dom";
import { ChefHat, Clock } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { COOKING_GUIDES } from "../data/cookingGuides";
import SpiceMeter from "../components/SpiceMeter";

export default function HowToPrepare() {
  const cookableProducts = PRODUCTS.filter((p) => p.cookable && COOKING_GUIDES[p.cookSlug]);

  return (
    <div className="container page-how-to">
      <header className="page-header">
        <span className="eyebrow">Cooking guides</span>
        <h1>How to make your ramen right</h1>
        <p>Step-by-step prep guides for every cookable item on our menu.</p>
      </header>

      <div className="how-to-grid">
        {cookableProducts.map((product) => {
          const guide = COOKING_GUIDES[product.cookSlug];
          return (
            <Link
              to={`/how-to-prepare/${product.cookSlug}`}
              key={product.id}
              className="how-to-card card"
            >
              <img src={product.image} alt={product.name} />
              <div className="how-to-card__body">
                <h3>{guide.title}</h3>
                <p>{guide.subtitle}</p>
                <div className="how-to-card__meta">
                  <span>
                    <Clock size={14} /> {guide.time}
                  </span>
                  {product.spiceLevel > 0 && <SpiceMeter level={product.spiceLevel} size="sm" />}
                </div>
              </div>
              <ChefHat size={18} className="how-to-card__icon" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
