import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Crown } from "lucide-react";

interface ListingCardProps {
  id: string;
  type: "tool" | "service" | "mentor";
  name: string;
  slug: string;
  shortDescription: string;
  logoUrl?: string;
  pricingPublic?: string;
  oorginPremiumPrice?: string;
  averageRating: number;
  totalReviews: number;
  category?: string;
  tags?: string[];
}

export default function ListingCard({
  id,
  type,
  name,
  slug,
  shortDescription,
  logoUrl,
  pricingPublic,
  oorginPremiumPrice,
  averageRating,
  totalReviews,
  category,
  tags = [],
}: ListingCardProps) {
  const detailUrl = `/${type}s/${slug}`;

  return (
    <Card className="hover-elevate active-elevate-2 h-full flex flex-col" data-testid={`card-listing-${id}`}>
      <CardHeader className="space-y-4">
        <div className="flex items-start gap-4">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${name} logo`}
              className="w-16 h-16 rounded-md object-cover border"
              data-testid={`img-logo-${id}`}
            />
          ) : (
            <div className="w-16 h-16 rounded-md bg-muted flex items-center justify-center border">
              <span className="text-2xl font-bold text-muted-foreground">
                {name.charAt(0)}
              </span>
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <Link href={detailUrl}>
              <h3 className="font-semibold text-lg hover:text-primary transition-colors line-clamp-1 cursor-pointer" data-testid={`text-name-${id}`}>
                {name}
              </h3>
            </Link>
            {category && (
              <Badge variant="secondary" className="mt-1" data-testid={`badge-category-${id}`}>
                {category}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-description-${id}`}>
          {shortDescription}
        </p>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag, idx) => (
              <Badge key={idx} variant="outline" className="text-xs" data-testid={`badge-tag-${id}-${idx}`}>
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1 text-sm">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < Math.round(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`}
              />
            ))}
          </div>
          <span className="text-muted-foreground" data-testid={`text-rating-${id}`}>
            ({totalReviews})
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2 items-stretch">
        {oorginPremiumPrice && (
          <div className="flex items-center gap-2 p-2 bg-accent/50 rounded-md">
            <Crown className="h-4 w-4 text-primary" />
            <div className="flex-1">
              <div className="text-xs text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
                {pricingPublic}
              </div>
              <div className="text-sm font-semibold" data-testid={`text-premium-price-${id}`}>
                {oorginPremiumPrice} with Premium
              </div>
            </div>
          </div>
        )}
        
        {!oorginPremiumPrice && pricingPublic && (
          <div className="text-sm font-semibold" data-testid={`text-price-${id}`}>
            {pricingPublic}
          </div>
        )}

        <Link href={detailUrl}>
          <Button variant="outline" className="w-full" data-testid={`button-view-details-${id}`}>
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
