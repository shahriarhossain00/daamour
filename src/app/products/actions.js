"use server";

import { PRODUCTS_PER_PAGE, getProductsPage, orNull, toProductCard } from "@/lib/api";

export async function loadProductsPage(page) {
  const result = await orNull(getProductsPage(page, PRODUCTS_PER_PAGE));
  if (!result) return null;

  return {
    items: result.items.map(toProductCard),
    page: result.page,
    totalPages: result.totalPages,
  };
}
