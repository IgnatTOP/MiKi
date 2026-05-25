"use client";

import { useEffect, useState } from "react";
import { Icon } from "@shared/ui/Icon";

export interface LightboxImage {
  src: string;
  alt?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  startIndex?: number;
  open: boolean;
  onClose: () => void;
}

export function Lightbox({ images, startIndex = 0, open, onClose }: LightboxProps) {
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    if (open) setIndex(startIndex);
  }, [open, startIndex]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, images.length - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, images.length]);

  if (!open || images.length === 0) return null;

  const current = images[index];

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button
        type="button"
        className="lightbox-close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Закрыть"
      >
        <Icon name="close" size={18} />
      </button>

      <span className="lightbox-counter">
        {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
      </span>

      {index > 0 && (
        <button
          type="button"
          className="lightbox-btn prev"
          onClick={(e) => {
            e.stopPropagation();
            setIndex((i) => Math.max(i - 1, 0));
          }}
          aria-label="Предыдущее фото"
        >
          <Icon name="arrow" size={22} />
        </button>
      )}
      {index < images.length - 1 && (
        <button
          type="button"
          className="lightbox-btn next"
          onClick={(e) => {
            e.stopPropagation();
            setIndex((i) => Math.min(i + 1, images.length - 1));
          }}
          aria-label="Следующее фото"
        >
          <Icon name="arrow" size={22} />
        </button>
      )}

      <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current.src} alt={current.alt || ""} />
      </div>

      {images.length > 1 && (
        <div className="lightbox-dots" onClick={(e) => e.stopPropagation()}>
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`lightbox-dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Фото ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
