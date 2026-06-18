import { Placeholder } from "@shared/ui/Placeholder";
import { IMAGES } from "@shared/config/images";

export function About() {
  return (
    <section className="about" id="about">
      <div className="about-img">
        <Placeholder
          tag="atelier · sewing detail · close-up"
          src={IMAGES.about()}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div className="about-text">
        <div className="eyebrow">О бренде</div>
        <h2>
          MiKi — это одежда, которая&nbsp;<em style={{ fontStyle: "italic" }}>работает в движении</em>.
        </h2>
        <p>
          Бальные танцы — это искусство, где важна каждая деталь. Хорошая одежда поддерживает чистоту линий,
          обеспечивает безупречную посадку и дает уверенность в каждом движении.
        </p>
        <p>
          В каталоге собраны реальные боди и брюки MiKi для тренировок. Турнирные платья, детские и мужские разделы
          подготовлены в структуре сайта и будут наполнены после следующих фото.
        </p>
        <div className="stats">
          <div className="stat">
            <div className="v">27</div>
            <div className="l">реальных позиций</div>
          </div>
          <div className="stat">
            <div className="v">2</div>
            <div className="l">основных раздела</div>
          </div>
          <div className="stat">
            <div className="v">3</div>
            <div className="l">группы размеров</div>
          </div>
        </div>
      </div>
    </section>
  );
}
