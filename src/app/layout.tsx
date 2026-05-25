import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@shared/styles/globals.css";

export const metadata: Metadata = {
  title: "MiKi · Ballroom Atelier",
  description:
    "MiKi — мульти-бренд танцевальной одежды по бальным танцам. Latin, Standard, тренировочное, конкурс. Москва.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Italiana&family=Manrope:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
