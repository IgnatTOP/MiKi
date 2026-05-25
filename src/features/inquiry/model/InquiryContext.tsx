"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { InquiryItem } from "@shared/types";

interface InquiryContextValue {
  items: InquiryItem[];
  add: (item: InquiryItem) => void;
  remove: (idx: number) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  toast: string;
  showToast: (m: string) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(""), 2200);
  }, []);

  const add = useCallback(
    (item: InquiryItem) => {
      setItems((arr) => [...arr, item]);
      showToast(`Добавлено: ${item.name} · ${item.size}`);
      window.setTimeout(() => setOpen(true), 300);
    },
    [showToast],
  );

  const remove = useCallback((idx: number) => {
    setItems((arr) => arr.filter((_, i) => i !== idx));
  }, []);

  const value = useMemo(
    () => ({ items, add, remove, open, setOpen, toast, showToast }),
    [items, add, remove, open, toast, showToast],
  );

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used inside InquiryProvider");
  return ctx;
}
