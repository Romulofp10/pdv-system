import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Comanda {
  id: string;
  number: string | number;
  items: CartItem[];
}
