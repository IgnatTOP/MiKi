import type { Category, Brand, Product } from "@shared/types";

export const CATEGORIES: Category[] = [
  { id: "all", label: "Все", count: 0 },
  { id: "women", label: "Женское", count: 0 },
  { id: "men", label: "Мужское", count: 0 },
  { id: "kids", label: "Детское", count: 0 },
  { id: "shoes", label: "Обувь", count: 0 },
  { id: "accessories", label: "Аксессуары", count: 0 },
];

export const SUBCATS: Record<string, string[]> = {
  women: ["Платья Latin", "Платья Standard", "Тренировочное", "Купальники", "Юбки"],
  men: ["Фраки", "Рубашки", "Брюки", "Тренировочное"],
  kids: ["Платья", "Костюмы", "Тренировочное"],
  shoes: ["Латина", "Стандарт", "Тренировочная"],
  accessories: ["Колготки", "Украшения", "Сетки", "Подъюбники"],
};

export const BRANDS: Brand[] = [
  { name: "MiKi", italic: true },
  { name: "Atelier", italic: false },
  { name: "Studio Bella", italic: true },
  { name: "Verde", italic: false },
  { name: "Notte", italic: true },
  { name: "Krasiva", italic: false },
];

export const PRODUCTS: Product[] = [
  { id: 1, name: "Платье Aurora", brand: "MiKi", cat: "women", sub: "Платья Latin", price: 38900, sizes: ["XS","S","M","L"], colors: ["#0a0a0a","#7a1f2a"], tag: "NEW", desc: "Латиноамериканское платье из эластичной сетки с асимметричным подолом и каплевидным вырезом на спине. Кристаллы Preciosa вручную нашиваются по корсету.", fabric: "Сетка стрейч, велюр", made: "Россия", days: "10–14 дн." },
  { id: 2, name: "Платье Cygnus", brand: "Atelier", cat: "women", sub: "Платья Standard", price: 64500, sizes: ["S","M","L"], colors: ["#0a0a0a","#fafaf8"], tag: "", desc: "Бальное платье Standard. Силуэт А-линии, многослойная юбка из крепдешина. Идеально держит форму в вальсе и фокстроте.", fabric: "Крепдешин, шифон", made: "Италия", days: "21–28 дн." },
  { id: 3, name: "Топ Vela", brand: "MiKi", cat: "women", sub: "Тренировочное", price: 4900, sizes: ["XS","S","M","L","XL"], colors: ["#0a0a0a","#2a2a2a","#fafaf8"], tag: "", desc: "Тренировочный топ с открытой спиной. Бесшовная конструкция, плотная сетка, поддержка корпуса.", fabric: "Полиамид, эластан", made: "Россия", days: "3–5 дн." },
  { id: 4, name: "Юбка Lira", brand: "Studio Bella", cat: "women", sub: "Юбки", price: 8400, sizes: ["XS","S","M","L"], colors: ["#0a0a0a"], tag: "", desc: "Тренировочная юбка восьмиклинка из плотного шифона. Высокая посадка, длина миди.", fabric: "Шифон, подкладка", made: "Россия", days: "5–7 дн." },
  { id: 5, name: "Купальник Notte", brand: "Notte", cat: "women", sub: "Купальники", price: 7200, sizes: ["XS","S","M"], colors: ["#0a0a0a"], tag: "", desc: "Боди с длинным рукавом и глубоким вырезом. Тело: матовый бифлекс. Идеально под Latin.", fabric: "Бифлекс матовый", made: "Россия", days: "5–7 дн." },
  { id: 6, name: "Платье Mira", brand: "Krasiva", cat: "women", sub: "Платья Latin", price: 32000, sizes: ["S","M","L"], colors: ["#0a0a0a","#1a1a1a"], tag: "SALE", desc: "Latin-платье с бахромой по подолу. Корсет из стрейч-велюра, юбка многослойная.", fabric: "Велюр, бахрома", made: "Россия", days: "7–10 дн." },
  { id: 7, name: "Платье Étoile", brand: "Atelier", cat: "women", sub: "Платья Standard", price: 72000, sizes: ["S","M"], colors: ["#fafaf8","#e2dfd6"], tag: "", desc: "Standard-платье цвета жемчуга. Перья марабу по подолу и манжетам. Колоссальный объём юбки.", fabric: "Шёлк, перья", made: "Италия", days: "28–35 дн." },
  { id: 8, name: "Боди Cassia", brand: "MiKi", cat: "women", sub: "Купальники", price: 6400, sizes: ["XS","S","M","L"], colors: ["#0a0a0a"], tag: "", desc: "Тренировочное боди с глубоким декольте и открытой спиной. Эластичный бифлекс премиум.", fabric: "Бифлекс", made: "Россия", days: "3–5 дн." },
  { id: 9, name: "Юбка Vento", brand: "Verde", cat: "women", sub: "Юбки", price: 11900, sizes: ["XS","S","M","L"], colors: ["#0a0a0a"], tag: "NEW", desc: "Юбка-солнце для Latin с асимметричным подолом. Лёгкая, держит форму в движении.", fabric: "Креп-стрейч", made: "Россия", days: "5–7 дн." },
  { id: 10, name: "Фрак Onegin", brand: "Atelier", cat: "men", sub: "Фраки", price: 84000, sizes: ["46","48","50","52"], colors: ["#0a0a0a"], tag: "", desc: "Классический фрак для Standard. Шерсть super 120, шёлковые лацканы. Индивидуальная посадка.", fabric: "Шерсть super 120", made: "Италия", days: "30–45 дн." },
  { id: 11, name: "Рубашка Nero", brand: "MiKi", cat: "men", sub: "Рубашки", price: 5900, sizes: ["S","M","L","XL"], colors: ["#0a0a0a","#fafaf8"], tag: "", desc: "Танцевальная рубашка с боди-вставкой. Не выходит из брюк во время выступлений.", fabric: "Хлопок-стрейч", made: "Россия", days: "5–7 дн." },
  { id: 12, name: "Брюки Strada", brand: "Krasiva", cat: "men", sub: "Брюки", price: 12400, sizes: ["46","48","50","52","54"], colors: ["#0a0a0a"], tag: "", desc: "Брюки Latin со стрелкой и атласным лампасом. Узкое прилегание, высокая посадка.", fabric: "Шерсть, атлас", made: "Россия", days: "10–14 дн." },
  { id: 13, name: "Брюки Standard 01", brand: "Atelier", cat: "men", sub: "Брюки", price: 18900, sizes: ["46","48","50","52"], colors: ["#0a0a0a"], tag: "", desc: "Классические бальные брюки Standard. Свободный крой, шёлковый лампас.", fabric: "Шерсть", made: "Италия", days: "21–28 дн." },
  { id: 14, name: "Топ Velo", brand: "MiKi", cat: "men", sub: "Тренировочное", price: 3800, sizes: ["S","M","L","XL"], colors: ["#0a0a0a","#2a2a2a"], tag: "", desc: "Тренировочный мужской топ с длинным рукавом, эластичный.", fabric: "Полиамид", made: "Россия", days: "3–5 дн." },
  { id: 15, name: "Рубашка Bianca", brand: "Studio Bella", cat: "men", sub: "Рубашки", price: 8200, sizes: ["S","M","L"], colors: ["#fafaf8"], tag: "", desc: "Белая рубашка для Standard. Жёсткий воротник-стойка, манжеты с запонками.", fabric: "Хлопок-поплин", made: "Россия", days: "7–10 дн." },
  { id: 16, name: "Платье Lalita", brand: "MiKi", cat: "kids", sub: "Платья", price: 14900, sizes: ["6","8","10","12"], colors: ["#0a0a0a","#fafaf8"], tag: "NEW", desc: "Платье для детских соревнований Juvenile. Гипоаллергенные ткани, без молний и крючков.", fabric: "Бифлекс, шифон", made: "Россия", days: "10–14 дн." },
  { id: 17, name: "Костюм Juno", brand: "Krasiva", cat: "kids", sub: "Костюмы", price: 17200, sizes: ["8","10","12","14"], colors: ["#0a0a0a"], tag: "", desc: "Детский костюм Latin: топ и юбка. Лёгкий, тянется во все стороны.", fabric: "Бифлекс матовый", made: "Россия", days: "10–14 дн." },
  { id: 18, name: "Платье Sole", brand: "Studio Bella", cat: "kids", sub: "Платья", price: 19800, sizes: ["8","10","12"], colors: ["#0a0a0a","#fafaf8"], tag: "", desc: "Платье E-класс. Открытая спина, юбка-солнце, декор стразами Asfour.", fabric: "Сетка стрейч", made: "Россия", days: "14–21 дн." },
  { id: 19, name: "Купальник Mini", brand: "MiKi", cat: "kids", sub: "Тренировочное", price: 3200, sizes: ["6","8","10","12","14"], colors: ["#0a0a0a"], tag: "", desc: "Базовый детский купальник для тренировок. Бифлекс премиум, плоские швы.", fabric: "Бифлекс", made: "Россия", days: "3–5 дн." },
  { id: 20, name: "Рубашка Pico", brand: "MiKi", cat: "kids", sub: "Костюмы", price: 4400, sizes: ["8","10","12","14"], colors: ["#fafaf8","#0a0a0a"], tag: "", desc: "Детская танцевальная рубашка с боди-вставкой. Не вылезает из брюк.", fabric: "Хлопок-стрейч", made: "Россия", days: "5–7 дн." },
  { id: 21, name: "Туфли Latin 75", brand: "Verde", cat: "shoes", sub: "Латина", price: 16400, sizes: ["35","36","37","38","39"], colors: ["#0a0a0a"], tag: "", desc: "Туфли Latin, каблук 75 мм. Замшевая стелька, открытый носок, ремешок.", fabric: "Сатин, замша", made: "Россия", days: "7–10 дн." },
  { id: 22, name: "Туфли Standard A", brand: "Verde", cat: "shoes", sub: "Стандарт", price: 17900, sizes: ["35","36","37","38","39"], colors: ["#fafaf8","#0a0a0a"], tag: "", desc: "Закрытые туфли Standard. Кожаная подошва, каблук 55 мм.", fabric: "Сатин, кожа", made: "Россия", days: "10–14 дн." },
  { id: 23, name: "Туфли Practice", brand: "MiKi", cat: "shoes", sub: "Тренировочная", price: 9800, sizes: ["35","36","37","38","39","40"], colors: ["#0a0a0a"], tag: "", desc: "Тренировочные туфли. Каблук 45 мм, мягкий супинатор, замша.", fabric: "Замша, кожа", made: "Россия", days: "5–7 дн." },
  { id: 24, name: "Колготки Pro", brand: "MiKi", cat: "accessories", sub: "Колготки", price: 1900, sizes: ["S","M","L"], colors: ["#d4a373","#0a0a0a"], tag: "", desc: "Танцевальные колготки 60 ден, без шва на пятке. Высокая посадка.", fabric: "Полиамид, эластан", made: "Италия", days: "1–2 дн." },
  { id: 25, name: "Серьги Stella", brand: "Notte", cat: "accessories", sub: "Украшения", price: 4800, sizes: ["ONE"], colors: ["#fafaf8"], tag: "", desc: "Длинные серьги с кристаллами Preciosa. Лёгкие, не оттягивают мочку.", fabric: "Латунь, кристалл", made: "Россия", days: "3–5 дн." },
  { id: 26, name: "Сетка для волос", brand: "MiKi", cat: "accessories", sub: "Сетки", price: 380, sizes: ["ONE"], colors: ["#0a0a0a","#7a4b2a"], tag: "", desc: "Невидимая сетка для пучка. Натуральные волосы, ручная вязка.", fabric: "Натуральный волос", made: "Италия", days: "1–2 дн." },
  { id: 27, name: "Подъюбник Volna", brand: "Studio Bella", cat: "accessories", sub: "Подъюбники", price: 6200, sizes: ["ONE"], colors: ["#fafaf8","#0a0a0a"], tag: "", desc: "Кринолин из мягкого фатина. Создаёт объём для Standard платья.", fabric: "Фатин", made: "Россия", days: "5–7 дн." },
];

CATEGORIES.forEach((c) => {
  c.count = c.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length;
});
