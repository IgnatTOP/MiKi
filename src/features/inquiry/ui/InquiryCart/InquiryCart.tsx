"use client";

import { Icon } from "@shared/ui/Icon";
import { Placeholder } from "@shared/ui/Placeholder";
import { rub } from "@shared/lib/format";
import { IMAGES } from "@shared/config/images";
import { useInquiry } from "../../model/InquiryContext";

interface InquiryCartProps {
  goToContact: () => void;
}

export function InquiryCart({ goToContact }: InquiryCartProps) {
  const { open, setOpen, items, remove } = useInquiry();
  const total = items.reduce((s, i) => s + i.price, 0);
  return (
    <div className={`cart-back ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
      <aside className="cart" onClick={(e) => e.stopPropagation()}>
        <div className="cart-head">
          <h3>Ваша заявка</h3>
          <button
            className="modal-close"
            onClick={() => setOpen(false)}
            style={{ position: "static" }}
            aria-label="Закрыть"
          >
            <Icon name="close" size={14} />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="e">Пока пусто</div>
            <div className="mono">Добавьте товары из каталога</div>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {items.map((it, idx) => (
                <div className="cart-row" key={idx}>
                  <Placeholder tag="img" src={IMAGES.product(it.id, 0, 200, 267)} style={{ width: 72 }} />
                  <div>
                    <div className="brand-tag" style={{ opacity: 0.5 }}>{it.brand}</div>
                    <div className="name">{it.name}</div>
                    <div className="sub">Размер {it.size} · цвет {it.color + 1}</div>
                    <button className="remove" onClick={() => remove(idx)}>удалить</button>
                  </div>
                  <div className="price">{rub(it.price)}</div>
                </div>
              ))}
            </div>
            <div className="cart-foot">
              <div className="cart-total">
                <span className="mono" style={{ opacity: 0.6 }}>Итого ориентировочно</span>
                <span className="v">{rub(total)}</span>
              </div>
              <p style={{ fontSize: 12, opacity: 0.55, margin: 0 }}>
                Окончательная стоимость подтверждается менеджером после уточнения размеров и комплектации.
              </p>
              <button className="btn primary" style={{ justifyContent: "center" }} onClick={goToContact}>
                Перейти к контактам <span className="arrow"><Icon name="arrow" size={16} /></span>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
