import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generateWebPageSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfService() {
  useEffect(() => {
    document.title = "Terms of Service | Oorgin";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Oorgin's terms of service - Understand your rights and responsibilities when using our platform.");
    }
  }, []);

  const breadcrumbItems = [
    { label: "Terms of Service" }
  ];

  const webPageSchema = generateWebPageSchema(
    "Terms of Service",
    "Understand your rights and responsibilities when using the Oorgin platform.",
    "/terms",
    "WebPage"
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Terms of Service", url: "/terms" }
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

        <h1 className="text-4xl font-bold mb-6" data-testid="heading-terms-of-service">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: November 24, 2025</p>

        <div className="space-y-6 max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>1. Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>By accessing and using Oorgin ("the Service"), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.</p>
              <p>We reserve the right to modify these terms at any time. Continued use of the Service after changes are posted constitutes acceptance of the modified terms.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Service Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Oorgin provides:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Directory of online earning tools, services, and mentors</li>
                <li>AI-powered Income Blueprint Generator</li>
                <li>Income calculators for various online earning methods</li>
                <li>Premium membership with additional features</li>
                <li>User-submitted reviews and ratings</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. User Accounts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>To access certain features, you must create an account. You agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain the security of your password</li>
                <li>Notify us immediately of unauthorized account access</li>
                <li>Be responsible for all activities under your account</li>
                <li>Not create multiple accounts or share accounts</li>
              </ul>
              <p className="mt-4">We reserve the right to suspend or terminate accounts that violate these terms.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. User Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>When you submit content (reviews, listings, comments), you:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Grant us a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content</li>
                <li>Represent that you own or have rights to the content</li>
                <li>Agree that your content will not contain illegal, defamatory, or offensive material</li>
                <li>Understand that we may moderate, edit, or remove content at our discretion</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Prohibited Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the Service for illegal purposes or to promote illegal activities</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Submit false, misleading, or fraudulent information</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Scrape, spider, or crawl the Service without permission</li>
                <li>Interfere with the proper functioning of the Service</li>
                <li>Impersonate others or misrepresent your affiliation</li>
                <li>Use automated systems to access the Service</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Premium Membership</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Premium membership terms:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Subscription is billed annually at $30/year</li>
                <li>Access to premium features and content</li>
                <li>Auto-renewal unless cancelled before renewal date</li>
                <li>Refunds available within 30 days of purchase</li>
                <li>We may modify pricing with 30 days notice</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Disclaimers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-semibold">THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND.</p>
              <p>We do not guarantee:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Accuracy of income projections or calculator results</li>
                <li>Quality or reliability of listed tools, services, or mentors</li>
                <li>Uninterrupted or error-free service operation</li>
                <li>That the Service will meet your specific needs</li>
                <li>That AI-generated blueprints will guarantee success</li>
              </ul>
              <p className="mt-4">Income calculators provide estimates only. Actual earnings vary significantly based on numerous factors outside our control.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, OORGIN SHALL NOT BE LIABLE FOR:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Indirect, incidental, special, or consequential damages</li>
                <li>Loss of profits, revenue, or data</li>
                <li>Damages resulting from use of listed tools or services</li>
                <li>User-submitted content or third-party actions</li>
              </ul>
              <p className="mt-4">Our total liability shall not exceed the amount you paid us in the past 12 months, or $100, whichever is greater.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Third-Party Links</CardTitle>
            </CardHeader>
            <CardContent>
              <p>The Service contains links to third-party websites and services. We do not endorse, control, or assume responsibility for third-party content, products, or services. Use of third-party services is at your own risk and subject to their terms.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>10. Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent>
              <p>All content, features, and functionality of the Service (excluding user content) are owned by Oorgin and protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works without our written permission.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>11. Termination</CardTitle>
            </CardHeader>
            <CardContent>
              <p>We may suspend or terminate your access to the Service at any time, with or without cause or notice. Upon termination, your right to use the Service immediately ceases. Provisions regarding disclaimers, liability limitations, and dispute resolution survive termination.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>12. Governing Law</CardTitle>
            </CardHeader>
            <CardContent>
              <p>These terms are governed by the laws of the State of California, USA, without regard to conflict of law principles. Any disputes shall be resolved in the courts of San Francisco County, California.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>13. Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p>For questions about these Terms of Service, contact us at:</p>
              <ul className="space-y-2 mt-4">
                <li><strong>Email:</strong> legal@oorgin.com</li>
                <li><strong>Address:</strong> Oorgin Inc., 123 Business St, San Francisco, CA 94105</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
