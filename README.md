# d'Aamour

Perfume website built from the Figma design.

**Stack:** Next.js (App Router), JavaScript, Redux Toolkit, Tailwind CSS v4

```bash
npm install
npm run dev
```

Create `.env.local` in the project root with the backend address:

```bash
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Open [http://localhost:3000](http://localhost:3000) for the website and [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the dashboard.

## Pages done

Every page has desktop, tablet and mobile layouts.

| Page            | URL                                            | Page file                         | Components                        | Images                           |
| --------------- | ---------------------------------------------- | --------------------------------- | --------------------------------- | -------------------------------- |
| Home            | `/`                                            | `src/app/page.js`                 | `src/components/homepage/`        | `public/images/homepage/`        |
| Products        | `/products`                                    | `src/app/products/page.js`        | `src/components/products/`        | `public/images/products/`        |
| Product Details | `/products/[slug]` (e.g. `/products/aurewood`) | `src/app/products/[slug]/page.js` | `src/components/product-details/` | `public/images/product-details/` |
| Story           | `/story`                                       | `src/app/story/page.js`           | `src/components/story/`           | `public/images/story/`           |
| Contact         | `/contact`                                     | `src/app/contact/page.js`         | `src/components/contact/`         | `public/images/contact/`         |
| Fragrances      | `/fragrances`                                  | `src/app/fragrances/page.js`      | `src/components/fragrances/`      | `public/images/fragrances/`      |

**Shared by all pages**

- `src/components/layout/`: Navbar, MobileMenu, Footer
- `src/components/ui/`: small reusable parts (ProductCard, buttons, Drawer, Search popup)
- `src/app/globals.css` and `src/app/animations.css`: loaded once in `src/app/layout.js`
- `public/icons/` and `public/logos/`

**Not done yet:** API integration (contact form submit, search).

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

### Story (`/story`)

`src/app/story/page.js` uses `src/components/story/`:

- `HeroSection.jsx`: "Born from emotion. Created for expression."
- `FeelingSection.jsx`: "It started with a feeling" with quote and stat pills
- `FWD.jsx`: "Fragrance without boundaries" (Personal, Expressive, Unrestricted)
- `IdeaToExpressionSection.jsx`: "From an idea to an expression" (4 steps and images)
- `MoodMemorySection.jsx`: "A world shaped by mood and memory" (Light, Emotion, Presence)

### Contact (`/contact`)

`src/app/contact/page.js` uses `src/components/contact/`:

- `ContactHero.jsx`: "Get In Touch" dark card with socials
- `ContactFormSection.jsx` + `ContactForm.jsx`: "Let's Talk!" form and photo
- `ContactInfoBar.jsx`: address, email and socials
- `ContactLocation.jsx`: map with place card, View On Map and Directions
- `SocialLinks.jsx`: social icon buttons

### Search

- `src/components/ui/SearchButton.jsx`: Search button in the navbar and mobile menu
- `src/components/ui/SearchModal.jsx`: search box that opens under the Search button (design only, search will be connected to the API later)

## Project structure (`src/`)

### `app/`

- `layout.js`: fonts, global CSS, ReduxProvider, ScrollReveal
- `globals.css`: Tailwind import and brand color
- `animations.css`: all animations (scroll reveal, page load, float, slider fade)
- `page.js`, `products/page.js`, `products/[slug]/page.js`, `fragrances/page.js`, `story/page.js`, `contact/page.js`: the pages

### `components/`

- `animations/ScrollReveal.jsx`: shows `data-reveal` elements when they scroll into view
- `layout/`: `Navbar.jsx`, `MobileMenu.jsx`, `Footer.jsx`
- `ui/`: `ProductCard.jsx`, `Drawer.jsx`, `CloseIcon.jsx`, `BackToTopButton.jsx`, `AllProductsLink.jsx`, `ExploreCollectionButton.jsx`, `SearchButton.jsx`, `SearchModal.jsx`
- `homepage/`, `products/`, `product-details/`, `fragrances/`, `story/`, `contact/`: one folder per page

### `data/`

- `products.js`: product list (temporary, will come from the API)
- `productDetails.js`: product details content (temporary, will come from the API)

### `redux/`

- `store.js`: Redux store
- `ReduxProvider.jsx`: gives the store to the app
- `slices/productFilterSlice.js`: Filter & Sort panel state

## Public files (`public/`)

- `images/homepage/`, `images/products/`, `images/product-details/`, `images/fragrances/`, `images/story/`, `images/contact/`: one folder per page
- `icons/`: all icons
- `logos/`: brand logos

## API (Auth + Hero)

All API calls live in `src/lib/api.js`. `API_URL` comes from `NEXT_PUBLIC_API_URL`.

- `api.auth.login(username, password)` and `api.auth.refresh(refresh)`: staff token for the dashboard
- `api.hero`, `api.footer`, `api.recommendations`, `api.brandStory`, `api.bestSellers`: each has `list`, `get`, `create`, `update`, `replace`
- `api.products.list()` and `api.products.get(id)`: only used to pick products for recommendations and best seller

Home page and footer read this data on the server. If a section is empty or the backend is off, the design content is shown.

## Dashboard (`/dashboard`)

Log in at `/dashboard/login` with a staff account from the backend.

- `src/app/dashboard/layout.js`: login check + sidebar (`DashboardShell`)
- `src/app/dashboard/login/page.js`: login form
- `src/app/dashboard/[section]/page.js`: opens `SectionEditor` for a section
- `src/data/dashboardSections.js`: Home Page sections and their API fields
- `src/components/dashboard/`: `SectionEditor`, `FormField`, `DashboardUI`, `DashboardSidebar`, `DashboardShell`
