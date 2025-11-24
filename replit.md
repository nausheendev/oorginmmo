# Oorgin - Online Earning Platform

## Overview
Oorgin is a full-stack web application designed to help users discover tools, services, and mentors for earning money online. Its core feature is the **AI Make Money Online Planner**, which assists beginners in finding profitable niches and generating personalized 30/60/90-day earning roadmaps. The platform also includes curated directory listings with advanced filtering, specialized income calculators (e.g., YouTube, Affiliate Marketing), a premium membership tier, robust user authentication, and comprehensive admin tools for content management. The project aims to empower individuals to achieve financial independence through online ventures.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
The frontend is built with **React 18 and TypeScript**, using **Vite** for fast development and optimized builds. **Wouter** handles client-side routing, and **TanStack Query (React Query)** manages server state, caching, and data fetching. The UI is constructed using **Radix UI primitives** and **shadcn/ui** with a "new-york" style, styled with **Tailwind CSS**. Form state is managed by **React Hook Form** with **Zod** validation. The design draws inspiration from platforms like Product Hunt, Linear, and Stripe.

### Backend
The backend runs on **Express.js with TypeScript** on Node.js. It connects to a **PostgreSQL database (Neon serverless)** via **Drizzle ORM** for type-safe queries and schema management. A storage abstraction layer (`server/storage.ts`) centralizes all database operations. The API is **RESTful**, supporting CRUD operations for listings, users, blueprints, and newsletters, with authentication endpoints for registration and login. AI integration leverages **OpenAI (GPT-5)** for content generation and income blueprint creation.

### Database Schema
Key entities include:
- **Users**: With role-based access (user, admin, moderator, editor) and premium membership tracking.
- **Listings**: A single-table design using a type discriminator (tool, service, mentor), including approval workflows, pricing, and multi-language/country support.
- **Categories and Tags**: For content organization.
- **Reviews**: User feedback on listings.
- **Blueprints**: Stores AI-generated income plans.
- **Newsletters**: Manages subscriber preferences.
- **Settings**: Application configuration.

### Authentication & Authorization
The platform uses **email/password authentication** with JWT or session-based approaches (via `connect-pg-simple`). It includes an email verification workflow and **Role-Based Access Control (RBAC)** for four distinct roles.

### AI Integration
The platform integrates with **OpenAI (GPT-5)** to generate content such as pros/cons and FAQs for listings, and to power the **AI Make Money Online Planner** for personalized income roadmaps.

### File Storage
The architecture supports **AWS S3** for media storage, utilizing pre-signed URLs for direct browser-to-S3 uploads.

### Email System
**AWS SES SMTP** is used for transactional emails, including double opt-in for newsletters, email verification, and blueprint delivery.

### Search & SEO
Basic search is implemented using SQL LIKE queries, with **Meilisearch** planned for advanced faceted search. The platform implements comprehensive **JSON-LD Schema.org markup** (WebSite, Organization, SoftwareApplication, FAQPage, BreadcrumbList, CollectionPage, WebPage) across all relevant pages for SEO, AEO, and AIO optimization. Internal linking strategies, including "Related Calculators" and breadcrumbs, are also in place.

## External Dependencies

### Third-Party Services
- **Database**: Neon PostgreSQL (serverless) with `@neondatabase/serverless`
- **AI/ML**: OpenAI API (GPT-5 model)
- **Payment Processing**: PayPal SDK (`@paypal/paypal-server-sdk`) for subscriptions
- **File Storage**: AWS S3 (referenced)
- **Email**: AWS SES SMTP
- **Search**: Meilisearch (planned)

### UI Libraries & Components
- **Component Libraries**: Radix UI, shadcn/ui, cmdk, Vaul, Recharts, input-otp, Embla Carousel, React Day Picker
- **Styling**: Tailwind CSS, class-variance-authority, clsx, tailwind-merge
- **Form Management**: React Hook Form, @hookform/resolvers, Zod, drizzle-zod
- **Date/Time**: date-fns

### Development Tools
- **Build & Dev**: Vite, @vitejs/plugin-react, esbuild
- **Database Tools**: Drizzle Kit, Drizzle ORM
- **Session Management**: connect-pg-simple