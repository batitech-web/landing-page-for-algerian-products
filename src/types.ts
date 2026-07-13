export interface Product {
  id: 'pack' | 'rope' | 'mat';
  name_ar: string;
  name_en: string;
  price: number;
  oldPrice: number;
  description_ar: string;
  image: string;
  badge_ar?: string;
  items_ar: string[];
  subtitle_ar?: string;
}

export interface Wilaya {
  name: string;
  fee: number;
}

export interface OrderData {
  product: string;
  productId: string;
  color: string;
  fullname: string;
  phone: string;
  wilaya: string;
  commune: string;
  shipmentFee: number;
  totalFee: number;
}


