export type CategoryId = "all" | "women" | "men" | "kids" | "shoes" | "accessories";

export interface Category {
  id: CategoryId;
  label: string;
  count: number;
}

export interface Brand {
  name: string;
  italic: boolean;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  cat: Exclude<CategoryId, "all">;
  sub: string;
  price: number;
  sizes: string[];
  colors: string[];
  tag: "" | "NEW" | "SALE";
  desc: string;
  fabric: string;
  made: string;
  days: string;
}

export interface InquiryItem extends Product {
  size: string;
  color: number;
}
