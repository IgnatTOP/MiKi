export type CategoryId = "training" | "tournament";
export type AudienceId = "kids" | "women" | "men";
export type ProductTag = "" | "NEW" | "SALE" | "Под заказ";

export interface Category {
  id: CategoryId;
  label: string;
  count: number;
}

export interface Audience {
  id: AudienceId;
  label: string;
}

export interface Brand {
  name: string;
  italic: boolean;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  department: CategoryId;
  audience: AudienceId;
  sub: string;
  price: number;
  sizes: string[];
  colors: string[];
  colorName: string;
  images: string[];
  tag?: ProductTag;
  availability?: string;
  desc: string;
  fabric: string;
  made: string;
  days: string;
}

export interface InquiryItem extends Product {
  size: string;
  color: number;
}
