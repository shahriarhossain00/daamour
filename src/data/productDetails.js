export const productGallery = [
  "/images/products/perfume-03.png",
  "/images/products/perfume-01.png",
  "/images/products/perfume-02.png",
  "/images/products/perfume-01.png",
  "/images/products/perfume-02.png",
];
export const noteLayers = [
  {
    id: "top",
    label: "Top Notes",
    title: "The Opening",
    icon: "/images/product-details/top-note.png",
    iconSize: { width: 25, height: 24 },
    description:
      "A luminous burst of bergamot opens the fragrance with fresh citrus energy, while saffron and pink pepper introduce a subtle warmth and vibrant spicy character.",
    ingredients: ["Bergamot", "Saffron", "Pink Pepper"],
  },
  {
    id: "heart",
    label: "Heart Notes",
    title: "The Character",
    icon: "/images/product-details/heart-note.png",
    iconSize: { width: 31, height: 24 },
    description:
      "As the fragrance unfolds, delicate jasmine and rose blend with glowing amber, creating a warm floral heart that feels elegant, expressive, and softly sensual.",
    ingredients: ["Amber", "Jasmine", "Rose"],
  },
  {
    id: "base",
    label: "Base Notes",
    title: "The Signature",
    icon: "/images/product-details/base-note.png",
    iconSize: { width: 28, height: 24 },
    description:
      "In the final layer, smooth sandalwood and cedarwood settle into soft musk, leaving behind a deep, comforting trail with a refined and lasting presence.",
    ingredients: ["Musk", "Cedarwood", "Sandalwood"],
  },
];

export const characterCards = [
  {
    id: "woody",
    name: "Woody",
    mood: "Deep & Grounded",
    description: "Smooth woods bring depth and quiet sophistication.",
    image: "/images/product-details/woody.png",
    imageClass: "lg:top-[33px] lg:left-[16.667%] lg:w-[72.135%]",
    featured: false,
  },
  {
    id: "amber",
    name: "Amber",
    mood: "Warm & Sensual",
    description: "A glowing warmth gives the fragrance its enveloping character.",
    image: "/images/product-details/amber.png",
    imageClass: "lg:top-[33px] lg:left-[13.542%] lg:w-[78.385%]",
    featured: true,
    order: "md:order-3 lg:order-2",
  },
  {
    id: "oriental",
    name: "Oriental",
    mood: "Rich & Mysterious",
    description: "Spices and florals create an expressive, intriguing presence.",
    image: "/images/product-details/oriental.png",
    imageClass: "lg:top-0 lg:left-[12.76%] lg:w-[74.479%]",
    featured: false,
    order: "md:order-2 lg:order-3",
  },
];

export const fragranceStory = {
  description:
    "Noir Élixir is inspired by the quiet confidence of evening. Bright spices open the fragrance with energy, giving way to a warm floral heart before settling into rich woods and sensual amber.",
  moods: ["Confident", "Warm"],
  stats: [
    { value: "9+", label: "Signature Notes" },
    { value: "3+", label: "Fragrance Layers" },
  ],
};
