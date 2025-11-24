import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Calculators() {
  const calculators = [
    {
      name: "YouTube Earnings",
      description: "Estimate YouTube ad revenue with country-based CPM and AI insights",
      icon: "🎥",
      href: "/calculators/youtube",
    },
    {
      name: "TikTok Money",
      description: "Calculate TikTok Creator Fund and brand partnership earnings",
      icon: "🎵",
      href: "/calculators/tiktok",
    },
    {
      name: "Instagram Money",
      description: "Estimate sponsored post and story earnings by followers",
      icon: "📸",
      href: "/calculators/instagram",
    },
    {
      name: "Twitch Earnings",
      description: "Calculate income from subs, bits, ads, and donations",
      icon: "🎮",
      href: "/calculators/twitch",
    },
    {
      name: "Affiliate Marketing",
      description: "Calculate affiliate commissions with optimization insights",
      icon: "💰",
      href: "/calculators/affiliate",
    },
    {
      name: "Blogging Revenue",
      description: "Project blog earnings with country-based RPM rates",
      icon: "✍️",
      href: "/calculators/blogging",
    },
    {
      name: "Freelance Rate",
      description: "Determine optimal hourly and project rates by skill",
      icon: "💼",
      href: "/calculators/freelance",
    },
    {
      name: "Newsletter Income",
      description: "Estimate revenue from sponsorships and premium subs",
      icon: "📧",
      href: "/calculators/newsletter",
    },
    {
      name: "Digital Product",
      description: "Calculate earnings from ebooks, courses, and downloads",
      icon: "📱",
      href: "/calculators/digital-product",
    },
    {
      name: "Dropshipping Profit",
      description: "Estimate profit margins for your dropshipping store",
      icon: "📦",
      href: "/calculators/dropshipping",
    },
    {
      name: "DropServicing",
      description: "Calculate profits from reselling outsourced services",
      icon: "🔄",
      href: "/calculators/dropservicing",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-calculators-heading">
            Earning Calculators
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Advanced earning calculators with country-based rates, AI insights, and comprehensive FAQs to accurately estimate your income potential
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {calculators.map((calc) => (
            <Link key={calc.href} href={calc.href}>
              <Card className="hover-elevate active-elevate-2 h-full cursor-pointer" data-testid={`card-calculator-${calc.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <CardHeader>
                  <div className="text-6xl mb-4">{calc.icon}</div>
                  <CardTitle className="text-2xl">{calc.name}</CardTitle>
                  <CardDescription className="text-base">{calc.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
