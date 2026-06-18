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
            MiKi · BALLROOM DANCE WEAR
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
            Тренировочные боди и брюки для бальных танцев. Реальные модели из новой подборки — с фото, ценами и
            заказом через менеджера.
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
          src={IMAGES.hero()}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </section>
  );
}
