import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Calculators() {
  const calculators = [
    {
      name: "YouTube Earnings",
      description: "Estimate your potential YouTube ad revenue based on views and CPM",
      icon: "🎥",
      href: "/calculators/youtube",
    },
    {
      name: "Affiliate Marketing",
      description: "Calculate potential affiliate commissions from your traffic",
      icon: "💰",
      href: "/calculators/affiliate",
    },
    {
      name: "Dropshipping Profit",
      description: "Estimate profit margins for your dropshipping business",
      icon: "📦",
      href: "/calculators/dropshipping",
    },
    {
      name: "Blogging Revenue",
      description: "Project your blog earnings based on traffic and RPM",
      icon: "✍️",
      href: "/calculators/blogging",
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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Use our specialized calculators to estimate your potential earnings across different online income streams
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {calculators.map((calc) => (
            <Link key={calc.href} href={calc.href}>
              <a>
                <Card className="hover-elevate active-elevate-2 h-full" data-testid={`card-calculator-${calc.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <CardHeader>
                    <div className="text-6xl mb-4">{calc.icon}</div>
                    <CardTitle className="text-2xl">{calc.name}</CardTitle>
                    <CardDescription className="text-base">{calc.description}</CardDescription>
                  </CardHeader>
                </Card>
              </a>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
