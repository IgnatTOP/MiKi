"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@shared/ui/Icon";
import { Placeholder } from "@shared/ui/Placeholder";
import { rub } from "@shared/lib/format";
import { PRODUCTS } from "@shared/config/data";
import type { Product } from "@shared/types";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelect: (p: Product) => void;
}

export function SearchOverlay({ open, onClose, onSelect }: SearchOverlayProps) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
    else setQ("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const s = q.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.brand.toLowerCase().includes(s) ||
        p.sub.toLowerCase().includes(s) ||
        p.colorName.toLowerCase().includes(s),
    ).slice(0, 8);
  }, [q]);

  if (!open) return null;

  return (
    <div className="search-back open" onClick={onClose}>
      <div className="search-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-head">
          <Icon name="search" size={20} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Поиск по каталогу — Bolero, Barbara, брюки, черный..."
          />
          <button onClick={onClose} className="mono" style={{ opacity: 0.55 }}>ESC</button>
        </div>
        <div style={{ marginTop: 16, maxHeight: "60vh", overflowY: "auto" }}>
          {results.length === 0 && q.trim() && (
            <div style={{ padding: 32, textAlign: "center", opacity: 0.5 }} className="mono">
              ничего не найдено
            </div>
          )}
          {results.length === 0 && !q.trim() && (
            <div className="mono" style={{ opacity: 0.5, padding: "12px 0" }}>
              Популярное: Margaret · Bolero · Боди · Брюки · черный
            </div>
          )}
          {results.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onSelect(p);
                onClose();
              }}
              className="search-result-row"
            >
              <Placeholder tag="" src={p.images[0]} alt={p.name} style={{ width: 60, aspectRatio: "3/4" }} />
              <div>
                <div className="brand-tag" style={{ opacity: 0.5 }}>{p.brand}</div>
                <div style={{ fontSize: 15 }}>{p.name}</div>
                <div className="mono" style={{ opacity: 0.5, marginTop: 2 }}>{p.sub} · {p.colorName}</div>
              </div>
              <div className="mono">{rub(p.price)}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
