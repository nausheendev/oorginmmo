import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Crown, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Premium() {
  const benefits = [
    "Exclusive discounts on 100+ tools and services",
    "Save up to 50% with Oorgin Premium pricing",
    "Priority support for Income Blueprint generation",
    "Early access to new listings and features",
    "Premium-only mentor directory access",
    "Advanced calculator tools and insights",
    "Monthly curated tool recommendations",
    "Access to exclusive webinars and workshops",
    "Premium community forum access",
    "Downloadable resource library",
    "Priority customer support",
    "Cancel anytime, no commitment",
  ];

  const comparison = [
    { feature: "Access to directories", free: true, premium: true },
    { feature: "Basic calculators", free: true, premium: true },
    { feature: "Income Blueprint Generator", free: true, premium: true },
    { feature: "Premium discounts", free: false, premium: true },
    { feature: "Priority blueprint delivery", free: false, premium: true },
    { feature: "Exclusive mentor access", free: false, premium: true },
    { feature: "Advanced insights", free: false, premium: true },
    { feature: "Premium resources", free: false, premium: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
            <Crown className="h-5 w-5" />
            <span className="font-semibold">Oorgin Premium</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-premium-heading">
            Unlock Your Earning Potential
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">
            Get exclusive discounts on tools, priority support, and access to premium resources for just $30/year
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="text-center">
              <div className="text-6xl font-bold mb-2" data-testid="text-premium-price">$30</div>
              <div className="text-lg text-primary-foreground/80">per year</div>
              <div className="text-sm text-primary-foreground/70">That's just $2.50/month!</div>
            </div>
          </div>

          <Button size="lg" variant="secondary" className="mt-8 gap-2" data-testid="button-subscribe-premium">
            <Crown className="h-5 w-5" />
            Subscribe Now
          </Button>
        </div>
      </div>

      {/* Benefits */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-benefits-heading">
            Everything You Get
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium membership gives you access to exclusive benefits designed to accelerate your online earning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-start gap-3 p-4 rounded-lg hover-elevate" data-testid={`benefit-${idx}`}>
              <div className="bg-primary/10 p-1 rounded-full shrink-0">
                <Check className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-card py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-comparison-heading">
            Free vs Premium
          </h2>

          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader className="grid grid-cols-3 gap-4">
                <div></div>
                <div className="text-center">
                  <CardTitle>Free</CardTitle>
                </div>
                <div className="text-center">
                  <CardTitle className="flex items-center justify-center gap-2">
                    <Crown className="h-5 w-5 text-primary" />
                    Premium
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {comparison.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-4 items-center py-3 border-t" data-testid={`comparison-row-${idx}`}>
                    <div className="font-medium">{item.feature}</div>
                    <div className="text-center">
                      {item.free ? (
                        <Check className="h-5 w-5 text-green-600 mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="text-center">
                      {item.premium && <Check className="h-5 w-5 text-primary mx-auto" />}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">What Members Say</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              name: "Sarah Chen",
              role: "Freelancer",
              quote: "The premium discounts paid for themselves in the first month. Saved over $200 on tools I was already using!",
            },
            {
              name: "Mike Rodriguez",
              role: "E-commerce Owner",
              quote: "Priority blueprint delivery helped me launch my business faster. The roadmap was exactly what I needed.",
            },
            {
              name: "Jessica Williams",
              role: "Content Creator",
              quote: "Access to premium mentors has been invaluable. Worth every penny for the guidance alone.",
            },
          ].map((testimonial, idx) => (
            <Card key={idx} data-testid={`testimonial-${idx}`}>
              <CardHeader>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                <CardDescription>{testimonial.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">"{testimonial.quote}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Save and Earn More?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of members who are accelerating their online income journey
          </p>
          <Button size="lg" variant="secondary" className="gap-2" data-testid="button-cta-subscribe">
            <Crown className="h-5 w-5" />
            Get Premium for $30/year
          </Button>
          <p className="text-sm text-primary-foreground/70 mt-4">
            30-day money-back guarantee • Cancel anytime
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
