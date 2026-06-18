"use client";

import { Placeholder } from "@shared/ui/Placeholder";
import { rub } from "@shared/lib/format";
import type { Product } from "@shared/types";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product: p, onClick }: ProductCardProps) {
  const primary = p.images[0];
  const alternate = p.images[1] ?? p.images[0];

  return (
    <div className="product-card" onClick={onClick}>
      <div className="img-wrap">
        <Placeholder
          tag={`${p.brand.toLowerCase()} · ${p.name.toLowerCase()}`}
          src={primary}
          alt={`${p.name}, ${p.colorName}`}
        />
        <Placeholder
          tag="alt view · back"
          tone="dark"
          src={alternate}
          alt={`${p.name}, дополнительное фото`}
          className="alt"
        />
        {p.tag && <span className="ribbon">{p.tag}</span>}
        <span className="quick">Быстрый просмотр</span>
      </div>
      <span className="brand-tag">{p.brand}</span>
      <div className="meta">
        <span className="name">{p.name}</span>
        <span className="price">{rub(p.price)}</span>
      </div>
      <div className="sizes">
        {p.sub} · {p.colorName} · {p.sizes.slice(0, 4).join(" · ")}
      </div>
    </div>
  );
}
