export const recommendedProducts = [
  {
    id: "aurewood",
    name: "Aurewood",
    notes: ["Neroli", "Bergamot", "Cedarwood"],
    price: "৳2,650.00",
    image: "/images/homepage/products/aurewood.png",
    imageHeight: "97.864%",
    badge: "New Arrival",
  },
  {
    id: "eloria",
    name: "Éloria",
    notes: ["Neroli", "Bergamot", "Cedarwood"],
    price: "৳2,650.00",
    image: "/images/homepage/products/eloria.png",
    imageHeight: "95.34%",
    badge: null,
  },
  {
    id: "rose-veil",
    name: "Rosé Veil",
    notes: ["Neroli", "Bergamot", "Cedarwood"],
    price: "৳2,650.00",
    image: "/images/homepage/products/roseveil.png",
    imageHeight: "100%",
    badge: "New Arrival",
  },
];

const [aurewood, eloria, roseVeil] = recommendedProducts;

const listingOrder = [
  [aurewood, "New Arrival"],
  [eloria, null],
  [roseVeil, "New Arrival"],
  [eloria, null],
  [roseVeil, "New Arrival"],
  [aurewood, "New Arrival"],
  [aurewood, null],
  [eloria, "New Arrival"],
  [roseVeil, null],
];

export const productListing = listingOrder.map(([product, badge], index) => ({
  ...product,
  id: `${product.id}-${index + 1}`,
  badge,
}));
