const ITEMS = [
  "Бесплатная доставка по РФ от 15 000 ₽",
  "Индивидуальный пошив по меркам",
  "Замер в шоуруме на Тверской",
  "Поддержка 7 дней в неделю",
];

export function TopBar() {
  return (
    <div className="topbar">
      <span className="topbar-side">Москва · Шоурум</span>
      <div className="marquee">
        {ITEMS.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
      <span className="topbar-side">RU · ₽</span>
    </div>
  );
}
