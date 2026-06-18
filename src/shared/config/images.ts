const maria = (file: string): string => `/products/maria/${file}`;

const CATEGORY_PHOTOS: Record<string, string> = {
  training: "img_5804.jpg",
  tournament: "img_5811.jpg",
  sizes: "img_5848.jpg",
};

export const IMAGES = {
  hero: (): string => maria("img_5804.jpg"),
  about: (): string => maria("img_5754.jpg"),
  category: (id: string): string => maria(CATEGORY_PHOTOS[id] ?? "img_5754.jpg"),
};
