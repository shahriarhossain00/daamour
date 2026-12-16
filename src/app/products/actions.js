"use server";

import {
  PRODUCTS_PER_PAGE,
  getAllProducts,
  getProductsPage,
  orNull,
  toProductCard,
} from "@/lib/api";

export async function loadProductsPage(page) {
  const result = await orNull(getProductsPage(page, PRODUCTS_PER_PAGE));
  if (!result) return null;

  return {
    items: result.items.map(toProductCard),
    page: result.page,
    totalPages: result.totalPages,
  };
}

export async function loadAllProducts() {
  const items = await orNull(getAllProducts());
  return items ? items.map(toProductCard) : null;
}
