# Oorgin - Online Earning Platform

## Overview

Oorgin is a full-stack web application designed to help users discover tools, services, and mentors for earning money online. The platform's centerpiece is the **AI Make Money Online Planner**—an intelligent tool that helps complete beginners find profitable niches and create personalized 30/60/90-day earning roadmaps. The platform also includes curated directory listings with filtering and search capabilities, specialized income calculators (YouTube, Affiliate Marketing, Dropshipping, Blogging), premium membership tier, user authentication, and comprehensive admin capabilities for content moderation and management.

## Recent Changes (November 2025)

**AI Make Money Online Planner - Multi-Step Wizard UX (Latest)**
- Transformed single-page form into beautiful 4-step wizard with smooth animations
- Step 1: Goals & Budget (email*, incomeGoal*, monthlyBudget)
- Step 2: Your Profile (country, age, targetCountry, experienceLevel*)
- Step 3: Interests & Skills (12 interest checkboxes, skills, timeCommitment, goals)
- Step 4: Review & Generate (summary view with generate button)
- Features: Animated progress bar (25%/50%/75%/100%), step indicators with icons, fade/slide transitions
- Responsive design: Mobile shows step numbers, tablet/desktop shows full step titles
- Navigation: Back/Next buttons with validation, data persistence across steps
- Performance: Conditional rendering for fast loading, optimized re-renders
- Bug fixes: Fixed double-toggle on interest checkboxes (changed parent div to label, removed duplicate onClick handler)
- End-to-end tested: All navigation, validation, data persistence, and form submission verified

**AI Make Money Online Planner - Major Enhancement**
- Renamed from "Income Blueprint Generator" to "AI Make Money Online Planner"
- Moved to homepage as the primary feature (replacing generic hero section)
- Enhanced questionnaire with 11 comprehensive fields:
  * Income goal, monthly budget, country, age, target audience country
  * Experience level (beginner/intermediate/advanced)
  * Interests (12 categories), skills, time commitment, goals
- AI now suggests specific niches and income methods for beginners who don't know where to start
- Added 8 SEO-optimized FAQs targeting keywords: "make money online planner", "AI income blueprint", "beginner online earning"
- Created beginner-friendly UX with guidance text for every field
- Database schema expanded with 9 new blueprint fields

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management, caching, and data fetching

**UI Component System**
- Radix UI primitives as the foundation for accessible, unstyled components
- shadcn/ui design system implementation with the "new-york" style variant
- Tailwind CSS for utility-first styling with custom design tokens
- Design inspired by Product Hunt, Linear, and Stripe aesthetics (per design_guidelines.md)

**State Management Strategy**
- Server state managed via React Query with queryClient configuration
- Form state handled by React Hook Form with Zod validation
- UI state (toasts, dialogs, sheets) managed locally via hooks and context
- No global client state management library (Redux/Zustand) - relies on React Query's cache

**Component Architecture**
- Page components in `client/src/pages/` follow route-based organization
- Reusable UI components in `client/src/components/ui/` (shadcn pattern)
- Business logic components (Header, Footer, ListingCard) in `client/src/components/`
- Shared component pattern: `Directory.tsx` and `ListingDetail.tsx` accept type props to handle tools/services/mentors with single codebase

### Backend Architecture

**Server Framework**
- Express.js with TypeScript running on Node.js
- Separate entry points for development (`index-dev.ts`) and production (`index-prod.ts`)
- Development mode integrates Vite middleware for HMR and SSR-like rendering
- Production mode serves pre-built static assets from `dist/public`

**Database & ORM**
- PostgreSQL database (configured for Neon serverless via `@neondatabase/serverless`)
- Drizzle ORM for type-safe database queries and schema management
- WebSocket connection support via `ws` package for Neon's serverless architecture
- Schema-first approach with Drizzle-Zod integration for runtime validation

**Data Layer Pattern**
- Storage abstraction layer (`server/storage.ts`) implements interface-based data access
- All database operations go through storage methods, not direct Drizzle calls
- Supports future database swapping or caching layer insertion
- Methods return domain models defined in `shared/schema.ts`

**API Design**
- RESTful endpoints organized in `server/routes.ts`
- Standard CRUD operations for listings, users, blueprints, newsletters
- Authentication endpoints for register/login (note: passwords not hashed in current implementation)
- File upload via pre-signed S3 URLs (infrastructure referenced but not fully implemented)

### Database Schema Design

**Core Entities**

Users table with role-based access (user/admin/moderator/editor), premium membership tracking, and email verification tokens.

Listings table using single-table pattern with type discriminator (tool/service/mentor), includes approval workflow (pending/approved/rejected), pricing fields for public and premium tiers, and support for multiple languages/countries.

Categories and Tags for taxonomy, with category type linked to listing type.

Reviews table for user ratings and feedback on listings.

Blueprints table for storing AI-generated income plans with status tracking (draft/generated/delivered).

Newsletters table for managing subscriber preferences across multiple topics (SaaS tools, Affiliate tips, Freelancing, Side Hustles, Digital Products).

Settings table for application configuration (AWS keys, SMTP, feature flags).

**Relationships**
- Users can create multiple listings (submitterEmail field, though no enforced FK)
- Listings belong to categories (no FK defined in current schema)
- Reviews link to users and listings
- Blueprints link to users via email
- No explicit join tables for listing-tag relationships (tags stored as arrays)

### Authentication & Authorization

**Current Implementation**
- Email/password authentication with JWT or session-based approach (session infrastructure present via `connect-pg-simple`)
- Email verification workflow using random tokens
- Role-based access control (RBAC) with four roles: user, admin, moderator, editor
- Premium membership flag on user records

**Security Considerations**
- Passwords should be hashed (currently stored in plain text - security gap)
- CSRF protection needed for state-changing operations
- Rate limiting required for API endpoints
- Input sanitization and validation via Zod schemas

### AI Integration

**LLM Service**
- OpenAI integration using GPT-5 model (configured in `server/routes.ts`)
- API key managed via environment variable `OPENAI_API_KEY`
- Used for generating Pros/Cons and FAQs when listings are submitted
- Income Blueprint generation with multi-step questionnaire input

**AI Generation Workflow**
1. User submits listing with long_description and features
2. Backend calls OpenAI API with prompt templates
3. Generated content (pros/cons/faqs) stored in listing record
4. Admin override UI allows manual editing of AI-generated content

### File Storage Architecture

**Storage Strategy**
- AWS S3 for images and videos (referenced but not fully implemented)
- Pre-signed URLs for direct browser-to-S3 uploads (reduces server load)
- File validation on upload (type, size limits)
- Logo URLs, screenshots, and media stored as text fields in database

### Email System

**Provider & Configuration**
- AWS SES SMTP for transactional emails
- Double opt-in workflow for newsletter subscriptions
- Newsletter preference management with multiple topic categories
- Email verification for new user registrations
- Blueprint delivery via email attachment (PDF generation referenced)

### Search & Discovery

**Search Implementation**
- Meilisearch integration planned for fast faceted search
- Current implementation uses SQL LIKE queries for basic search
- Filters include: type, status, categories, countries, premium-only
- Query parameters passed via URL for shareable filter states

### SEO & Schema.org

**SEO Strategy**
- JSON-LD structured data for Product, Service, Person, FAQ, and HowTo schemas
- Meta tags for title and description in `index.html`
- Income Blueprint landing page optimized for "Income Blueprint Generator" keywords
- Calculator pages designed as SEO assets with H1, intro, formulas, examples, FAQ sections

### Development Workflow

**Environment Setup**
- Separate dev/prod configurations with environment-based entry points
- Development: `npm run dev` launches Vite dev server with Express backend
- Production: `npm run build` creates optimized bundles, `npm start` serves static files
- Database migrations via `npm run db:push` using Drizzle Kit

**Code Organization**
- Monorepo structure with `client/`, `server/`, and `shared/` directories
- TypeScript path aliases: `@/` for client, `@shared/` for shared code
- ESM modules throughout (type: "module" in package.json)
- Shared schema definitions in `shared/schema.ts` used by both client and server

## External Dependencies

### Third-Party Services

**Database**
- Neon PostgreSQL (serverless)
- Connection pooling via `@neondatabase/serverless`
- WebSocket support for serverless environments

**AI/ML**
- OpenAI API (GPT-5 model)
- Used for content generation (pros/cons, FAQs, income blueprints)

**Payment Processing**
- PayPal SDK (`@paypal/paypal-server-sdk`) for premium subscriptions
- $30/year membership pricing

**File Storage**
- AWS S3 (referenced, configuration needed)
- Pre-signed URL generation for uploads

**Email**
- AWS SES SMTP (configuration needed)
- SPF/DKIM/DMARC records required for deliverability

**Search**
- Meilisearch (planned integration, not yet implemented)

### UI Libraries & Components

**Component Libraries**
- Radix UI primitives (accordion, alert-dialog, avatar, checkbox, collapsible, context-menu, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, slot, switch, tabs, toast, toggle, tooltip)
- cmdk for command palette interface
- Vaul for drawer components
- Recharts for data visualization
- input-otp for OTP input fields
- Embla Carousel for carousels
- React Day Picker for calendar/date selection

**Styling & Utilities**
- Tailwind CSS with custom configuration
- class-variance-authority for component variants
- clsx and tailwind-merge for class name utilities
- Autoprefixer for CSS vendor prefixes

**Form Management**
- React Hook Form for form state
- @hookform/resolvers for validation integration
- Zod for schema validation
- drizzle-zod for database schema to Zod conversion

**Date/Time**
- date-fns for date manipulation and formatting

### Development Tools

**Build & Dev**
- Vite with React plugin
- @vitejs/plugin-react for Fast Refresh
- Replit-specific plugins: runtime-error-modal, cartographer, dev-banner
- esbuild for server-side bundling

**TypeScript**
- Strict mode enabled
- ESNext target with DOM libraries
- Bundler module resolution

**Database Tools**
- Drizzle Kit for migrations and schema management
- Drizzle ORM for queries

**Session Management**
- connect-pg-simple for PostgreSQL session store
- Express session middleware (implied)