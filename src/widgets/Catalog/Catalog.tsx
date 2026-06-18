"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, MAX_PRICE, PRODUCTS } from "@shared/config/data";
import { ProductCard } from "@entities/product";
import { CatalogFilters, type CatalogFiltersState } from "@features/catalog-filters";
import type { CategoryId, Product } from "@shared/types";

type SortOption = "featured" | "new" | "price-asc" | "price-desc";

interface CatalogProps {
  activeCat: CategoryId;
  setActiveCat: (id: CategoryId) => void;
  openProduct: (p: Product) => void;
}

const INITIAL_FILTERS: CatalogFiltersState = {
  audienceFilter: null,
  subFilter: null,
  priceMax: MAX_PRICE,
};

export function Catalog({ activeCat, setActiveCat, openProduct }: CatalogProps) {
  const [filters, setFilters] = useState<CatalogFiltersState>(INITIAL_FILTERS);
  const [sort, setSort] = useState<SortOption>("featured");

  useEffect(() => {
    setFilters((f) => ({ ...f, audienceFilter: null, subFilter: null }));
  }, [activeCat]);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    list = list.filter((p) => p.department === activeCat);
    if (filters.audienceFilter) list = list.filter((p) => p.audience === filters.audienceFilter);
    if (filters.subFilter) list = list.filter((p) => p.sub === filters.subFilter);
    list = list.filter((p) => p.price <= filters.priceMax);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "new") list.sort((a, b) => Number(b.tag === "NEW") - Number(a.tag === "NEW"));
    return list;
  }, [activeCat, filters, sort]);

  return (
    <section id="catalog">
      <div className="section" style={{ padding: "calc(80px * var(--density)) 32px 32px", borderBottom: 0 }}>
        <div className="section-head" style={{ marginBottom: 28 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Каталог</div>
            <h2>{CATEGORIES.find((c) => c.id === activeCat)?.label || "Каталог"}</h2>
          </div>
          <p style={{ maxWidth: 360, opacity: 0.7, margin: 0 }}>
            Реальные модели из актуальной подборки. Размеры и наличие уточняются у менеджера перед заказом.
          </p>
        </div>
        <div className="catalog-tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className="nav-link"
              style={{
                padding: "8px 14px",
                background: activeCat === c.id ? "var(--ink)" : "transparent",
                color: activeCat === c.id ? "var(--paper)" : "var(--ink)",
                opacity: 1,
              }}
              onClick={() => setActiveCat(c.id)}
            >
              {c.label} <span style={{ opacity: 0.5, marginLeft: 6 }}>{c.count}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="catalog">
        <CatalogFilters
          activeCat={activeCat}
          value={filters}
          onAudienceChange={(audience) => setFilters((f) => ({ ...f, audienceFilter: audience, subFilter: null }))}
          onSubChange={(sub) => setFilters((f) => ({ ...f, subFilter: sub }))}
          onPriceChange={(price) => setFilters((f) => ({ ...f, priceMax: price }))}
          onReset={() => setFilters(INITIAL_FILTERS)}
        />
        <div className="product-area">
          <div className="product-toolbar">
            <span className="count">Найдено: {filtered.length}</span>
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
            >
              <option value="featured">По умолчанию</option>
              <option value="new">Сначала новинки</option>
              <option value="price-asc">Цена · по возрастанию</option>
              <option value="price-desc">Цена · по убыванию</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <div style={{ padding: "64px 0", textAlign: "center", opacity: 0.5 }}>
              <div className="display" style={{ fontSize: 32, marginBottom: 8 }}>
                Раздел готовится
              </div>
              <div className="mono">Фото и цены появятся после следующей поставки</div>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onClick={() => openProduct(p)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
