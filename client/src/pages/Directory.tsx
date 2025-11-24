import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Listing } from "@shared/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { injectSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, SlidersHorizontal } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface DirectoryProps {
  type: "tool" | "service" | "mentor";
  title: string;
  description: string;
}

export default function Directory({ type, title, description }: DirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);

  // Build query string from filters
  const queryParams = new URLSearchParams();
  if (searchQuery) queryParams.set('search', searchQuery);
  if (selectedCategories.length > 0) queryParams.set('categories', selectedCategories.join(','));
  if (selectedCountries.length > 0) queryParams.set('countries', selectedCountries.join(','));
  if (showPremiumOnly) queryParams.set('premiumOnly', 'true');
  
  const queryString = queryParams.toString();
  const apiUrl = `/api/${type}s${queryString ? `?${queryString}` : ''}`;

  const { data: listings = [], isLoading } = useQuery<Listing[]>({
    queryKey: [apiUrl],
  });

  const { data: categories = [] } = useQuery<string[]>({
    queryKey: [`/api/categories/${type}`],
  });

  const mockCategories = [
    "Marketing", "Productivity", "Design", "Development", "Analytics", "E-commerce"
  ];

  const mockCountries = [
    "United States", "United Kingdom", "Canada", "Australia", "Global"
  ];

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Categories</h3>
        <div className="space-y-2">
          {mockCategories.map((category) => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedCategories([...selectedCategories, category]);
                  } else {
                    setSelectedCategories(selectedCategories.filter(c => c !== category));
                  }
                }}
                data-testid={`checkbox-category-${category.toLowerCase()}`}
              />
              <Label htmlFor={`cat-${category}`} className="cursor-pointer text-sm">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-semibold mb-3">Countries</h3>
        <div className="space-y-2">
          {mockCountries.map((country) => (
            <div key={country} className="flex items-center gap-2">
              <Checkbox
                id={`country-${country}`}
                checked={selectedCountries.includes(country)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedCountries([...selectedCountries, country]);
                  } else {
                    setSelectedCountries(selectedCountries.filter(c => c !== country));
                  }
                }}
                data-testid={`checkbox-country-${country.toLowerCase().replace(/\s+/g, "-")}`}
              />
              <Label htmlFor={`country-${country}`} className="cursor-pointer text-sm">
                {country}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div className="flex items-center gap-2">
        <Checkbox
          id="premium-only"
          checked={showPremiumOnly}
          onCheckedChange={(checked) => setShowPremiumOnly(checked as boolean)}
          data-testid="checkbox-premium-only"
        />
        <Label htmlFor="premium-only" className="cursor-pointer text-sm">
          Premium Discounts Only
        </Label>
      </div>

      {(selectedCategories.length > 0 || selectedCountries.length > 0 || showPremiumOnly) && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSelectedCategories([]);
            setSelectedCountries([]);
            setShowPremiumOnly(false);
          }}
          data-testid="button-clear-filters"
        >
          Clear Filters
        </Button>
      )}
    </div>
  );

  // Set page head (title, meta tags) and inject schema markup
  useEffect(() => {
    // Set page title
    document.title = `${title} - Oorgin`;

    // Set meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Set Open Graph tags
    const ogTags = [
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `https://oorgin.com/${type}s` }
    ];

    ogTags.forEach(({ property, content }) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

    // Remove og:image from directory pages to prevent stale metadata
    const ogImageTag = document.querySelector('meta[property="og:image"]');
    if (ogImageTag) {
      ogImageTag.remove();
    }

    // Inject schema markup
    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: title, url: `/${type}s` }
    ]);

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": title,
      "description": description,
      "url": `/${type}s`
    };

    const combined = combineSchemas([breadcrumbSchema, webPageSchema]);
    const cleanup = injectSchema(combined, "directory-schemas");

    return cleanup;
  }, [title, description, type]);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: title }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="border-b">
        <div className="container mx-auto px-4 py-3">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-3" data-testid="text-directory-title">{title}</h1>
          <p className="text-lg text-muted-foreground" data-testid="text-directory-description">{description}</p>
        </div>

        <div className="flex gap-6 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={`Search ${type}s...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-directory-search"
            />
          </div>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" className="gap-2" data-testid="button-mobile-filters">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterSidebar />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="grid md:grid-cols-[240px_1fr] gap-8">
          <aside className="hidden md:block">
            <div className="sticky top-20">
              <FilterSidebar />
            </div>
          </aside>

          <div>
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="h-[400px]">
                    <CardHeader>
                      <Skeleton className="h-16 w-16 rounded-md" />
                      <Skeleton className="h-6 w-3/4" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : listings && listings.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-listings">
                {listings.map((listing: any) => (
                  <ListingCard
                    key={listing.id}
                    {...listing}
                    type={type}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground" data-testid="text-no-results">
                  No {type}s found. Try adjusting your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
