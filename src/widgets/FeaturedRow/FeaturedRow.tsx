"use client";

import { Icon } from "@shared/ui/Icon";
import { PRODUCTS } from "@shared/config/data";
import { ProductCard } from "@entities/product";
import type { Product } from "@shared/types";

interface FeaturedRowProps {
  openProduct: (p: Product) => void;
}

export function FeaturedRow({ openProduct }: FeaturedRowProps) {
  const featured = PRODUCTS.filter((p) => p.tag === "NEW").slice(0, 4);
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Новинки сезона</div>
          <h2>
            Только&nbsp;что
            <br />
            <em style={{ fontStyle: "italic" }}>из&nbsp;ателье.</em>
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
          Все новинки{" "}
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
