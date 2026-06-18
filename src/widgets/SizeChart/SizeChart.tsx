"use client";

const GROUPS = [
  {
    title: "Девушки",
    rows: ["XS", "S", "M", "L"],
    note: "Для боди и брюк менеджер уточняет рост, обхват груди, талии, бедер и длину изделия.",
  },
  {
    title: "Дети",
    rows: ["Рост", "Возраст", "Обхваты"],
    note: "Детская сетка будет заполнена после согласования точных мерок для платьев, комплектов и брюк.",
  },
  {
    title: "Мужчины",
    rows: ["Размер", "Рост", "Посадка"],
    note: "Мужская сетка готовится для поло, рубашек, брюк и жилеток.",
  },
];

export function SizeChart() {
  return (
    <section className="section size-chart" id="size-chart">
      <div className="section-head">
        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Размерная сетка</div>
          <h2>
            Подбор размера
            <br />
            <em style={{ fontStyle: "italic" }}>через менеджера.</em>
          </h2>
        </div>
        <p style={{ maxWidth: 420, opacity: 0.7, margin: 0 }}>
          Точные таблицы для мужчин, девушек и детей будут добавлены после согласования. Пока заказ оформляется через
          уточнение мерок в мессенджере.
        </p>
      </div>
      <div className="size-grid">
        {GROUPS.map((group) => (
          <article className="size-panel" key={group.title}>
            <div className="eyebrow">{group.title}</div>
            <div className="size-row-list">
              {group.rows.map((row) => (
                <span key={row}>{row}</span>
              ))}
            </div>
            <p>{group.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
