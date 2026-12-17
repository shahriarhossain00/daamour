"use server";

import { getProductsPage, orNull, toProductCard } from "@/lib/api";

export async function loadProductsPage(filters) {
  const result = await orNull(getProductsPage(filters));
  if (!result) return null;

  return { items: result.items.map(toProductCard), hasNext: result.hasNext };
}
