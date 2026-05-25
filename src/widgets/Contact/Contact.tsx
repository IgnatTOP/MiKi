"use client";

import { Icon } from "@shared/ui/Icon";
import { ContactForm, type ContactFormData } from "@features/contact-form";

interface ContactProps {
  onSubmit: (form: ContactFormData) => void;
}

export function Contact({ onSubmit }: ContactProps) {
  return (
    <section className="contact" id="contact">
      <div>
        <div className="eyebrow" style={{ opacity: 0.6, marginBottom: 22 }}>Контакты</div>
        <h2>
          Напишите нам
          <br />
          <em style={{ fontStyle: "italic" }}>в любой мессенджер.</em>
        </h2>
        <p style={{ opacity: 0.7, maxWidth: 480, margin: "0 0 28px" }}>
          Заказ оформляется через прямой контакт с менеджером. Мы уточним размеры, цвет, программу и дату, к которой
          нужен костюм — и пришлём подтверждение.
        </p>
        <div className="contact-lines">
          <div className="contact-line"><span className="l">Telegram</span><span className="v">@miki_dancewear</span></div>
          <div className="contact-line"><span className="l">WhatsApp</span><span className="v">+7 (903) 000-12-34</span></div>
          <div className="contact-line"><span className="l">Phone</span><span className="v">+7 (495) 000-12-34</span></div>
          <div className="contact-line"><span className="l">Email</span><span className="v">hello@miki.dance</span></div>
          <div className="contact-line"><span className="l">Showroom</span><span className="v">Москва, ул. Тверская 12, к 3</span></div>
          <div className="contact-line"><span className="l">Hours</span><span className="v">Пн–Вс · 11:00 – 21:00</span></div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
          <a className="icon-btn" style={{ border: "1px solid rgba(255,255,255,0.18)", color: "var(--paper)" }} href="#"><Icon name="tg" /></a>
          <a className="icon-btn" style={{ border: "1px solid rgba(255,255,255,0.18)", color: "var(--paper)" }} href="#"><Icon name="wa" /></a>
          <a className="icon-btn" style={{ border: "1px solid rgba(255,255,255,0.18)", color: "var(--paper)" }} href="#"><Icon name="ig" /></a>
        </div>
      </div>
      <ContactForm onSubmit={onSubmit} />
    </section>
  );
}
