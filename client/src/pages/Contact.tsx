import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generateWebPageSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageSquare, HelpCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us | Oorgin";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Get in touch with Oorgin - We're here to help with questions about our platform, calculators, and online earning resources.");
    }
  }, []);

  const breadcrumbItems = [
    { label: "Contact" }
  ];

  const webPageSchema = generateWebPageSchema(
    "Contact Us",
    "Get in touch with the Oorgin team for support, partnerships, or general inquiries.",
    "/contact",
    "ContactPage"
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Contact", url: "/contact" }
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
          <h1 className="text-4xl font-bold mb-6" data-testid="heading-contact">Contact Us</h1>
          <p className="text-xl text-muted-foreground mb-12">
            We're here to help! Reach out to us for any questions, feedback, or support needs.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <HelpCircle className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>General Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Questions about using our calculators, AI planner, or finding the right tools?
                </p>
                <a href="mailto:support@oorgin.com">
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-email-support">
                    <Mail className="h-4 w-4 mr-2" />
                    support@oorgin.com
                  </Button>
                </a>
                <p className="text-xs text-muted-foreground">
                  Response time: Within 24 hours
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>Partnerships</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Interested in partnering with Oorgin or getting your tool/service listed?
                </p>
                <a href="mailto:partnerships@oorgin.com">
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-email-partnerships">
                    <Mail className="h-4 w-4 mr-2" />
                    partnerships@oorgin.com
                  </Button>
                </a>
                <p className="text-xs text-muted-foreground">
                  Response time: Within 2-3 business days
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <MessageSquare className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>Feedback & Suggestions</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Have ideas for new calculators, features, or improvements? We'd love to hear them!
                </p>
                <a href="mailto:feedback@oorgin.com">
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-email-feedback">
                    <Mail className="h-4 w-4 mr-2" />
                    feedback@oorgin.com
                  </Button>
                </a>
                <p className="text-xs text-muted-foreground">
                  Response time: Within 1 week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>Media & Press</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Media inquiries, interviews, or press kit requests?
                </p>
                <a href="mailto:press@oorgin.com">
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-email-press">
                    <Mail className="h-4 w-4 mr-2" />
                    press@oorgin.com
                  </Button>
                </a>
                <p className="text-xs text-muted-foreground">
                  Response time: Within 2-3 business days
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Mailing Address</CardTitle>
            </CardHeader>
            <CardContent>
              <address className="not-italic text-muted-foreground">
                Oorgin Inc.<br />
                123 Business Street, Suite 400<br />
                San Francisco, CA 94105<br />
                United States
              </address>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">How do I submit a tool or service to your directory?</h3>
                <p className="text-sm text-muted-foreground">
                  Use our <a href="/submit" className="text-primary hover:underline">Submit Listing</a> page. All submissions are reviewed by our team before being published.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Can I advertise on Oorgin?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes! Contact partnerships@oorgin.com for advertising opportunities and sponsorship packages.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">How accurate are the income calculators?</h3>
                <p className="text-sm text-muted-foreground">
                  Our calculators use real market data and industry averages to provide realistic estimates. However, actual earnings vary based on numerous factors. They're designed as planning tools, not guarantees.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Do you offer consulting or one-on-one coaching?</h3>
                <p className="text-sm text-muted-foreground">
                  We don't offer direct coaching, but our <a href="/mentors" className="text-primary hover:underline">Mentor Directory</a> features vetted experts who do. You can also use our AI Make Money Online Planner for personalized guidance.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">How do I report a problem with a listed tool or mentor?</h3>
                <p className="text-sm text-muted-foreground">
                  Email support@oorgin.com with details about the issue. We take quality control seriously and investigate all reports.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
