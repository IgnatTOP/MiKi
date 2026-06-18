"use client";

import { Placeholder } from "@shared/ui/Placeholder";
import { Icon } from "@shared/ui/Icon";
import { IMAGES } from "@shared/config/images";

interface CategoryGridProps {
  open: (id: string) => void;
}

const ITEMS: Array<{ id: string; title: string; sub: string; tag: string }> = [
  { id: "training", title: "Тренировочная одежда", sub: "27 моделей", tag: "боди · брюки" },
  { id: "tournament", title: "Платья для турнира", sub: "скоро", tag: "дети · девушки" },
  { id: "sizes", title: "Размерная сетка", sub: "мужчины · девушки · дети", tag: "мерки · подбор" },
];

export function CategoryGrid({ open }: CategoryGridProps) {
  return (
    <section className="section" style={{ padding: "calc(80px * var(--density)) 0 0" }}>
      <div style={{ padding: "0 32px" }}>
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Категории</div>
            <h2>Разделы каталога</h2>
          </div>
          <p style={{ maxWidth: 340, opacity: 0.7, margin: 0 }}>
            Сначала собрали реальные позиции для девушек. Детские, мужские и турнирные разделы готовы под следующие фото.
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
              <Placeholder tag={c.tag} src={IMAGES.category(c.id)} />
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
