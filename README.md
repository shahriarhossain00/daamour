# d'Aamour

## Project Structure (`src/`)

### `app/`

- `layout.js` — Root layout: loads the fonts (Manrope, Cormorant Garamond, Inter), global CSS, ReduxProvider and ScrollReveal.
- `page.js` — Homepage: puts the homepage sections and the footer together.
- `globals.css` — Tailwind import, brand color token (`brand-800`) and base styles.
- `animations.css` — All animations: scroll reveal, page-load hero animations, hero zoom, floating notes, slider fade, hover lift, drawer items, loading spin.
- `products/page.js` — Products page: navbar, header, product grid, footer and filter panel.
- `fragrances/page.js` — Fragrances page: hero, scent journey, character carousel, mood, notes, made for you and footer.
- `products/[slug]/page.js` — Product details page: hero, notes, character, fragrance story, more products and footer.

### `components/animations/`

- `ScrollReveal.jsx` — Shows `data-reveal` elements with an animation when they come onto the screen.

### `components/fragrances/`

- `FragrancesHero.jsx` — Fragrances hero: photo background, title, Explore Collection button, floating scent chips.
- `ScentJourneySection.jsx` — "From first impression to lasting memory": photo and the 3 stages of a fragrance.
- `CharacterCarousel.jsx` — "Find the character that speaks to you": sliding character cards with arrows that turn off at the ends.
- `MoodSection.jsx` — "Every scent begins with a feeling": two photos and a Light / Soft / Deep mood switch.
- `FragranceNotesSection.jsx` — "Meet the notes behind the fragrance": bottle photo with 3 notes on each side and lines to the bottle.
- `MadeForYouSection.jsx` — "Not made for him. Not made for her.": dark band with slanted lines and the Explore Collection button.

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

### `components/product-details/`

- `ProductDetailsHero.jsx` — Product details hero: name, description, price, notes, info cards and image slider.
- `ProductSlider.jsx` — Desktop image slider with thumbnails and previous/next arrows.
- `ProductGallery.jsx` — Tablet and mobile gallery: big image with arrows and 4 clickable thumbnails.
- `NotesSection.jsx` — "Discover Every Layers": top, heart and base notes with a timeline and a photo.
- `CharacterSection.jsx` — "Three sides of Noir Elixir": three ingredient cards (Woody, Amber, Oriental).
- `FragranceStorySection.jsx` — "Created to leave an impression": dark photo section with moods and stats.
- `ExpressionSection.jsx` — "Discover another expression": three product cards linking to other products.

### `components/products/`

- `ProductsHeader.jsx` — Products page header: breadcrumb, title and Filter & Sort button.
- `FilterSortButton.jsx` — Button that opens the filter panel.
- `ProductGrid.jsx` — Grid of product cards and the loading icon.
- `FilterPanel.jsx` — Filter & Sort side panel: sort, gender and fragrance family options.

### `components/ui/`

- `ProductCard.jsx` — One product card (image, badge, name, notes, price); used on the homepage and the products page.
- `Drawer.jsx` — Reusable side panel that slides in from the right (used by FilterPanel and MobileMenu).
- `CloseIcon.jsx` — ✕ icon used in the drawers.
- `BackToTopButton.jsx` — Footer arrow button that scrolls the page smoothly to the top.
- `ExploreCollectionButton.jsx` — White "Explore Collection" pill button (homepage and fragrances heroes).
- `AllProductsLink.jsx` — Dark "All Products →" button (homepage and product details page).

### `data/`

- `products.js` — Temporary product data for the design (will be replaced by the API).
- `productDetails.js` — Temporary product details content: notes, character cards, fragrance story (will be replaced by the API).

### `redux/`

- `store.js` — Creates the Redux store.
- `ReduxProvider.jsx` — Gives the Redux store to the whole app.
- `slices/productFilterSlice.js` — Filter panel state: open/close, sort, gender and fragrance family.
