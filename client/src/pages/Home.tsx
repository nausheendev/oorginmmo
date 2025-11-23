import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, TrendingUp, Users, Wrench, Calculator } from "lucide-react";
import heroImage from "@assets/generated_images/homepage_hero_background_image.png";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const features = [
    {
      icon: Wrench,
      title: "Tools",
      description: "Discover vetted tools to streamline your online business",
      href: "/tools",
      count: "100+",
    },
    {
      icon: Users,
      title: "Services",
      description: "Find professional services to help you grow faster",
      href: "/services",
      count: "50+",
    },
    {
      icon: Users,
      title: "Mentors",
      description: "Connect with experts who've walked the path before you",
      href: "/mentors",
      count: "30+",
    },
  ];

  const calculators = [
    { name: "YouTube", href: "/calculators/youtube", icon: "🎥" },
    { name: "Affiliate", href: "/calculators/affiliate", icon: "💰" },
    { name: "Dropshipping", href: "/calculators/dropshipping", icon: "📦" },
    { name: "Blogging", href: "/calculators/blogging", icon: "✍️" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-10" />
        <img
          src={heroImage}
          alt="People working online"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="text-hero-heading">
              Your Path to Earning Online Starts Here
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8" data-testid="text-hero-subheading">
              Discover tools, services, and mentors. Generate your personalized income blueprint.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/blueprint">
                <Button size="lg" variant="default" className="gap-2 bg-primary/90 backdrop-blur hover:bg-primary" data-testid="button-generate-blueprint">
                  Generate Income Blueprint
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/tools">
                <Button size="lg" variant="outline" className="gap-2 bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20" data-testid="button-browse-tools">
                  Browse Tools
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.href} href={feature.href}>
                <Card className="hover-elevate active-elevate-2 h-full cursor-pointer" data-testid={`card-feature-${feature.title.toLowerCase()}`}>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="secondary">{feature.count}</Badge>
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="gap-2" data-testid={`button-view-${feature.title.toLowerCase()}`}>
                      View All
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Income Blueprint Showcase */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-blueprint-heading">
                Get Your Personalized Income Blueprint
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Answer a few questions and receive a detailed 30/60/90-day earning roadmap tailored to your goals, skills, and available time.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                  <span>Customized earning strategies based on your situation</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                  <span>Recommended tools, services, and mentors for each phase</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                  <span>Realistic earning estimates and clear assumptions</span>
                </li>
              </ul>
              <Link href="/blueprint">
                <Button size="lg" data-testid="button-start-blueprint">
                  Start Your Blueprint
                </Button>
              </Link>
            </div>
            <div className="bg-muted rounded-lg p-8">
              <div className="space-y-4">
                <div className="bg-background p-4 rounded-md border">
                  <div className="font-semibold mb-2">Month 1: Foundation</div>
                  <div className="text-sm text-muted-foreground">Set up systems, learn essentials, start small projects</div>
                </div>
                <div className="bg-background p-4 rounded-md border">
                  <div className="font-semibold mb-2">Month 2: Growth</div>
                  <div className="text-sm text-muted-foreground">Scale operations, optimize processes, increase output</div>
                </div>
                <div className="bg-background p-4 rounded-md border">
                  <div className="font-semibold mb-2">Month 3: Acceleration</div>
                  <div className="text-sm text-muted-foreground">Maximize earnings, explore new opportunities, build momentum</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculators */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-calculators-heading">
            Earning Calculators
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estimate your potential earnings with our specialized calculators
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {calculators.map((calc) => (
            <Link key={calc.href} href={calc.href}>
              <Card className="hover-elevate active-elevate-2 text-center cursor-pointer" data-testid={`card-calculator-${calc.name.toLowerCase()}`}>
                <CardHeader>
                  <div className="text-4xl mb-2">{calc.icon}</div>
                  <CardTitle className="text-lg">{calc.name}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
            <div>
              <h2 className="text-3xl font-bold mb-4" data-testid="text-newsletter-heading">
                Stay Updated
              </h2>
              <p className="text-primary-foreground/90">
                Get weekly tips on SaaS tools, affiliate marketing, freelancing, and more delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white text-foreground"
                data-testid="input-newsletter-email"
              />
              <Button variant="secondary" data-testid="button-newsletter-subscribe">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
