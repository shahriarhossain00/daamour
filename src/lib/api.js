const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

async function get(path) {
  const response = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!response.ok) {
    throw Object.assign(new Error(`Request failed (${response.status})`), {
      status: response.status,
    });
  }
  return response.json();
}

const singleton = (base) => ({ get: () => get(`${base}edit/`) });

export const api = {
  hero: singleton("/Home/hero-page-data/"),
  footer: singleton("/Home/footer/"),
  recommendations: singleton("/Home/our-recommendations/"),
  brandStory: singleton("/Home/brand-story-section/"),
  bestSellers: singleton("/Home/our-best-sellers/"),

  products: {
    get: (id) => get(`/Perfumes/product/${id}/`),
    similar: (id) => get(`/Perfumes/find-similar-products/${id}/`),
    layers: (id) => get(`/Perfumes/product-fragrance-layers/${id}/`),
    discoverPic: (id) => get(`/Perfumes/discover-layer-pic/${id}/`),
  },

  impressions: {
    list: () => get("/Perfumes/product-impression-section/"),
  },

  families: () => get("/Perfumes/fragrance-family/"),

  contact: {
    hero: () => get("/contact/hero/"),
    info: () => get("/contact/information/"),
    links: () => get("/contact/links/"),
  },
};

export const orNull = (promise) => promise.catch(() => null);

export const toArray = (data) => (Array.isArray(data) ? data : (data?.results ?? []));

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
    name: product.name,
    notes: (notes.length ? notes : familyNames).slice(0, 3),
    price: formatPrice(product.price),
    priceValue: Number(product.price) || 0,
    gender: product.gender ?? null,
    familyIds: toArray(product.fragrance_families).map((family) => family?.id ?? family),
    bestSelling: Boolean(product.best_selling),
    newArrival: Boolean(product.new_arrival),
    image:
      productPictures(product)[0]?.image ||
      mediaUrl(product.image ?? product.picture) ||
      "/images/products/aurewood.png",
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

export async function getAllProducts() {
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

  const all = Array.isArray(first) ? first : await getAllProducts();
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
