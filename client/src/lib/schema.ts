// Utility functions for generating Schema.org JSON-LD markup

const BASE_URL = "https://oorgin.com";

// Organization schema for the company
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Oorgin",
    "url": BASE_URL,
    "logo": `${BASE_URL}/logo.png`,
    "description": "Discover tools, services, and mentors for earning money online. Use our AI-powered planner and income calculators to start your online earning journey.",
    "sameAs": [
      "https://twitter.com/oorgin",
      "https://facebook.com/oorgin",
      "https://linkedin.com/company/oorgin",
      "https://instagram.com/oorgin",
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Support",
      "email": "support@oorgin.com",
    },
  };
}

// WebSite schema with site navigation
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Oorgin",
    "url": BASE_URL,
    "description": "Your comprehensive platform for discovering online earning opportunities, tools, and mentorship.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${BASE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// SoftwareApplication schema for calculator tools
export function generateCalculatorSchema(
  name: string,
  description: string,
  url: string,
  features?: string[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name,
    "applicationCategory": "FinanceApplication",
    "applicationSubCategory": "Calculator",
    "description": description,
    "url": `${BASE_URL}${url}`,
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    ...(features && {
      "featureList": features,
    }),
    "provider": {
      "@type": "Organization",
      "name": "Oorgin",
      "url": BASE_URL,
    },
  };
}

// FAQPage schema for FAQ sections
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
}

// BreadcrumbList schema
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      ...(item.url && { "item": `${BASE_URL}${item.url}` }),
    })),
  };
}

// WebPage schema for static pages
export function generateWebPageSchema(
  name: string,
  description: string,
  url: string,
  type: "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" = "WebPage"
) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "name": name,
    "description": description,
    "url": `${BASE_URL}${url}`,
    "publisher": {
      "@type": "Organization",
      "name": "Oorgin",
      "url": BASE_URL,
    },
  };
}

// ItemList schema for lists (like calculator showcases)
export function generateItemListSchema(
  name: string,
  items: Array<{ name: string; url: string; description?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "url": `${BASE_URL}${item.url}`,
      ...(item.description && { "description": item.description }),
    })),
  };
}

// Helper to combine multiple schemas using @graph
export function combineSchemas(schemas: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": schemas.map(s => {
      const { "@context": _, ...rest } = s as any;
      return rest;
    }),
  };
}

// Helper to inject schema into document head and return cleanup function
export function injectSchema(schema: object, id: string): () => void {
  // Remove existing schema with this ID if present
  const existing = document.getElementById(id);
  if (existing) {
    existing.remove();
  }

  // Create and inject new schema
  const script = document.createElement("script");
  script.id = id;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);

  // Return cleanup function
  return () => {
    const element = document.getElementById(id);
    if (element) {
      element.remove();
    }
  };
}
