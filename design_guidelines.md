# Oorgin Design Guidelines

## Design Approach
**Reference-Based Strategy**: Drawing inspiration from Product Hunt's discovery interface, Linear's clean productivity aesthetic, and Stripe's professional trust signals. This creates a modern SaaS platform that balances information density with visual appeal.

## Typography System
**Font Stack**: 
- Primary: Inter or DM Sans (Google Fonts) for UI and body text
- Accent: Space Grotesk or Clash Display for headings and feature callouts

**Hierarchy**:
- H1: 3xl-4xl (48-56px), bold, tight leading for hero statements
- H2: 2xl-3xl (36-44px), semibold for section headers
- H3: xl-2xl (24-30px), semibold for card titles and subsections
- Body: base-lg (16-18px), regular for descriptions
- Small: sm (14px) for metadata, labels, and secondary info
- Micro: xs (12px) for tags, timestamps, disclaimers

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: 2-4 (component internal gaps)
- Standard spacing: 6-8 (between related elements)
- Section spacing: 12-20 (between major sections)
- Hero/Feature spacing: 24 (dramatic separation)

**Container Strategy**:
- Full-width: Hero sections, directory grids, feature showcases
- Constrained: max-w-7xl for content sections, max-w-4xl for forms
- Reading width: max-w-prose for long-form text (calculators, blog content)

## Component Library

**Navigation**:
- Sticky header with logo, main nav links (Tools, Services, Mentors, Blueprints, Calculators), search bar, Premium badge CTA, user menu
- Transparent on hero, solid white with subtle shadow on scroll
- Mobile: Hamburger menu with slide-out drawer

**Directory Listings**:
- Card-based grid: 3 columns desktop (lg:grid-cols-3), 2 columns tablet (md:grid-cols-2), 1 column mobile
- Card structure: Logo (64x64), title, short description (2 lines), category tags (max 3), pricing badge, premium discount label, rating stars, "View Details" link
- Hover: Subtle lift shadow, no aggressive animations

**Detail Pages**:
- Split layout: Left 2/3 content (screenshots gallery, long description, features list, pros/cons, FAQs), Right 1/3 sidebar (pricing card, affiliate CTA, specs table, reviews summary)
- Screenshot gallery: Large primary image with thumbnail strip below
- Pros/Cons: Two-column layout with checkmark/x icons

**Income Blueprint Generator**:
- Multi-step form with progress indicator (4-5 steps)
- Each step: Centered form card (max-w-2xl), large clear labels, radio/checkbox groups, range sliders for budget/time
- Results preview: Full-width timeline visualization, recommended listings in 3-column grid
- CTA: Email delivery form with premium priority toggle

**Calculators**:
- Two-column layout: Left = input form with sliders/inputs, Right = live results panel with charts
- Results display: Large number callouts, breakdown tables, visualization (bar/line charts)
- Below fold: How it works section, formula explanation, 3-column examples, FAQ accordion

**Premium Membership**:
- Pricing card: Centered hero with annual price ($30), benefit bullets (10-12 items), comparison table, testimonial strip, CTA button
- Premium indicators: Gold/bronze badge icon throughout site on discounted listings

**Admin Panel**:
- Sidebar navigation (roles, listings, queue, settings, analytics)
- Data tables: Sortable columns, inline actions, bulk select, search/filter bar
- Moderation queue: Card view with approve/reject actions, preview modal

**Forms**:
- Vertical layout, full-width inputs, clear labels above fields
- File upload: Drag-drop zone with preview thumbnails
- Validation: Inline error messages, success states with checkmarks

**Search & Filters**:
- Persistent filter sidebar (categories, price range, country, language checkboxes)
- Search bar: Large, prominent with autocomplete suggestions
- Results: List or grid view toggle, sort dropdown

## Images

**Hero Section** (Homepage):
Large hero image showing diverse people working online (laptop users, creators, freelancers in modern settings). Image spans full viewport width with subtle overlay gradient. Place centered content (headline + subheadline + CTA buttons) with blurred background buttons.

**Directory Listings**:
Each listing includes logo (square, 64x64) and 3-5 screenshots (16:9 ratio). Screenshot galleries use carousel/lightbox pattern.

**Income Blueprint Landing**:
Hero image of organized planning/roadmap visual (calendar, checklist, growth chart). Supporting section images: team collaboration, success metrics, tools dashboard.

**Calculator Pages**:
Header image representing calculator type (YouTube = creator setup, Affiliate = product grid, Dropshipping = packages, Blogging = writer workspace).

**About/Trust Sections**:
Team photos, customer testimonials with headshots, partner/certification logos.

## Page Structures

**Homepage**:
1. Hero with image background (value prop + dual CTAs: "Generate Blueprint" + "Browse Tools")
2. Three-column feature grid (Tools/Services/Mentors previews with "View All" links)
3. Income Blueprint showcase (preview + testimonial)
4. Calculator highlights (4-column grid with icons)
5. Premium membership teaser
6. Newsletter signup (two-column: form + benefits list)
7. Footer (4-column: product links, resources, company, social + trust badges)

**Directory Pages** (Tools/Services/Mentors):
1. Header with search bar and filter toggle
2. Two-column layout: Sidebar filters (sticky) + Grid results (3 columns)
3. Pagination at bottom

**Detail Pages**:
1. Breadcrumb navigation
2. Hero section: Logo, title, category tags, rating, pricing, primary CTA
3. Screenshot gallery
4. Tabbed content: Overview, Features, Pricing, Reviews, FAQs
5. Sidebar: Quick specs, affiliate CTA, related listings

**Calculator Pages**:
1. Small hero (image + title + subtitle)
2. Calculator interface (2-column on desktop)
3. How it works (single column, max-w-4xl)
4. Example scenarios (3-column cards)
5. FAQ accordion
6. Email capture CTA

**Forms** (Submission, Blueprint):
Centered single-column layout (max-w-2xl), generous whitespace, progress indicators where applicable.