"use client";

import { AUDIENCES, DEPARTMENT_AUDIENCES, MAX_PRICE, MIN_PRICE, PRODUCTS, SUBCATS } from "@shared/config/data";
import { rub } from "@shared/lib/format";
import type { AudienceId, CategoryId } from "@shared/types";

export interface CatalogFiltersState {
  audienceFilter: AudienceId | null;
  subFilter: string | null;
  priceMax: number;
}

interface CatalogFiltersProps {
  activeCat: CategoryId;
  value: CatalogFiltersState;
  onAudienceChange: (audience: AudienceId | null) => void;
  onSubChange: (sub: string | null) => void;
  onPriceChange: (price: number) => void;
  onReset: () => void;
}

export function CatalogFilters({
  activeCat,
  value,
  onAudienceChange,
  onSubChange,
  onPriceChange,
  onReset,
}: CatalogFiltersProps) {
  const activeAudiences = DEPARTMENT_AUDIENCES[activeCat];
  const visibleAudiences = AUDIENCES.filter((a) => activeAudiences.includes(a.id));
  const selectedAudiences = value.audienceFilter ? [value.audienceFilter] : activeAudiences;
  const subs = Array.from(
    new Set(selectedAudiences.flatMap((audience) => SUBCATS[activeCat][audience] ?? [])),
  );
  const { audienceFilter, subFilter, priceMax } = value;

  return (
    <aside className="filters">
      <div className="filter-block">
        <h4>Для кого</h4>
        <div className="filter-list">
          <button
            className={`filter-item ${!audienceFilter ? "active" : ""}`}
            onClick={() => onAudienceChange(null)}
          >
            <span>Все</span>
            <span className="count">{PRODUCTS.filter((p) => p.department === activeCat).length}</span>
          </button>
          {visibleAudiences.map((audience) => {
            const count = PRODUCTS.filter(
              (p) => p.department === activeCat && p.audience === audience.id,
            ).length;
            return (
              <button
                key={audience.id}
                className={`filter-item ${audienceFilter === audience.id ? "active" : ""}`}
                onClick={() => onAudienceChange(audience.id === audienceFilter ? null : audience.id)}
              >
                <span>{audience.label}</span>
                <span className="count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>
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
              const count = PRODUCTS.filter(
                (p) =>
                  p.department === activeCat &&
                  (!audienceFilter || p.audience === audienceFilter) &&
                  p.sub === s,
              ).length;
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
        <h4>Цена до {rub(priceMax)}</h4>
        <input
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          step={500}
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
          <span>{rub(MIN_PRICE)}</span>
          <span>{rub(MAX_PRICE)}</span>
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
