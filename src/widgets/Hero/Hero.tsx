"use client";

import { Placeholder } from "@shared/ui/Placeholder";
import { Icon } from "@shared/ui/Icon";
import { IMAGES } from "@shared/config/images";

interface HeroProps {
  goShop: () => void;
}

export function Hero({ goShop }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-text">
        <div>
          <div className="eyebrow" style={{ marginBottom: 28 }}>
            СЕЗОН 2026 · LATIN & STANDARD
          </div>
          <h1>
            Одежда,
            <br />
            <em>которая танцует</em>
            <br />
            вместе с&nbsp;вами.
          </h1>
        </div>
        <div className="hero-meta">
          <p>
            Мульти-бренд танцевальной одежды. От тренировочного купальника до конкурсного платья — собираем образ под
            вашу программу.
          </p>
          <button className="btn primary" onClick={goShop}>
            Открыть каталог{" "}
            <span className="arrow">
              <Icon name="arrow" size={16} />
            </span>
          </button>
        </div>
      </div>
      <div className="hero-image">
        <Placeholder
          tag="hero · latin couple in motion"
          tone="dark"
          src={IMAGES.hero(1400, 1700)}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </section>
  );
}
