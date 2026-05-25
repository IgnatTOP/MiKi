"use client";

import { BRANDS, PRODUCTS, SUBCATS } from "@shared/config/data";
import { rub } from "@shared/lib/format";
import type { CategoryId } from "@shared/types";

export interface CatalogFiltersState {
  subFilter: string | null;
  brandFilter: string | null;
  priceMax: number;
}

interface CatalogFiltersProps {
  activeCat: CategoryId;
  value: CatalogFiltersState;
  onSubChange: (sub: string | null) => void;
  onBrandChange: (brand: string | null) => void;
  onPriceChange: (price: number) => void;
  onReset: () => void;
}

export function CatalogFilters({
  activeCat,
  value,
  onSubChange,
  onBrandChange,
  onPriceChange,
  onReset,
}: CatalogFiltersProps) {
  const subs = activeCat !== "all" ? SUBCATS[activeCat] || [] : [];
  const { subFilter, brandFilter, priceMax } = value;

  return (
    <aside className="filters">
      {subs.length > 0 && (
        <div className="filter-block">
          <h4>Подкатегория</h4>
          <div className="filter-list">
            <button
              className={`filter-item ${!subFilter ? "active" : ""}`}
              onClick={() => onSubChange(null)}
            >
              <span>Все</span>
            </button>
            {subs.map((s) => {
              const count = PRODUCTS.filter((p) => p.cat === activeCat && p.sub === s).length;
              return (
                <button
                  key={s}
                  className={`filter-item ${subFilter === s ? "active" : ""}`}
                  onClick={() => onSubChange(s === subFilter ? null : s)}
                >
                  <span>{s}</span>
                  <span className="count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <div className="filter-block">
        <h4>Бренд</h4>
        <div className="filter-list">
          <button
            className={`filter-item ${!brandFilter ? "active" : ""}`}
            onClick={() => onBrandChange(null)}
          >
            <span>Все бренды</span>
          </button>
          {BRANDS.map((b) => {
            const count = PRODUCTS.filter(
              (p) => p.brand === b.name && (activeCat === "all" || p.cat === activeCat),
            ).length;
            if (count === 0) return null;
            return (
              <button
                key={b.name}
                className={`filter-item ${brandFilter === b.name ? "active" : ""}`}
                onClick={() => onBrandChange(b.name === brandFilter ? null : b.name)}
              >
                <span>{b.italic ? <em>{b.name}</em> : b.name}</span>
                <span className="count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="filter-block">
        <h4>Цена до {rub(priceMax)}</h4>
        <input
          type="range"
          min={1000}
          max={90000}
          step={1000}
          value={priceMax}
          onChange={(e) => onPriceChange(+e.target.value)}
          style={{ width: "100%", accentColor: "var(--ink)" }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.14em",
            opacity: 0.5,
            marginTop: 6,
          }}
        >
          <span>1 000 ₽</span>
          <span>90 000 ₽</span>
        </div>
      </div>
      <button
        className="btn"
        style={{ width: "100%", justifyContent: "center", padding: "12px 0" }}
        onClick={onReset}
      >
        Сбросить
      </button>
    </aside>
  );
}
