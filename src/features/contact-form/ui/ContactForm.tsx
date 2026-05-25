"use client";

import { useState } from "react";
import { Icon } from "@shared/ui/Icon";

export interface ContactFormData {
  name: string;
  phone: string;
  channel: "telegram" | "whatsapp" | "phone" | "email";
  message: string;
}

interface ContactFormProps {
  onSubmit: (form: ContactFormData) => void;
}

const initial: ContactFormData = { name: "", phone: "", channel: "telegram", message: "" };

export function ContactForm({ onSubmit }: ContactFormProps) {
  const [form, setForm] = useState<ContactFormData>(initial);

  const onChange =
    <K extends keyof ContactFormData>(k: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value as ContactFormData[K] }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    onSubmit(form);
    setForm(initial);
  };

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h3>Оставить заявку</h3>
      <p style={{ opacity: 0.6, margin: "0 0 8px", fontSize: 13 }}>
        Заполните форму — мы свяжемся в течение 30 минут с 11 до 21.
      </p>
      <div className="field">
        <label>Имя</label>
        <input value={form.name} onChange={onChange("name")} placeholder="Мария" />
      </div>
      <div className="field">
        <label>Телефон</label>
        <input value={form.phone} onChange={onChange("phone")} placeholder="+7 (___) ___-__-__" />
      </div>
      <div className="field">
        <label>Удобный канал связи</label>
        <select value={form.channel} onChange={onChange("channel")}>
          <option value="telegram">Telegram</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="phone">Звонок</option>
          <option value="email">Email</option>
        </select>
      </div>
      <div className="field">
        <label>Что подобрать?</label>
        <textarea
          value={form.message}
          onChange={onChange("message")}
          placeholder="Например: латина E-класс, размер S, к 15 июня"
        />
      </div>
      <button className="btn primary" type="submit" style={{ marginTop: 8 }}>
        Отправить заявку <span className="arrow"><Icon name="arrow" size={16} /></span>
      </button>
    </form>
  );
}
