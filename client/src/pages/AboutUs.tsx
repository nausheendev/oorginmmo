import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generateWebPageSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, Lightbulb, TrendingUp } from "lucide-react";

export default function AboutUs() {
  useEffect(() => {
    document.title = "About Us | Oorgin";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Learn about Oorgin's mission to democratize online earning through AI-powered tools, calculators, and expert guidance.");
    }
  }, []);

  const breadcrumbItems = [
    { label: "About Us" }
  ];

  const webPageSchema = generateWebPageSchema(
    "About Us",
    "Learn about Oorgin's mission to democratize online earning opportunities.",
    "/about",
    "AboutPage"
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "About Us", url: "/about" }
  ]);

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Header />

      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6" data-testid="heading-about-us">About Oorgin</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Empowering the next generation of online entrepreneurs with AI-powered insights and actionable tools.
          </p>

          <div className="space-y-8 mb-12">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                Oorgin was founded with a simple yet powerful mission: to democratize online earning opportunities for everyone. 
                We believe that anyone, regardless of their background or experience, should have access to the tools, knowledge, 
                and guidance needed to build sustainable income streams online.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">The Problem We're Solving</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The online earning landscape is overwhelming. With thousands of tools, courses, gurus, and conflicting advice, 
                beginners often:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Don't know which earning method suits their skills and situation</li>
                <li>Waste money on tools they don't need or that don't work</li>
                <li>Lack realistic income projections and planning</li>
                <li>Fall victim to scams and unrealistic promises</li>
                <li>Give up before finding success due to information overload</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Solution</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Oorgin combines AI technology, curated resources, and practical tools to provide a clear path forward:
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-md">
                        <Lightbulb className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle>AI Make Money Online Planner</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Personalized 30/60/90-day roadmaps based on your skills, budget, and goals. 
                      Get specific, actionable steps to start earning online.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-md">
                        <TrendingUp className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle>Income Calculators</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      12 specialized calculators for YouTube, affiliate marketing, freelancing, and more. 
                      Get realistic projections based on real market data.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-md">
                        <Target className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle>Curated Directories</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Vetted tools, services, and mentors. No more wasting time and money on unproven solutions. 
                      Find what works, backed by real user reviews.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-md">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle>Expert Network</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Connect with verified mentors who've achieved real results. 
                      Learn from people who've walked the path you're on.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Transparency</h3>
                  <p className="text-muted-foreground">
                    No hype, no BS, no "get rich quick" promises. We provide realistic projections and honest guidance.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Accessibility</h3>
                  <p className="text-muted-foreground">
                    Most of our tools are free. We believe everyone deserves access to quality resources, regardless of budget.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Evidence-Based</h3>
                  <p className="text-muted-foreground">
                    Our calculators use real market data. Our AI recommendations are based on proven strategies and current trends.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Community-Driven</h3>
                  <p className="text-muted-foreground">
                    User reviews, ratings, and feedback shape our platform. We listen to our community and continuously improve.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Why Trust Oorgin?</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-3xl text-primary mb-2">50,000+</h3>
                  <p className="text-sm text-muted-foreground">Active users building their online income</p>
                </div>
                <div>
                  <h3 className="font-semibold text-3xl text-primary mb-2">500+</h3>
                  <p className="text-sm text-muted-foreground">Vetted tools and services in our directories</p>
                </div>
                <div>
                  <h3 className="font-semibold text-3xl text-primary mb-2">$2.5M+</h3>
                  <p className="text-sm text-muted-foreground">Estimated monthly income generated by our community</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Join Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Whether you're looking to replace your 9-5 income, start a side hustle, or build a multi-six-figure online business, 
                Oorgin is here to help. Our tools are constantly evolving, our community is growing, and our commitment to your success is unwavering.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ready to start your online earning journey? <a href="/" className="text-primary hover:underline">Try our AI Make Money Online Planner</a> and get your personalized roadmap today.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
