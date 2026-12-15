export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(
  /\/$/,
  "",
);

export const TOKEN_KEY = "daamour_tokens";
export const AUTH_EVENT = "daamour-auth";

export class ApiError extends Error {
  constructor(status, data) {
    super(errorMessage(data) || `Request failed (${status})`);
    this.status = status;
    this.data = data;
  }
}

function errorMessage(data) {
  if (!data) return "";
  if (typeof data === "string") return data;
  if (data.detail) return String(data.detail);
  return Object.entries(data)
    .map(([field, value]) => `${field}: ${[].concat(value).join(" ")}`)
    .join(" | ");
}

export function getTokens() {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(TOKEN_KEY));
  } catch {
    return null;
  }
}

export function saveTokens(tokens) {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(tokens));
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

async function refreshAccess() {
  const refresh = getTokens()?.refresh;
  if (!refresh) return false;
  try {
    const data = await request("/api/token/refresh/", { method: "POST", body: { refresh } });
    saveTokens({ refresh: data.refresh ?? refresh, access: data.access });
    return true;
  } catch {
    clearTokens();
    return false;
  }
}

async function request(path, { method = "GET", body, auth = false, retry = true } = {}) {
  const headers = {};
  let payload = body;

  if (auth) {
    const access = getTokens()?.access;
    if (access) headers.Authorization = `Bearer ${access}`;
  }

  if (body !== undefined && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: payload,
    cache: "no-store",
  });

  if (response.status === 401 && auth && retry && (await refreshAccess())) {
    return request(path, { method, body, auth, retry: false });
  }

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, data);
  return data;
}

const get = (path) => request(path);
const post = (path, body) => request(path, { method: "POST", body, auth: true });
const patch = (path, body) => request(path, { method: "PATCH", body, auth: true });
const put = (path, body) => request(path, { method: "PUT", body, auth: true });

const singleton = (base) => ({
  list: () => get(base),
  get: () => get(`${base}edit/`),
  create: (body) => post(base, body),
  update: (body) => patch(`${base}edit/`, body),
  replace: (body) => put(`${base}edit/`, body),
});

export const api = {
  auth: {
    login: (username, password) =>
      request("/api/token/", { method: "POST", body: { username, password } }),
    refresh: (refresh) => request("/api/token/refresh/", { method: "POST", body: { refresh } }),
  },

  hero: singleton("/Home/hero-page-data/"),
  footer: singleton("/Home/footer/"),
  recommendations: singleton("/Home/our-recommendations/"),
  brandStory: singleton("/Home/brand-story-section/"),
  bestSellers: singleton("/Home/our-best-sellers/"),

  products: {
    list: () => get("/Perfumes/product/"),
    get: (id) => get(`/Perfumes/product/${id}/`),
    similar: (id) => get(`/Perfumes/find-similar-products/${id}/`),
    layers: (id) => get(`/Perfumes/product-fragrance-layers/${id}/`),
    discoverPic: (id) => get(`/Perfumes/discover-layer-pic/${id}/`),
  },

  impressions: {
    list: () => get("/Perfumes/product-impression-section/"),
  },
};

export const orNull = (promise) => promise.catch(() => null);

export const toArray = (data) => (Array.isArray(data) ? data : (data?.results ?? []));

export function toFormData(values) {
  const form = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value)) {
      const repeat = value.every((item) => item instanceof File || typeof item === "number");
      if (repeat) value.forEach((item) => form.append(key, item));
      else form.append(key, JSON.stringify(value));
      return;
    }

    if (value instanceof File) form.append(key, value);
    else if (typeof value === "object") form.append(key, JSON.stringify(value));
    else form.append(key, String(value));
  });

  return form;
}

export function mediaUrl(path) {
  if (!path) return "";
  if (typeof path !== "string") return path.image ? mediaUrl(path.image) : "";
  if (/^(https?:|blob:|data:)/.test(path)) return path;
  return path.startsWith("/media") ? `${API_URL}${path}` : path;
}

export const isRemote = (src) => typeof src === "string" && /^(https?:|blob:)/.test(src);

export function formatPrice(price) {
  const value = Number(price);
  if (Number.isNaN(value)) return price ?? "";
  return `৳${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function productPictures(product) {
  const list = product?.pictures ?? product?.pics;
  return toArray(Array.isArray(list) ? list : list ? [list] : [])
    .map((picture) =>
      typeof picture === "string"
        ? { id: null, image: mediaUrl(picture) }
        : { id: picture.id, image: mediaUrl(picture.image) },
    )
    .filter((picture) => picture.image);
}

export function toProductCard(product) {
  const notes = toArray(product.signature_notes);
  const families = toArray(product.all_fragrance_families);
  const familyNames = families.map((family) => family?.name).filter(Boolean);

  return {
    id: product.id,
    slug: product.id,
    name: product.name,
    notes: (notes.length ? notes : familyNames).slice(0, 3),
    price: formatPrice(product.price),
    priceValue: Number(product.price) || 0,
    gender: product.gender ?? null,
    familyIds: toArray(product.fragrance_families),
    bestSelling: Boolean(product.best_selling),
    newArrival: Boolean(product.new_arrival),
    image:
      productPictures(product)[0]?.image ||
      mediaUrl(product.image ?? product.picture) ||
      "/images/products/aurewood.png",
    imageHeight: "100%",
    badge: product.new_arrival ? "New Arrival" : null,
  };
}

export const capitalize = (text = "") => text.charAt(0).toUpperCase() + text.slice(1);

export const firstItem = (data) =>
  (Array.isArray(data) ? data[0] : (data?.results?.[0] ?? data)) ?? null;

export function toProductDetails(product) {
  const families = toArray(product.all_fragrance_families);
  const images = productPictures(product).map((picture) => picture.image);

  return {
    id: product.id,
    name: product.name,
    description: product.description ?? "",
    price: formatPrice(product.price),
    meta: [
      product.size ? `${product.size} ML` : null,
      product.gender ? capitalize(product.gender) : null,
    ]
      .filter(Boolean)
      .join(" - "),
    families,
    familyNames: families.map((family) => family?.name).filter(Boolean),
    images: images.length ? images : ["/images/products/aurewood.png"],
    benefits: product.benefits ?? "",
    howToUse: product.how_to_use ?? "",
    signatureNotes: toArray(product.signature_notes),
  };
}

export const PRODUCTS_PER_PAGE = 9;
const PRODUCTS_PATH = "/Perfumes/product/";

async function collectAllProducts() {
  let items = [];
  let page = 1;
  let data;

  do {
    data = await get(`${PRODUCTS_PATH}?page=${page}`);
    if (Array.isArray(data)) return data;
    items = items.concat(toArray(data));
    page += 1;
  } while (data?.next && page <= 100);

  return items;
}

export async function getProductsPage(pageParam = 1, perPage = 9) {
  const current = Math.max(1, Number.parseInt(pageParam, 10) || 1);

  let first = null;
  try {
    first = await get(`${PRODUCTS_PATH}?page=${current}&page_size=${perPage}`);
  } catch (error) {
    if (error?.status !== 404) throw error;
  }

  if (first && !Array.isArray(first) && Array.isArray(first.results)) {
    const count = first.count ?? first.results.length;
    const honored =
      first.results.length === perPage || (!first.next && current === Math.ceil(count / perPage));

    if (honored) {
      return {
        items: first.results,
        page: current,
        perPage,
        total: count,
        totalPages: Math.max(1, Math.ceil(count / perPage)),
      };
    }
  }

  const all = Array.isArray(first) ? first : await collectAllProducts();
  const totalPages = Math.max(1, Math.ceil(all.length / perPage));
  const page = Math.min(current, totalPages);

  return {
    items: all.slice((page - 1) * perPage, page * perPage),
    page,
    perPage,
    total: all.length,
    totalPages,
  };
}
