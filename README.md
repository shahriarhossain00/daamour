# d'Aamour

Perfume website built from the Figma design.

**Stack:** Next.js (App Router), JavaScript, Redux Toolkit, Tailwind CSS v4

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages done

Every page has desktop, tablet and mobile layouts.

| Page            | URL                                            | Page file                         | Components                        | Images                           |
| --------------- | ---------------------------------------------- | --------------------------------- | --------------------------------- | -------------------------------- |
| Home            | `/`                                            | `src/app/page.js`                 | `src/components/homepage/`        | `public/images/homepage/`        |
| Products        | `/products`                                    | `src/app/products/page.js`        | `src/components/products/`        | `public/images/products/`        |
| Product Details | `/products/[slug]` (e.g. `/products/aurewood`) | `src/app/products/[slug]/page.js` | `src/components/product-details/` | `public/images/product-details/` |
| Fragrances      | `/fragrances`                                  | `src/app/fragrances/page.js`      | `src/components/fragrances/`      | `public/images/fragrances/`      |

**Shared by all pages**

- `src/components/layout/`: Navbar, MobileMenu, Footer
- `src/components/ui/`: small reusable parts (ProductCard, buttons, Drawer)
- `src/app/globals.css` and `src/app/animations.css`: loaded once in `src/app/layout.js`
- `public/icons/` and `public/logos/`

**Not done yet:** Story (`/story`), Contact (`/contact`), API integration.

## How each page is built

### Home (`/`)

`src/app/page.js` uses `src/components/homepage/`:

- `HeroSection.jsx`: hero with background, wordmark, bottle cap and product preview
- `RecommendedProducts.jsx`: recommended product cards and "All Products" button
- `AboutSection.jsx`: about images and feature list
- `BestSeller.jsx`: best seller bottle and notes
- `FragranceSection.jsx`: fragrance family with floating notes

### Products (`/products`)

`src/app/products/page.js` uses `src/components/products/`:

- `ProductsHeader.jsx`: breadcrumb, title and Filter & Sort button
- `FilterSortButton.jsx`: opens the filter panel
- `ProductGrid.jsx`: grid of product cards
- `FilterPanel.jsx`: Filter & Sort side panel (state in Redux)

### Product Details (`/products/[slug]`)

`src/app/products/[slug]/page.js` uses `src/components/product-details/`:

- `ProductDetailsHero.jsx`: name, price, notes, info cards (desktop and mobile layouts)
- `ProductSlider.jsx`: desktop image slider
- `ProductGallery.jsx`: tablet and mobile image gallery
- `NotesSection.jsx`: "Discover Every Layers"
- `CharacterSection.jsx`: "Three sides of Noir Elixir"
- `FragranceStorySection.jsx`: "Created to leave an impression"
- `ExpressionSection.jsx`: "Discover another expression" (more products)

Content comes from `src/data/productDetails.js`.

### Fragrances (`/fragrances`)

`src/app/fragrances/page.js` uses `src/components/fragrances/`:

- `FragrancesHero.jsx`: hero with photo and floating scent chips
- `ScentJourneySection.jsx`: "From first impression to lasting memory"
- `CharacterCarousel.jsx`: "Find the character that speaks to you" (slider on desktop)
- `MoodSection.jsx`: "Every scent begins with a feeling" (Light / Soft / Deep)
- `FragranceNotesSection.jsx`: "Meet the notes behind the fragrance"
- `MadeForYouSection.jsx`: "Not made for him. Not made for her."

## Project structure (`src/`)

### `app/`

- `layout.js`: fonts, global CSS, ReduxProvider, ScrollReveal
- `globals.css`: Tailwind import and brand color
- `animations.css`: all animations (scroll reveal, page load, float, slider fade)
- `page.js`, `products/page.js`, `products/[slug]/page.js`, `fragrances/page.js`: the pages

### `components/`

- `animations/ScrollReveal.jsx`: shows `data-reveal` elements when they scroll into view
- `layout/`: `Navbar.jsx`, `MobileMenu.jsx`, `Footer.jsx`
- `ui/`: `ProductCard.jsx`, `Drawer.jsx`, `CloseIcon.jsx`, `BackToTopButton.jsx`, `AllProductsLink.jsx`, `ExploreCollectionButton.jsx`
- `homepage/`, `products/`, `product-details/`, `fragrances/`: one folder per page

### `data/`

- `products.js`: product list (temporary, will come from the API)
- `productDetails.js`: product details content (temporary, will come from the API)

### `redux/`

- `store.js`: Redux store
- `ReduxProvider.jsx`: gives the store to the app
- `slices/productFilterSlice.js`: Filter & Sort panel state

## Public files (`public/`)

- `images/homepage/`, `images/products/`, `images/product-details/`, `images/fragrances/`: one folder per page
- `icons/`: all icons
- `logos/`: brand logos
