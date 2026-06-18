import type { Audience, AudienceId, Brand, Category, CategoryId, Product } from "@shared/types";

const MARIA_PATH = "/products/maria";
const WOMEN_SIZES = ["XS", "S", "M", "L"];

const COLOR_HEX: Record<string, string> = {
  "черный": "#0a0a0a",
  "синий": "#101941",
  "черный с леопардовым": "#7a5635",
  "розовый": "#e7bfca",
  "серый": "#86868b",
  "голубой": "#b9d9ee",
  "белый": "#fafaf8",
  "темно-зеленый": "#17352f",
  "лиловый": "#beb5d5",
};

const mariaImages = (...ids: string[]): string[] => ids.map((id) => `${MARIA_PATH}/img_${id}.jpg`);

const product = ({
  id,
  name,
  sub,
  price,
  colorName,
  images,
  tag,
  availability,
}: Pick<Product, "id" | "name" | "sub" | "price" | "colorName" | "images" | "tag" | "availability">): Product => ({
  id,
  name,
  brand: "MiKi",
  department: "training",
  audience: "women",
  sub,
  price,
  sizes: WOMEN_SIZES,
  colors: [COLOR_HEX[colorName] ?? "#0a0a0a"],
  colorName,
  images,
  tag,
  availability,
  desc:
    sub === "Боди"
      ? `${name} в цвете ${colorName}. Тренировочная модель для бальных танцев: чистые линии, эластичная посадка и свобода движения на паркете.`
      : `${name} в цвете ${colorName}. Тренировочные брюки для бальных танцев с аккуратной посадкой и силуэтом, который не мешает движению.`,
  fabric: sub === "Боди" ? "Бифлекс, эластичная сетка" : "Эластичный трикотаж",
  made: "Россия",
  days: availability ? "под заказ" : "уточняется у менеджера",
});

export const CATEGORIES: Category[] = [
  { id: "training", label: "Тренировочная одежда", count: 0 },
  { id: "tournament", label: "Платья для турнира", count: 0 },
];

export const AUDIENCES: Audience[] = [
  { id: "kids", label: "Дети" },
  { id: "women", label: "Девушки" },
  { id: "men", label: "Мужчины" },
];

export const DEPARTMENT_AUDIENCES: Record<CategoryId, AudienceId[]> = {
  training: ["kids", "women", "men"],
  tournament: ["kids", "women"],
};

export const SUBCATS: Record<CategoryId, Partial<Record<AudienceId, string[]>>> = {
  training: {
    kids: ["Платья", "Комплекты", "Брюки"],
    women: ["Платья", "Боди", "Брюки", "Юбки"],
    men: ["Поло", "Рубашки", "Брюки", "Жилетки"],
  },
  tournament: {
    kids: ["Платья"],
    women: ["Платья"],
  },
};

export const BRANDS: Brand[] = [{ name: "MiKi", italic: true }];

export const PRODUCTS: Product[] = [
  product({
    id: 1,
    name: "Боди Margaret",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5754", "5755", "5756", "5757", "5758", "5759", "5760", "5761"),
    tag: "NEW",
  }),
  product({
    id: 2,
    name: "Боди Margaret midnight sky",
    sub: "Боди",
    price: 4500,
    colorName: "синий",
    images: mariaImages("5763", "5764", "5765", "5766"),
    tag: "NEW",
  }),
  product({
    id: 3,
    name: "Боди Barbara",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5769", "5770", "5771", "5772", "5773"),
    tag: "NEW",
  }),
  product({
    id: 4,
    name: "Боди Barbara leopard",
    sub: "Боди",
    price: 4500,
    colorName: "черный с леопардовым",
    images: mariaImages("5774", "5776", "5777", "5772-2", "5773-2"),
    tag: "NEW",
  }),
  product({
    id: 5,
    name: "Боди Neo",
    sub: "Боди",
    price: 4000,
    colorName: "черный",
    images: mariaImages("5781", "5782", "5783", "5784"),
  }),
  product({
    id: 6,
    name: "Боди Mila pink",
    sub: "Боди",
    price: 4000,
    colorName: "розовый",
    images: mariaImages("5785", "5786", "5787"),
  }),
  product({
    id: 7,
    name: "Боди Mila grey",
    sub: "Боди",
    price: 4000,
    colorName: "серый",
    images: mariaImages("5788", "5789", "5790", "5787-2"),
  }),
  product({
    id: 8,
    name: "Боди Mila black",
    sub: "Боди",
    price: 4000,
    colorName: "черный",
    images: mariaImages("5791", "5792", "5793"),
  }),
  product({
    id: 9,
    name: "Боди Elena",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5794", "5795", "5796"),
  }),
  product({
    id: 10,
    name: "Боди Elena pink",
    sub: "Боди",
    price: 4500,
    colorName: "розовый",
    images: mariaImages("5797", "5798", "5799"),
  }),
  product({
    id: 11,
    name: "Боди Bolero",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5800", "5801", "5802", "5803", "5804"),
  }),
  product({
    id: 12,
    name: "Боди Bolero pink",
    sub: "Боди",
    price: 4500,
    colorName: "розовый",
    images: mariaImages("5806", "5807", "5805", "5803-2", "5804-2"),
  }),
  product({
    id: 13,
    name: "Боди Bolero blue",
    sub: "Боди",
    price: 4500,
    colorName: "голубой",
    images: mariaImages("5809", "5808", "5810", "5803-3", "5804-3"),
  }),
  product({
    id: 14,
    name: "Боди Rino",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5811", "5814", "5812", "5813", "5815", "5816"),
    tag: "Под заказ",
    availability: "Доступно под заказ",
  }),
  product({
    id: 15,
    name: "Боди Swan",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5817", "5819", "5820", "5818"),
  }),
  product({
    id: 16,
    name: "Боди Grape",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5822", "5823", "5821"),
  }),
  product({
    id: 17,
    name: "Боди Grape white",
    sub: "Боди",
    price: 4500,
    colorName: "белый",
    images: mariaImages("5824", "5825", "5826"),
  }),
  product({
    id: 18,
    name: "Боди Piero white",
    sub: "Боди",
    price: 4500,
    colorName: "белый",
    images: mariaImages("5827", "5828", "5829", "5830"),
  }),
  product({
    id: 19,
    name: "Боди Piero",
    sub: "Боди",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5831", "5832", "5833"),
  }),
  product({
    id: 20,
    name: "Штаны Dance",
    sub: "Брюки",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5837", "5838", "5839"),
  }),
  product({
    id: 21,
    name: "Штаны Dance pink",
    sub: "Брюки",
    price: 4500,
    colorName: "розовый",
    images: mariaImages("5840", "5841"),
  }),
  product({
    id: 22,
    name: "Штаны Dance blue",
    sub: "Брюки",
    price: 4500,
    colorName: "голубой",
    images: mariaImages("5842", "5843"),
  }),
  product({
    id: 23,
    name: "Штаны Dance grey",
    sub: "Брюки",
    price: 4500,
    colorName: "серый",
    images: mariaImages("5844", "5845", "5846"),
  }),
  product({
    id: 24,
    name: "Штаны Dance dark green",
    sub: "Брюки",
    price: 4500,
    colorName: "темно-зеленый",
    images: mariaImages("5847", "5848", "5849"),
  }),
  product({
    id: 25,
    name: "Штаны Bolero",
    sub: "Брюки",
    price: 4500,
    colorName: "черный",
    images: mariaImages("5853", "5854"),
  }),
  product({
    id: 26,
    name: "Штаны Perfecto",
    sub: "Брюки",
    price: 5000,
    colorName: "лиловый",
    images: mariaImages("5855", "5856", "5857", "5858", "5859", "5860", "5861"),
  }),
  product({
    id: 27,
    name: "Штаны Basic",
    sub: "Брюки",
    price: 5000,
    colorName: "черный",
    images: mariaImages("5862", "5863", "5864"),
  }),
];

export const MIN_PRICE = Math.min(...PRODUCTS.map((p) => p.price));
export const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

CATEGORIES.forEach((c) => {
  c.count = PRODUCTS.filter((p) => p.department === c.id).length;
});
