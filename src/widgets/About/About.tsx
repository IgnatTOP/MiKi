import { Placeholder } from "@shared/ui/Placeholder";
import { IMAGES } from "@shared/config/images";

export function About() {
  return (
    <section className="about" id="about">
      <div className="about-img">
        <Placeholder
          tag="atelier · sewing detail · close-up"
          src={IMAGES.about(1200, 1100)}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div className="about-text">
        <div className="eyebrow">О бренде</div>
        <h2>
          MiKi — это не магазин. Это&nbsp;<em style={{ fontStyle: "italic" }}>ателье на сцене</em>.
        </h2>
        <p>
          Мы собрали под одной крышей мастеров, которые шьют для сборных России, Европы и Латинской Америки. У нас нет
          полок со складскими остатками — каждое платье и каждый фрак собираются под танцора, по программе и под музыку.
        </p>
        <p>
          Бренды MiKi, Atelier, Studio Bella, Verde, Notte и Krasiva в одном пространстве: латина, стандарт, тренировка,
          конкурс. Замер в шоуруме на Тверской или дистанционно по фото.
        </p>
        <div className="stats">
          <div className="stat">
            <div className="v">12</div>
            <div className="l">лет на паркете</div>
          </div>
          <div className="stat">
            <div className="v">6</div>
            <div className="l">брендов в каталоге</div>
          </div>
          <div className="stat">
            <div className="v">800+</div>
            <div className="l">собранных образов</div>
          </div>
        </div>
      </div>
    </section>
  );
}
