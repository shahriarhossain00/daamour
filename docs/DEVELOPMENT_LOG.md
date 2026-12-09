# d'Aamour — Development Log

## Project Overview

- Project: d'Aamour
- Type: Perfume Brand Website
- Current Scope: Homepage Development
- Design Source: Figma
- Backend: Django
- Repository: https://github.com/shahriarhossain00/daamour

## Tech Stack

- Next.js 16.5.0
- JavaScript
- Tailwind CSS
- Redux Toolkit (Planned)
- ESLint
- Git and GitHub

## Development Progress

### Step 01 — Project Initialization

Date: 2026-12-06
Status: Completed

- Initialized the Next.js project using Create Next App.
- Configured JavaScript, Tailwind CSS, and ESLint.
- Enabled the src directory and App Router.
- Configured the default @/ import alias.
- Included AGENTS.md for coding agent guidance.
- Disabled React Compiler and Cache Components.
- Disabled Next.js telemetry and agent feedback.
- Started the development server successfully.

Initial Commit: 6ac9700

### Step 02 — Project Structure Planning

Date: 2026-12-06
Status: Completed

- Reviewed the default Next.js folder structure.
- Planned reusable and section-based components.
- Planned separate directories for assets, static data,
  Redux state management, and API services.
- Established descriptive file naming conventions.

### Step 03 — Figma Design Analysis

Date: 2026-12-06
Status: Initial Review Completed

Identified homepage components:

- Navbar
- Hero Section
- Recommended Products
- About Section
- Best Seller Section
- Featured Fragrance
- Footer

Exact dimensions, typography, assets, and responsive
layouts will be verified during implementation.

### Step 04 — GitHub Repository Setup

Date: 2026-12-06
Status: Completed

- Renamed the local branch from master to main.
- Connected the GitHub remote repository.
- Verified the remote repository connection.
- Created the development log.
- Committed the project documentation.
- Successfully pushed the project to GitHub.
- Configured upstream tracking for the main branch.

Commit: bb54bf3

## API Integration Plan

- Use local images and static data initially.
- Keep presentation and data-fetching logic separate.
- Integrate Django APIs when endpoints are available.
- Use Redux Toolkit where shared client state is required.

## Development Guidelines

- Use descriptive file and component names.
- Build reusable components.
- Maintain a clean folder structure.
- Use Tailwind CSS for styling.
- Test each feature before committing.
- Update this log after every completed development step.
- Never commit credentials or sensitive information.

### Step 05 — Development Environment Setup

Date: 2026-12-06
Status: Completed

- Installed essential Antigravity extensions.
- Installed Prettier as a development dependency.
- Created .prettierrc.json for formatting rules.
- Created .prettierignore to exclude generated files.
- Configured workspace-level editor settings.
- Enabled Format on Save.
- Formatted the root layout file.
- Successfully verified source code formatting.

Commit Message: chore: configure development environment

### Step 06 — Default Code Cleanup

Date: 2026-12-06
Status: Completed

- Removed the default Next.js homepage content.
- Simplified the root layout.
- Configured initial brand metadata.
- Removed default fonts and styling.
- Removed unused default SVG assets and favicon.
- Retained Tailwind CSS configuration.
- Verified homepage rendering.
- Verified ESLint and Prettier checks.

Commit Message: chore: clean default Next.js boilerplate

### Step 07 — Project Folder Structure

Date: 2026-12-06
Status: Completed

- Created dedicated directories for images, icons, and logos.
- Organized components into layout, home, and reusable UI.
- Separated static data, Redux state, and API services.
- Established a clean and modular folder structure.
- Prepared the project for homepage development and future API integration.
- Avoided unnecessary files and excessive folder complexity.

### Step 08 — Redux Toolkit Setup

Date: 2026-12-06
Status: Initial configuration completed

- Installed Redux Toolkit and React Redux.
- Configured the Redux store.
- Created a client-side Redux Provider.
- Integrated Redux Provider into the root layout.
- Resolved React hooks lint errors using useState.
- Verified ESLint and Prettier checks.

Pending:

- Add feature-specific reducers when required.

## Hero Section - Desktop UI

Status: Completed

### Completed Tasks

- Implemented the desktop navbar.
- Added hero background and brand wordmark.
- Configured Manrope font using Next.js Font.
- Implemented hero description and CTA buttons.
- Added gradient and blur effects to the primary button.
- Implemented product preview and product details UI.
- Matched layout and styling with the Figma design.
- Passed ESLint validation.
- Formatted source code using Prettier.

### Pending Tasks

- Mobile and tablet responsiveness.
- Button functionality and navigation.
- Backend API integration.
- Final visual refinement.

### Notes

The desktop Hero Section is visually aligned with the
Figma design, with minor visual differences remaining.
Static assets are used until backend API integration.

## Homepage Refinement and Project Restructuring

Status: Completed

### Changes

- Refined the desktop About section layout.
- Added the Learn More button.
- Organized desktop, tablet, and mobile homepage components into dedicated homepage folders.
- Organized homepage images by section.
- Updated component imports and image paths.
- Removed the experimental scroll animation implementation.
- Preserved the existing responsive homepage layouts.

### Next Phase

- Products page development.
- Product listing and filtering.
- Desktop, tablet, and mobile layouts.
- Homepage to Products page navigation.

## Homepage Component Consolidation

Date: 2026-12-09
Status: Completed

### Changes

- Merged the separate desktop, tablet, and mobile homepage components into one responsive component per section.
- Organized components by page: `components/homepage` for homepage sections and `components/layout` for the shared Navbar and Footer.
- Added `variant` and `activeHref` props to the shared Navbar so the homepage and Products page use the same component.
- Moved the hero wordmark and cap mask into `images/homepage/hero`.
- Removed duplicate mobile and tablet image copies; tablet and mobile share `fragrance-bg-full.png`.
- Verified that page heights at 393px, 768px, and 1440px match the previous layouts.
- Passed ESLint and Prettier checks.

### Folder Structure

- `src/components/homepage` — HeroSection, RecommendedProducts, ProductCard, AboutSection, BestSeller, FragranceSection
- `src/components/layout` — Navbar, Footer
- `src/components/products` — Products page sections (next phase)
