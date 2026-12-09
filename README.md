# d'Aamour

## Project Structure (`src/`)

### `app/`

- `layout.js` — Root layout: loads the fonts (Manrope, Cormorant Garamond), global CSS, ReduxProvider and ScrollReveal.
- `page.js` — Homepage: puts the homepage sections and the footer together.
- `globals.css` — Tailwind import, brand color token (`brand-800`) and base styles.
- `animations.css` — All animations: scroll reveal, hero zoom, floating notes, hover lift, drawer items, loading spin.
- `products/page.js` — Products page: navbar, header, product grid, footer and filter panel.

### `components/animations/`

- `ScrollReveal.jsx` — Shows `data-reveal` elements with an animation when they come onto the screen.

### `components/homepage/`

- `HeroSection.jsx` — Hero section with the background, wordmark, bottle cap overlay and product preview.
- `RecommendedProducts.jsx` — "Recommended" product cards with the "All Products" link.
- `AboutSection.jsx` — About section with two images and the feature list.
- `BestSeller.jsx` — Best seller section with the bottle circle and fragrance notes.
- `FragranceSection.jsx` — Fragrance family section with floating notes (Woody, Oriental, Amber) and the Discover button.

### `components/layout/`

- `Navbar.jsx` — Top navigation: desktop links and search; dark and light variants.
- `MobileMenu.jsx` — Hamburger button and side menu for mobile and tablet.
- `Footer.jsx` — Site footer: links, address, contact, social icons and back-to-top button.

### `components/products/`

- `ProductsHeader.jsx` — Products page header: breadcrumb, title and Filter & Sort button.
- `FilterSortButton.jsx` — Button that opens the filter panel.
- `ProductGrid.jsx` — Grid of product cards and the loading icon.
- `FilterPanel.jsx` — Filter & Sort side panel: sort, gender and fragrance family options.

### `components/ui/`

- `ProductCard.jsx` — One product card (image, badge, name, notes, price); used on the homepage and the products page.
- `Drawer.jsx` — Reusable side panel that slides in from the right (used by FilterPanel and MobileMenu).
- `CloseIcon.jsx` — ✕ icon used in the drawers.

### `data/`

- `products.js` — Temporary product data for the design (will be replaced by the API).

### `redux/`

- `store.js` — Creates the Redux store.
- `ReduxProvider.jsx` — Gives the Redux store to the whole app.
- `slices/productFilterSlice.js` — Filter panel state: open/close, sort, gender and fragrance family.
