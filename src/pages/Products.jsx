import { useState, useMemo } from "react";
import { getProductsByCategory, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const grouped = useMemo(() => getProductsByCategory(), []);
  const categoryNames = ["All", ...Object.values(CATEGORIES)];

  return (
    <div className="page-products">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Full menu</span>
          <h1>Everything we've got, right now</h1>
          <p>Tap the + on any item to add it to your cart.</p>
        </header>

        <div className="category-filter" role="tablist" aria-label="Filter by category">
          {categoryNames.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`category-filter__btn ${activeCategory === cat ? "is-active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {Object.entries(grouped).map(([category, products]) => {
          if (activeCategory !== "All" && activeCategory !== category) return null;
          if (products.length === 0) return null;
          return (
            <section key={category} className="product-section">
              <h2 className="product-section__title">{category}</h2>
              <div className="product-grid">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
