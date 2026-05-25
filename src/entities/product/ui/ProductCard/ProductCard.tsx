"use client";

import { Placeholder } from "@shared/ui/Placeholder";
import { rub } from "@shared/lib/format";
import { IMAGES } from "@shared/config/images";
import type { Product } from "@shared/types";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product: p, onClick }: ProductCardProps) {
  return (
    <div className="product-card" onClick={onClick}>
      <div className="img-wrap">
        <Placeholder
          tag={`${p.brand.toLowerCase()} · ${p.name.toLowerCase()}`}
          src={IMAGES.product(p.id, 0, 700, 933)}
        />
        <Placeholder
          tag="alt view · back"
          tone="dark"
          src={IMAGES.product(p.id, 1, 700, 933)}
          style={{ position: "absolute", inset: 0 }}
        />
        {p.tag && <span className="ribbon">{p.tag}</span>}
        <span className="quick">Быстрый просмотр</span>
      </div>
      <span className="brand-tag">{p.brand}</span>
      <div className="meta">
        <span className="name">{p.name}</span>
        <span className="price">{rub(p.price)}</span>
      </div>
      <div className="sizes">{p.sizes.slice(0, 5).join(" · ")}</div>
    </div>
  );
}
