import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import type { Listing } from "@shared/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { injectSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, Star, Crown, Check, X, Lightbulb } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";

interface ListingDetailProps {
  type: "tool" | "service" | "mentor";
}

export default function ListingDetail({ type }: ListingDetailProps) {
  const params = useParams();
  const slug = params.slug;

  const { data: listing, isLoading } = useQuery<Listing | null | undefined>({
    queryKey: [`/api/${type}s/${slug}`],
  });

  // Set page head and inject schema markup (MUST be before conditional returns)
  useEffect(() => {
    if (!listing) return;

    const directoryTitle = type === "tool" ? "Tools" : type === "service" ? "Services" : "Mentors";
    const directoryPath = `/${type}s`;

    // Set page title
    document.title = `${listing.name} - ${directoryTitle} - Oorgin`;

    // Set meta description
    const metaDesc = listing.shortDescription || listing.longDescription || `Discover ${listing.name} on Oorgin`;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', metaDesc);

    // Set Open Graph tags
    const ogTags = [
      { property: 'og:title', content: listing.name },
      { property: 'og:description', content: metaDesc },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `https://oorgin.com/${type}s/${listing.slug}` }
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

    // Handle og:image separately to ensure proper cleanup
    const ogImageTag = document.querySelector('meta[property="og:image"]');
    if (listing.logoUrl) {
      if (!ogImageTag) {
        const newTag = document.createElement('meta');
        newTag.setAttribute('property', 'og:image');
        newTag.setAttribute('content', listing.logoUrl);
        document.head.appendChild(newTag);
      } else {
        ogImageTag.setAttribute('content', listing.logoUrl);
      }
    } else {
      // Remove og:image if no logo exists
      if (ogImageTag) {
        ogImageTag.remove();
      }
    }

    // Inject schema markup
    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: directoryTitle, url: directoryPath },
      { name: listing.name, url: `/${type}s/${listing.slug}` }
    ]);

    let itemSchema: any = {};
    
    if (type === "tool" || type === "service") {
      itemSchema = {
        "@context": "https://schema.org",
        "@type": type === "tool" ? "SoftwareApplication" : "Service",
        "name": listing.name,
        "description": listing.shortDescription || listing.longDescription,
        "url": `/${type}s/${listing.slug}`,
        ...(listing.logoUrl && { "image": listing.logoUrl }),
        ...(listing.websiteUrl && { "sameAs": listing.websiteUrl }),
        ...(listing.pricingPublic && {
          "offers": {
            "@type": "Offer",
            "price": listing.pricingPublic,
            "priceCurrency": "USD"
          }
        })
      };
    } else if (type === "mentor") {
      itemSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": listing.name,
        "description": listing.shortDescription || listing.longDescription,
        "url": `/${type}s/${listing.slug}`,
        ...(listing.logoUrl && { "image": listing.logoUrl }),
        ...(listing.websiteUrl && { "sameAs": listing.websiteUrl })
      };
    }

    const combined = combineSchemas([breadcrumbSchema, itemSchema]);
    const cleanup = injectSchema(combined, "listing-detail-schemas");

    return cleanup;
  }, [listing, type]);

  // Conditional returns AFTER all hooks
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-64 w-full mb-8" />
          <div className="grid md:grid-cols-[1fr_380px] gap-8">
            <div className="space-y-6">
              <Skeleton className="h-96 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Listing Not Found</h1>
          <p className="text-muted-foreground">The listing you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const directoryTitle = type === "tool" ? "Tools" : type === "service" ? "Services" : "Mentors";
  const directoryPath = `/${type}s`;

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: directoryTitle, href: directoryPath },
    { label: listing.name }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="border-b">
        <div className="container mx-auto px-4 py-3">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>

      {/* Hero Section */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {listing.logoUrl ? (
              <img
                src={listing.logoUrl}
                alt={`${listing.name} logo`}
                className="w-24 h-24 rounded-lg object-cover border"
                data-testid="img-listing-logo"
              />
            ) : (
              <div className="w-24 h-24 rounded-lg bg-muted flex items-center justify-center border">
                <span className="text-4xl font-bold text-muted-foreground">
                  {listing.name.charAt(0)}
                </span>
              </div>
            )}

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary" data-testid="badge-listing-type">
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-listing-name">
                {listing.name}
              </h1>
              
              <p className="text-lg text-muted-foreground mb-4" data-testid="text-listing-short-description">
                {listing.shortDescription}
              </p>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < Math.round(listing.averageRating || 0) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground" data-testid="text-listing-rating">
                    ({listing.totalReviews || 0} reviews)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-[1fr_380px] gap-8">
          <div>
            {listing.screenshots && listing.screenshots.length > 0 && (
              <div className="mb-8">
                <img
                  src={listing.screenshots[0]}
                  alt="Screenshot"
                  className="w-full rounded-lg border"
                  data-testid="img-screenshot-main"
                />
                {listing.screenshots.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {listing.screenshots.slice(1, 5).map((screenshot: string, idx: number) => (
                      <img
                        key={idx}
                        src={screenshot}
                        alt={`Screenshot ${idx + 2}`}
                        className="w-full aspect-video rounded-md border object-cover cursor-pointer hover-elevate"
                        data-testid={`img-screenshot-${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="features" data-testid="tab-features">Features</TabsTrigger>
                <TabsTrigger value="pricing" data-testid="tab-pricing">Pricing</TabsTrigger>
                <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
                <TabsTrigger value="faqs" data-testid="tab-faqs">FAQs</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4">About {listing.name}</h2>
                  <div className="prose max-w-none" data-testid="text-long-description">
                    <p className="text-muted-foreground whitespace-pre-wrap">{listing.longDescription}</p>
                  </div>
                </div>

                {/* Type-Specific Eye-Catching Sections */}
                {type === "tool" && (
                  <div className="space-y-6">
                    <Card className="border-primary/20 bg-primary/5">
                      <CardHeader>
                        <CardTitle className="text-xl">Why This Tool Stands Out</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          {listing.howItHelps || `${listing.name} helps you streamline your online earning journey with powerful features and seamless integration.`}
                        </p>
                      </CardContent>
                    </Card>

                    {listing.features && listing.features.length > 3 && (
                      <div>
                        <h3 className="text-xl font-bold mb-4">Top Features at a Glance</h3>
                        <div className="grid md:grid-cols-2 gap-3">
                          {listing.features.slice(0, 6).map((feature: string, idx: number) => (
                            <div key={idx} className="flex items-start gap-2 p-3 rounded-lg border bg-card">
                              <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {type === "service" && (
                  <div className="space-y-6">
                    <Card className="border-primary/20 bg-primary/5">
                      <CardHeader>
                        <CardTitle className="text-xl">Service Excellence</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          {listing.howItHelps || `Professional ${listing.name} services designed to accelerate your online business growth and maximize your earning potential.`}
                        </p>
                      </CardContent>
                    </Card>

                    <div>
                      <h3 className="text-xl font-bold mb-4">What You Get</h3>
                      <div className="space-y-3">
                        {listing.features && listing.features.length > 0 ? (
                          listing.features.map((feature: string, idx: number) => (
                            <div key={idx} className="flex items-start gap-3 p-4 rounded-lg border bg-card">
                              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-sm font-bold text-primary">{idx + 1}</span>
                              </div>
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground">Contact for detailed service breakdown</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {type === "mentor" && (
                  <div className="space-y-6">
                    <Card className="border-primary/20 bg-primary/5">
                      <CardHeader>
                        <CardTitle className="text-xl">Mentorship That Transforms</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          {listing.howItHelps || `Learn directly from ${listing.name} to fast-track your online earning success with personalized guidance and proven strategies.`}
                        </p>
                      </CardContent>
                    </Card>

                    {listing.features && listing.features.length > 0 && (
                      <div>
                        <h3 className="text-xl font-bold mb-4">What You'll Learn</h3>
                        <div className="space-y-3">
                          {listing.features.map((feature: string, idx: number) => (
                            <div key={idx} className="flex items-start gap-3 p-4 rounded-lg border bg-card hover-elevate">
                              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <Lightbulb className="h-5 w-5 text-primary" />
                              </div>
                              <div className="flex-1">
                                <span className="text-sm font-medium">{feature}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {listing.howItHelps && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">How It Helps You Earn</h2>
                    <p className="text-muted-foreground whitespace-pre-wrap" data-testid="text-how-it-helps">
                      {listing.howItHelps}
                    </p>
                  </div>
                )}

                {(listing.pros || listing.cons) && (
                  <div className="grid md:grid-cols-2 gap-6">
                    {listing.pros && listing.pros.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Check className="h-5 w-5 text-green-600" />
                            Pros
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {listing.pros.map((pro: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2" data-testid={`text-pro-${idx}`}>
                                <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                                <span className="text-sm">{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )}

                    {listing.cons && listing.cons.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <X className="h-5 w-5 text-red-600" />
                            Cons
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {listing.cons.map((con: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2" data-testid={`text-con-${idx}`}>
                                <X className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
                                <span className="text-sm">{con}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="features" className="mt-6">
                <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                {listing.features && listing.features.length > 0 ? (
                  <ul className="space-y-2">
                    {listing.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2" data-testid={`text-feature-${idx}`}>
                        <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">No features listed yet.</p>
                )}
              </TabsContent>

              <TabsContent value="pricing" className="mt-6">
                <h2 className="text-2xl font-bold mb-4">Pricing</h2>
                <div className="space-y-4">
                  {listing.pricingPublic && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Public Pricing</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold" data-testid="text-public-pricing">{listing.pricingPublic}</p>
                      </CardContent>
                    </Card>
                  )}

                  {listing.oorginPremiumPrice && (
                    <Card className="border-primary">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Crown className="h-5 w-5 text-primary" />
                          Oorgin Premium Price
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold text-primary mb-2" data-testid="text-premium-pricing">
                          {listing.oorginPremiumPrice}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Save with Oorgin Premium membership
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <h2 className="text-2xl font-bold mb-4">User Reviews</h2>
                <p className="text-muted-foreground">Reviews coming soon...</p>
              </TabsContent>

              <TabsContent value="faqs" className="mt-6">
                <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
                {listing.faqs && listing.faqs.length > 0 ? (
                  <Accordion type="single" collapsible className="w-full">
                    {listing.faqs.map((faq: any, idx: number) => (
                      <AccordionItem key={idx} value={`faq-${idx}`}>
                        <AccordionTrigger data-testid={`accordion-faq-${idx}`}>
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent data-testid={`text-faq-answer-${idx}`}>
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                ) : (
                  <p className="text-muted-foreground">No FAQs available yet.</p>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Get Started</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {listing.websiteUrl && (
                  <Button className="w-full gap-2" asChild data-testid="button-visit-website">
                    <a href={listing.websiteUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      Visit Website
                    </a>
                  </Button>
                )}

                {listing.affiliateUrl && (
                  <Button variant="outline" className="w-full gap-2" asChild data-testid="button-get-deal">
                    <a href={listing.affiliateUrl} target="_blank" rel="noopener noreferrer">
                      Get Deal
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {listing.supportedLanguages && listing.supportedLanguages.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2">Languages</div>
                    <div className="flex flex-wrap gap-1">
                      {listing.supportedLanguages.map((lang: string, idx: number) => (
                        <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-language-${idx}`}>
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {listing.availableCountries && listing.availableCountries.length > 0 && (
                  <div>
                    <div className="text-sm font-semibold mb-2">Available In</div>
                    <div className="flex flex-wrap gap-1">
                      {listing.availableCountries.slice(0, 3).map((country: string, idx: number) => (
                        <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-country-${idx}`}>
                          {country}
                        </Badge>
                      ))}
                      {listing.availableCountries.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{listing.availableCountries.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
