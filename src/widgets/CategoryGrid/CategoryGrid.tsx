"use client";

import { Placeholder } from "@shared/ui/Placeholder";
import { Icon } from "@shared/ui/Icon";
import { IMAGES } from "@shared/config/images";
import type { CategoryId } from "@shared/types";

interface CategoryGridProps {
  open: (id: CategoryId) => void;
}

const ITEMS: Array<{ id: Exclude<CategoryId, "all">; title: string; sub: string; tag: string }> = [
  { id: "women", title: "Женское", sub: "9 моделей", tag: "latin · standard" },
  { id: "men", title: "Мужское", sub: "6 моделей", tag: "frac · shirts" },
  { id: "kids", title: "Детское", sub: "5 моделей", tag: "juvenile" },
  { id: "shoes", title: "Обувь", sub: "3 модели", tag: "75mm · 55mm" },
  { id: "accessories", title: "Аксессуары", sub: "4 позиции", tag: "сетки · колготки" },
];

export function CategoryGrid({ open }: CategoryGridProps) {
  return (
    <section className="section" style={{ padding: "calc(80px * var(--density)) 0 0" }}>
      <div style={{ padding: "0 32px" }}>
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Категории</div>
            <h2>Подберите по дисциплине</h2>
          </div>
          <p style={{ maxWidth: 340, opacity: 0.7, margin: 0 }}>
            Каждый раздел собран под конкретный класс и возраст. Размерные сетки RU/EU указаны в карточке товара.
          </p>
        </div>
      </div>
      <div className="cat-grid">
        {ITEMS.map((c, i) => (
          <button className="cat-tile" key={c.id} onClick={() => open(c.id)}>
            <div>
              <div className="eyebrow">{String(i + 1).padStart(2, "0")}</div>
              <div className="cat-tile-row" style={{ marginTop: 6 }}>
                <div className="cat-tile-title">{c.title}</div>
                <Icon name="arrow" size={18} />
              </div>
            </div>
            <div className="ph-wrap">
              <Placeholder tag={c.tag} src={IMAGES.category(c.id, 700, 880)} />
            </div>
            <div className="cat-tile-row">
              <span className="mono" style={{ opacity: 0.55 }}>{c.sub}</span>
              <span className="mono" style={{ opacity: 0.55 }}>смотреть →</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
