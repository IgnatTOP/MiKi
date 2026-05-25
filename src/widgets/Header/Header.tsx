"use client";

import { MikiLogo } from "@shared/ui/MikiLogo";
import { Icon } from "@shared/ui/Icon";

interface NavLink {
  id: string;
  label: string;
}

const LINKS: NavLink[] = [
  { id: "home", label: "Главная" },
  { id: "shop", label: "Каталог" },
  { id: "women", label: "Женское" },
  { id: "men", label: "Мужское" },
  { id: "kids", label: "Детское" },
  { id: "shoes", label: "Обувь" },
  { id: "about", label: "О бренде" },
  { id: "contact", label: "Контакты" },
];

interface HeaderProps {
  active: string;
  setActive: (id: string) => void;
  openCart: () => void;
  openSearch: () => void;
  openMobileMenu: () => void;
  cartCount: number;
}

export function Header({ active, setActive, openCart, openSearch, openMobileMenu, cartCount }: HeaderProps) {
  const left = LINKS.slice(0, 4);
  const right = LINKS.slice(4);

  return (
    <header className="header" id="top">
      <button
        className="burger"
        onClick={openMobileMenu}
        aria-label="Меню"
      >
        <span />
        <span />
        <span />
      </button>
      <nav className="header-left">
        {left.map((l) => (
          <button
            key={l.id}
            className={`nav-link ${active === l.id ? "active" : ""}`}
            onClick={() => setActive(l.id)}
          >
            {l.label}
          </button>
        ))}
      </nav>
      <button onClick={() => setActive("home")} style={{ display: "block" }} className="header-logo">
        <MikiLogo size={34} />
      </button>
      <nav className="header-right">
        {right.map((l) => (
          <button
            key={l.id}
            className={`nav-link ${active === l.id ? "active" : ""}`}
            onClick={() => setActive(l.id)}
          >
            {l.label}
          </button>
        ))}
        <span className="header-divider" />
        <button className="icon-btn" onClick={openSearch} aria-label="Поиск">
          <Icon name="search" />
        </button>
        <button className="icon-btn header-heart" aria-label="Избранное">
          <Icon name="heart" />
        </button>
        <button className="icon-btn" onClick={openCart} aria-label="Заказ">
          <Icon name="bag" />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </nav>
    </header>
  );
}
