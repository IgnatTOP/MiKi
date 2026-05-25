/**
 * Curated stock photo IDs from Unsplash on fashion / dance / atelier themes.
 * All IDs below have been verified to load at runtime (HEAD 200).
 *
 * When real photos from Maria arrive — replace IMAGES.products[id] entries
 * (or any single URL) directly with the new src.
 */

const unsplash = (id: string, w = 900, h = 1200): string =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&crop=entropy&auto=format&q=75`;

// Pool of verified fashion / dance / model photos.
const POOL = [
  "1490481651871-ab68de25d43d",
  "1483985988355-763728e1935b",
  "1487412720507-e7ab37603c6f",
  "1496217590455-aa63a8350eea",
  "1539109136881-3be0616acf4b",
  "1518709268805-4e9042af2176",
  "1547036967-23d11aacaee0",
  "1517732306149-e8f829eb588a",
  "1494214528962-eb18bbbb5b4a",
  "1494790108377-be9c29b29330",
  "1465101046530-73398c7f28ca",
  "1502716119720-b23a93e5fe1b",
  "1469334031218-e382a71b716b",
  "1500336624523-d727130c3328",
  "1503342217505-b0a15ec3261c",
  "1487222477894-8943e31ef7b2",
  "1518609571773-39b7d303a87b",
  "1551803091-e20673f15770",
  "1490902931801-d6f80ca94fe4",
  "1564564321837-a57b7070ac4f",
  "1515886657613-9f3515b0c78f",
  "1525507119028-ed4c629a60a3",
  "1556228720-195a672e8a03",
  "1485518882345-15568b007407",
  "1572804013427-4d7ca7268217",
  "1531299241048-1d3d4a76f717",
  "1519748771451-a94c596fad67",
];

// Hero / about / category photos.
const HERO_PHOTO = "1502716119720-b23a93e5fe1b";      // couple / dramatic
const ABOUT_PHOTO = "1559563458-527698bf5295";        // sewing / atelier detail
const CATEGORY_PHOTOS: Record<string, string> = {
  women: "1496217590455-aa63a8350eea",
  men: "1507003211169-0a1dd7228f2d",
  kids: "1503454537195-1dcabb73ffb9",
  shoes: "1535025639604-9a804c092faa",
  accessories: "1623660053975-cf75a8be0908",
};

function productSet(id: number): [string, string, string] {
  const a = POOL[(id * 3) % POOL.length];
  const b = POOL[(id * 3 + 7) % POOL.length];
  const c = POOL[(id * 3 + 13) % POOL.length];
  return [a, b, c];
}

export const IMAGES = {
  hero: (w = 1400, h = 1700): string => unsplash(HERO_PHOTO, w, h),
  about: (w = 1200, h = 1100): string => unsplash(ABOUT_PHOTO, w, h),
  category: (id: string, w = 700, h = 880): string => {
    const photo = CATEGORY_PHOTOS[id] ?? POOL[0];
    return unsplash(photo, w, h);
  },
  product: (id: number, index: 0 | 1 | 2, w = 900, h = 1200): string => {
    return unsplash(productSet(id)[index], w, h);
  },
};
