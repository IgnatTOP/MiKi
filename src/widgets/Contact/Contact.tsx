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
          Заказ оформляется через прямой контакт с менеджером. Напишите в Telegram, MAX или WhatsApp — уточним модель,
          размер, цвет и наличие.
        </p>
        <div className="contact-lines">
          <div className="contact-line"><span className="l">Telegram</span><span className="v">+7-999-867-30-69</span></div>
          <div className="contact-line"><span className="l">MAX</span><span className="v">+7-999-867-30-69</span></div>
          <div className="contact-line"><span className="l">WhatsApp</span><span className="v">+7-925-514-75-62</span></div>
          <div className="contact-line"><span className="l">Заказы</span><span className="v">пишите на любой из двух номеров</span></div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
          <a className="icon-btn" style={{ border: "1px solid rgba(255,255,255,0.18)", color: "var(--paper)" }} href="#"><Icon name="tg" /></a>
          <a className="icon-btn" style={{ border: "1px solid rgba(255,255,255,0.18)", color: "var(--paper)" }} href="#"><Icon name="wa" /></a>
        </div>
      </div>
      <ContactForm onSubmit={onSubmit} />
    </section>
  );
}
