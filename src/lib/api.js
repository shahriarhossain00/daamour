const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

async function get(path) {
  const response = await fetch(API_URL + path, { cache: "no-store" });
  if (!response.ok) {
    throw Object.assign(new Error("Request failed (" + response.status + ")"), {
      status: response.status,
    });
  }
  return response.json();
}

async function readAll(path) {
  const items = [];
  for (let page = 1; page <= 50; page += 1) {
    const data = await get(path + "?page=" + page);
    items.push(...toArray(data));
    if (Array.isArray(data) || !data?.next) break;
  }
  return items;
}

const singleton = (base) => ({ get: () => get(base + "edit/") });

export const api = {
  hero: singleton("/Home/hero-page-data/"),
  footer: singleton("/Home/footer/"),
  recommendations: singleton("/Home/our-recommendations/"),
  brandStory: singleton("/Home/brand-story-section/"),
  bestSellers: singleton("/Home/our-best-sellers/"),
  discoverMore: singleton("/Home/discover-more-section/"),

  products: {
    get: (id) => get("/Perfumes/product/" + id + "/"),
    pictures: (id) => get("/Perfumes/All-Pics-Of-Product/" + id + "/"),
    similar: (id) => get("/Perfumes/Find-Similar-Products/" + id + "/"),
    layers: (id) => get("/Perfumes/product-fragrance-layers/" + id + "/"),
    discoverPic: (id) => get("/Perfumes/discover-layer_pic/" + id + "/"),
  },

  impressions: {
    list: () => readAll("/Perfumes/product-impression-section/"),
  },

  families: () => get("/Perfumes/fragrance-family/"),

  fragrances: {
    hero: () => get("/fragrances/fragrance-page-hero/edit/"),
    impression: () => get("/fragrances/first-impression/edit/"),
    notes: () => get("/fragrances/notes/edit/"),
    feeling: () => get("/fragrances/every-scent-begins-with-a-feeling/edit/"),
    characters: () => get("/fragrances/find-the-characters-that-speak-to-you/"),
  },

  story: {
    hero: () => get("/story/hero/"),
    feeling: () => get("/story/feeling/"),
    boundaries: () => get("/story/boundaries/"),
    expression: () => get("/story/expression/"),
    world: () => get("/story/world/"),
  },

  contact: {
    hero: () => get("/contact/hero/edit/"),
    info: () => get("/contact/information/edit/"),
    links: () => get("/contact/links/edit/"),
  },
};

export async function sendContactMessage(values) {
  const response = await fetch(API_URL + "/contact/lets-talk/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      full_name: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }),
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw Object.assign(new Error("Request failed (" + response.status + ")"), {
      status: response.status,
      data,
    });
  }

  return data;
}
export async function getFeelingProducts(mood) {
  const data = await get(
    "/fragrances/every-scent-begins-with-a-feeling/?product__mood=" + encodeURIComponent(mood),
  );
  const record = Array.isArray(data) ? data[0] : (data?.results?.[0] ?? data);
  return toArray(record?.products_details).filter(
    (product) => !product.mood || product.mood === mood,
  );
}

export const missingOrNull = (promise) =>
  promise.catch((error) => (error?.status === 404 ? "missing" : null));

export const orNull = (promise) => promise.catch(() => null);

export const toArray = (data) => (Array.isArray(data) ? data : (data?.results ?? []));

export function mediaUrl(path) {
  if (!path) return "";
  if (typeof path !== "string") return path.image ? mediaUrl(path.image) : "";
  if (/^(https?:|blob:|data:)/.test(path)) return path;
  return path.startsWith("/media") ? API_URL + path : path;
}

export const isRemote = (src) => typeof src === "string" && /^(https?:|blob:)/.test(src);

export function formatPrice(price) {
  const value = Number(price);
  if (Number.isNaN(value)) return price ?? "";
  return (
    "৳" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );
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

const namesOf = (list) =>
  toArray(list)
    .map((item) => (item && typeof item === "object" ? item.name : item))
    .filter((name) => typeof name === "string" && name.trim() !== "");

export function toProductCard(product) {
  const ingredients = namesOf(product.ingredients ?? product.all_ingredients);
  const signature = namesOf(product.signature_notes);
  const families = namesOf(product.all_fragrance_families ?? product.fragrance_families);
  const notes = ingredients.length ? ingredients : signature.length ? signature : families;

  return {
    id: product.id,
    name: product.name,
    notes: notes.slice(0, 3),
    price: formatPrice(product.price),
    image:
      productPictures(product)[0]?.image ||
      mediaUrl(product.image ?? product.picture) ||
      "/images/products/aurewood.png",
    badge: product.new_arrival ? "New Arrival" : null,
  };
}

export function titleLines(title, fallback) {
  const [first, ...rest] = String(title || fallback).split("\n");
  return [first.trim(), rest.join(" ").trim()];
}

export const capitalize = (text = "") => text.charAt(0).toUpperCase() + text.slice(1);

export const firstItem = (data) =>
  (Array.isArray(data) ? data[0] : (data?.results?.[0] ?? data)) ?? null;

export function toProductDetails(product) {
  const families = toArray(product.all_fragrance_families ?? product.fragrance_families);
  const images = productPictures(product).map((picture) => picture.image);

  return {
    id: product.id,
    name: product.name,
    description: product.description ?? "",
    price: formatPrice(product.price),
    meta: [
      product.size ? product.size + " ML" : null,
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

const PRODUCTS_PATH = "/Perfumes/get-products-for-home/";

const orderingParams = {
  "best-selling": "-best_selling,-created_at,id",
  "new-arrival": "-new_arrival,-created_at,id",
  "price-low-high": "price,id",
  "price-high-low": "-price,id",
};

export async function getProductsPage({ page = 1, gender, families = [], sortBy } = {}) {
  const params = new URLSearchParams({ page: String(page) });
  if (gender) params.set("gender", gender);
  families.forEach((id) => params.append("fragrance_families", id));
  if (orderingParams[sortBy]) params.set("ordering", orderingParams[sortBy]);

  const data = await get(PRODUCTS_PATH + "?" + params);
  return { items: toArray(data), hasNext: Boolean(data?.next) };
}

export async function getAllProducts() {
  const items = await readAll(PRODUCTS_PATH);
  return items.map(toProductCard);
}
