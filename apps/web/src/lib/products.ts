"use cache";

import { cacheLife, cacheTag } from "next/cache";

export interface Product {
  id: string;
  name: string;
  price: number;
  inventory: number;
}

// Example data until a product service is configured.
const products: Product[] = [
  { id: "123", name: "Example product", price: 29.99, inventory: 10 },
];

export async function getProduct(id: string): Promise<Product | null> {
  cacheLife("products");
  cacheTag("products", `product-${id}`);
  return products.find((product) => product.id === id) ?? null;
}

export async function getProducts(): Promise<Product[]> {
  cacheLife("products");
  cacheTag("products");
  return products;
}
