export function rub(n: number): string {
  return n.toLocaleString("ru-RU") + " ₽";
}

export function pic(seed: string | number, w = 800, h = 1067): string {
  return `https://picsum.photos/seed/${encodeURIComponent("miki-" + seed)}/${w}/${h}?grayscale`;
}
