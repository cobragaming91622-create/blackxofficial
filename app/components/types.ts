export const categories = ["Visa", "Mastercard", "RuPay"] as const;
export type Category = (typeof categories)[number];

export interface Product {
  id: string;
  category: Category;
  name: string;
  tier: string;
  network: string;
  cardHolder: string;
  limit: string;
  expiry: string;
  delivery: string;
  refund: string;
  qty: string;
  status: string;
  price: string;
  gradient: string;
  accent: string;
}