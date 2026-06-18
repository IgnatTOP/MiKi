"use client";

import { useEffect } from "react";
import { Icon } from "@shared/ui/Icon";
import { MikiLogo } from "@shared/ui/MikiLogo";

interface NavLink {
  id: string;
  label: string;
}

const LINKS: NavLink[] = [
  { id: "home", label: "Главная" },
  { id: "shop", label: "Каталог" },
  { id: "training", label: "Тренировочная" },
  { id: "tournament", label: "Турнир" },
  { id: "sizes", label: "Размеры" },
  { id: "about", label: "О бренде" },
  { id: "contact", label: "Контакты" },
];

interface MobileMenuProps {
  open: boolean;
  active: string;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function MobileMenu({ open, active, onClose, onNavigate }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleClick = (id: string) => {
    onNavigate(id);
    onClose();
  };

  return (
    <div className={`mobile-menu ${open ? "open" : ""}`} role="dialog" aria-hidden={!open}>
      <div className="mobile-menu-head">
        <MikiLogo size={28} />
        <button className="modal-close" onClick={onClose} aria-label="Закрыть меню" style={{ position: "static" }}>
          <Icon name="close" size={16} />
        </button>
      </div>
      <nav className="mobile-menu-nav">
        {LINKS.map((l) => (
          <button
            key={l.id}
            className={`mobile-menu-link ${active === l.id ? "active" : ""}`}
            onClick={() => handleClick(l.id)}
          >
            <span>{l.label}</span>
            <Icon name="arrow" size={16} />
          </button>
        ))}
      </nav>
      <div className="mobile-menu-foot">
        <a className="mobile-menu-contact" href="tel:+79998673069">
          <span className="l">Телефон</span>
          <span className="v">+7-999-867-30-69</span>
        </a>
        <a className="mobile-menu-contact" href="tel:+79255147562">
          <span className="l">Дополнительно</span>
          <span className="v">+7-925-514-75-62</span>
        </a>
        <div className="mobile-menu-social">
          <a className="icon-btn" href="#" aria-label="Telegram"><Icon name="tg" /></a>
          <a className="icon-btn" href="#" aria-label="WhatsApp"><Icon name="wa" /></a>
        </div>
      </div>
    </div>
  );
}
