import { Link, useLocation } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, Home } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const [location] = useLocation();
  const isHomepage = location === "/";
  const productLinks = [
    { name: "Tools Directory", href: "/tools" },
    { name: "Services Directory", href: "/services" },
    { name: "Mentor Directory", href: "/mentors" },
    { name: "Income Blueprint", href: "/blueprint" },
  ];

  const calculatorLinks = [
    { name: "YouTube Calculator", href: "/calculators/youtube" },
    { name: "Affiliate Calculator", href: "/calculators/affiliate" },
    { name: "Dropshipping Calculator", href: "/calculators/dropshipping" },
    { name: "Blogging Calculator", href: "/calculators/blogging" },
  ];

  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Premium", href: "/premium" },
    { name: "Submit Listing", href: "/submit" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
  ];

  return (
    <footer className="border-t bg-card mt-20">
      {/* Conditional Homepage Link Section - Only on non-homepage pages */}
      {!isHomepage && (
        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-2xl mx-auto bg-background">
            <CardContent className="p-6 text-center">
              <Home className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="text-lg font-semibold mb-2">Explore More Opportunities</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Discover AI-powered income planning, calculators, and curated resources to help you earn online
              </p>
              <Link href="/">
                <Button data-testid="button-back-to-homepage">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Homepage
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      )}
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}>
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Calculators</h3>
            <ul className="space-y-2">
              {calculatorLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}>
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, "-")}`}>
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Connect</h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="bg-secondary hover-elevate active-elevate-2 p-2 rounded-md"
                    aria-label={social.name}
                    data-testid={`link-social-${social.name.toLowerCase()}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Oorgin. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/privacy">
              <span className="hover:text-foreground transition-colors cursor-pointer" data-testid="link-privacy">
                Privacy Policy
              </span>
            </Link>
            <Link href="/terms">
              <span className="hover:text-foreground transition-colors cursor-pointer" data-testid="link-terms">
                Terms of Service
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
