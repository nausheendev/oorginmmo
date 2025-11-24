import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string; // Optional for last item (current page)
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  // Always include Home as first item
  const allItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    ...items,
  ];

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6"
      data-testid="breadcrumbs-nav"
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;
          const isHome = index === 0;

          return (
            <li key={index} className="flex items-center gap-2">
              {item.href ? (
                <Link href={item.href}>
                  <span
                    className="hover:text-foreground transition-colors cursor-pointer flex items-center gap-1.5"
                    data-testid={`breadcrumb-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {isHome && <Home className="h-3.5 w-3.5" />}
                    {item.label}
                  </span>
                </Link>
              ) : (
                <span
                  className="text-foreground font-medium"
                  data-testid={`breadcrumb-current-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  aria-current="page"
                >
                  {item.label}
                </span>
              )}
              
              {!isLast && (
                <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// Generate schema markup for breadcrumbs
export function generateBreadcrumbSchema(items: BreadcrumbItem[], baseUrl: string = "https://oorgin.com"): object {
  const allItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    ...items,
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": allItems.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      ...(item.href && { "item": `${baseUrl}${item.href}` }),
    })),
  };
}
