"use client";

import { Icon } from "@shared/ui/Icon";
import { PRODUCTS } from "@shared/config/data";
import { ProductCard } from "@entities/product";
import type { Product } from "@shared/types";

interface FeaturedRowProps {
  openProduct: (p: Product) => void;
}

export function FeaturedRow({ openProduct }: FeaturedRowProps) {
  const featured = PRODUCTS.slice(0, 4);
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Подборка Марии</div>
          <h2>
            Первые модели
            <br />
            <em style={{ fontStyle: "italic" }}>из&nbsp;каталога.</em>
          </h2>
        </div>
        <a
          className="btn"
          href="#catalog"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("catalog");
            if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
          }}
        >
          Открыть каталог{" "}
          <span className="arrow">
            <Icon name="arrow" size={16} />
          </span>
        </a>
      </div>
      <div className="product-grid featured-grid">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} onClick={() => openProduct(p)} />
        ))}
      </div>
    </section>
  );
}
