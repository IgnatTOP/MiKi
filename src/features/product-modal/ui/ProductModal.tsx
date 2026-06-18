"use client";

import { useEffect, useState } from "react";
import { Icon } from "@shared/ui/Icon";
import { Placeholder } from "@shared/ui/Placeholder";
import { rub } from "@shared/lib/format";
import type { Product } from "@shared/types";
import { useInquiry } from "@features/inquiry";
import { Lightbox } from "@features/lightbox";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { add } = useInquiry();
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState(0);
  const [slide, setSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides = product
    ? product.images.map((src, index) => ({
        src,
        tag: `${product.brand} · ${product.name} · фото ${index + 1}`,
        tone: index % 2 === 0 ? ("light" as const) : ("dark" as const),
      }))
    : [];

  useEffect(() => {
    if (product) {
      setSize(product.sizes[1] || product.sizes[0]);
      setColor(0);
      setSlide(0);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!product || lightboxOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setSlide((s) => Math.min(s + 1, slides.length - 1));
      if (e.key === "ArrowLeft") setSlide((s) => Math.max(s - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose, slides.length, lightboxOpen]);

  const handleAdd = () => {
    if (!product || !size) return;
    add({ ...product, size, color });
    onClose();
  };

  const handleWrite = () => {
    onClose();
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 200);
  };

  if (!product) {
    return <div className="modal-back" onClick={onClose} />;
  }

  return (
    <div className="modal-back open" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-slider">
          <div className="modal-slider-track">
            {slides.map((s, i) => (
              <div
                key={i}
                className={`modal-slider-slide ${i === slide ? "active" : ""}`}
                onClick={() => {
                  if (i === slide) setLightboxOpen(true);
                }}
                role="button"
                aria-label="Открыть фото на весь экран"
              >
                <Placeholder tag={s.tag} tone={s.tone} src={s.src} />
              </div>
            ))}
            <span className="modal-slider-counter">
              {String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="modal-slider-btn prev"
              onClick={() => setSlide((s) => Math.max(s - 1, 0))}
              disabled={slide === 0}
              aria-label="Предыдущее фото"
            >
              <Icon name="arrow" size={18} />
            </button>
            <button
              type="button"
              className="modal-slider-btn next"
              onClick={() => setSlide((s) => Math.min(s + 1, slides.length - 1))}
              disabled={slide === slides.length - 1}
              aria-label="Следующее фото"
            >
              <Icon name="arrow" size={18} />
            </button>
            <div className="modal-slider-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`modal-slider-dot ${i === slide ? "active" : ""}`}
                  onClick={() => setSlide(i)}
                  aria-label={`Фото ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="modal-body">
          <button className="modal-close" onClick={onClose} aria-label="Закрыть">
            <Icon name="close" size={14} />
          </button>
          <div>
            <div className="brand-tag" style={{ opacity: 0.6 }}>{product.brand}</div>
            <h2 className="modal-title">{product.name}</h2>
            <div className="modal-price" style={{ marginTop: 8 }}>{rub(product.price)}</div>
          </div>

          <p className="desc">{product.desc}</p>

          <div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              Цвет · {product.colorName}
            </div>
            <div className="color-row">
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  className={`color-dot ${i === color ? "active" : ""}`}
                  style={{ background: c }}
                  onClick={() => setColor(i)}
                  aria-label={`Цвет ${product.colorName}`}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
              <span>Размер</span>
              <a
                href="#size-chart"
                style={{ opacity: 0.5 }}
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  setTimeout(() => document.getElementById("size-chart")?.scrollIntoView({ behavior: "smooth" }), 200);
                }}
              >
                таблица размеров →
              </a>
            </div>
            <div className="size-row">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-chip ${size === s ? "active" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <ul className="detail-list">
            <li><span className="l">Цвет</span><span>{product.colorName}</span></li>
            <li><span className="l">Материал</span><span>{product.fabric}</span></li>
            <li><span className="l">Производство</span><span>{product.made}</span></li>
            <li><span className="l">Наличие</span><span>{product.availability ?? "уточняется у менеджера"}</span></li>
            <li><span className="l">Категория</span><span>{product.sub}</span></li>
          </ul>

          <div className="actions">
            <button className="btn primary" onClick={handleAdd}>
              В заявку <span className="arrow"><Icon name="arrow" size={16} /></span>
            </button>
            <button className="btn" onClick={handleWrite}>Написать</button>
          </div>
        </div>
      </div>
      <Lightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        startIndex={slide}
        images={
          product
            ? product.images.map((src, i) => ({
                src,
                alt: slides[i]?.tag ?? product.name,
              }))
            : []
        }
      />
    </div>
  );
}
