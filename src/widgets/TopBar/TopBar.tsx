const ITEMS = [
  "Тренировочные боди и брюки MiKi",
  "Размеры и наличие уточняются у менеджера",
  "Заказ в Telegram, MAX или WhatsApp",
  "+7-999-867-30-69 · +7-925-514-75-62",
];

export function TopBar() {
  return (
    <div className="topbar">
      <span className="topbar-side">MiKi · dance wear</span>
      <div className="marquee">
        {ITEMS.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
      <span className="topbar-side">RU · ₽</span>
    </div>
  );
}
