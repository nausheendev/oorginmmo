import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

interface CalculatorProps {
  type: "youtube" | "affiliate" | "dropshipping" | "blogging";
  title: string;
  description: string;
  headerImage: string;
}

export default function Calculator({ type, title, description, headerImage }: CalculatorProps) {
  // YouTube Calculator State
  const [ytViews, setYtViews] = useState(10000);
  const [ytCPM, setYtCPM] = useState(3);

  // Affiliate Calculator State
  const [affVisitors, setAffVisitors] = useState(5000);
  const [affConversionRate, setAffConversionRate] = useState(2);
  const [affCommission, setAffCommission] = useState(50);

  // Dropshipping Calculator State
  const [dsOrders, setDsOrders] = useState(100);
  const [dsAvgOrder, setDsAvgOrder] = useState(50);
  const [dsMargin, setDsMargin] = useState(30);

  // Blogging Calculator State
  const [blogVisitors, setBlogVisitors] = useState(10000);
  const [blogRPM, setBlogRPM] = useState(10);

  const calculateYouTube = () => {
    return ((ytViews / 1000) * ytCPM).toFixed(2);
  };

  const calculateAffiliate = () => {
    const conversions = affVisitors * (affConversionRate / 100);
    return (conversions * affCommission).toFixed(2);
  };

  const calculateDropshipping = () => {
    const revenue = dsOrders * dsAvgOrder;
    return (revenue * (dsMargin / 100)).toFixed(2);
  };

  const calculateBlogging = () => {
    return ((blogVisitors / 1000) * blogRPM).toFixed(2);
  };

  const earnings = {
    youtube: calculateYouTube(),
    affiliate: calculateAffiliate(),
    dropshipping: calculateDropshipping(),
    blogging: calculateBlogging(),
  }[type];

  const faqs = {
    youtube: [
      {
        q: "What is CPM?",
        a: "CPM (Cost Per Mille) is the amount advertisers pay per 1,000 views. It varies based on niche, location, and seasonality.",
      },
      {
        q: "How much can I earn on YouTube?",
        a: "Earnings vary widely. Typical CPM ranges from $2-$10, but can be higher for specific niches like finance or tech.",
      },
      {
        q: "What factors affect YouTube earnings?",
        a: "Niche, audience location, watch time, engagement, and advertiser demand all impact your earnings.",
      },
    ],
    affiliate: [
      {
        q: "What's a good conversion rate?",
        a: "Average conversion rates range from 1-5%. Highly optimized sites can achieve 5-10% or more.",
      },
      {
        q: "How do I increase conversions?",
        a: "Focus on quality traffic, build trust, create compelling content, and use clear calls-to-action.",
      },
      {
        q: "What commission rates are typical?",
        a: "Physical products: 1-10%. Digital products: 20-50%. High-ticket items: often $100-$1000+ per sale.",
      },
    ],
    dropshipping: [
      {
        q: "What's a realistic profit margin?",
        a: "Most dropshippers aim for 20-40% margins. Higher margins require strong branding or unique products.",
      },
      {
        q: "What are common costs?",
        a: "Platform fees, payment processing (~3%), marketing, customer service, and returns.",
      },
      {
        q: "How long to become profitable?",
        a: "Typically 3-6 months after finding winning products and optimizing marketing.",
      },
    ],
    blogging: [
      {
        q: "What is RPM?",
        a: "RPM (Revenue Per Mille) is how much you earn per 1,000 pageviews from all monetization methods combined.",
      },
      {
        q: "What's a good RPM?",
        a: "Average RPM is $5-15. Finance, tech, and B2B blogs often achieve $15-50+.",
      },
      {
        q: "How to increase blog earnings?",
        a: "Grow traffic, target high-value keywords, diversify income streams, and optimize ad placements.",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <div className="relative overflow-hidden h-64">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10" />
        <img
          src={headerImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" data-testid="text-calculator-title">
              {title}
            </h1>
            <p className="text-xl text-white/90" data-testid="text-calculator-description">
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle>Calculator Inputs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {type === "youtube" && (
                <>
                  <div className="space-y-3">
                    <Label htmlFor="yt-views">Monthly Views</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="yt-views"
                        min={1000}
                        max={1000000}
                        step={1000}
                        value={[ytViews]}
                        onValueChange={(val) => setYtViews(val[0])}
                        className="flex-1"
                        data-testid="slider-yt-views"
                      />
                      <Input
                        type="number"
                        value={ytViews}
                        onChange={(e) => setYtViews(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-yt-views"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="yt-cpm">CPM ($)</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="yt-cpm"
                        min={1}
                        max={20}
                        step={0.5}
                        value={[ytCPM]}
                        onValueChange={(val) => setYtCPM(val[0])}
                        className="flex-1"
                        data-testid="slider-yt-cpm"
                      />
                      <Input
                        type="number"
                        value={ytCPM}
                        onChange={(e) => setYtCPM(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-yt-cpm"
                      />
                    </div>
                  </div>
                </>
              )}

              {type === "affiliate" && (
                <>
                  <div className="space-y-3">
                    <Label htmlFor="aff-visitors">Monthly Visitors</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="aff-visitors"
                        min={100}
                        max={100000}
                        step={100}
                        value={[affVisitors]}
                        onValueChange={(val) => setAffVisitors(val[0])}
                        className="flex-1"
                        data-testid="slider-aff-visitors"
                      />
                      <Input
                        type="number"
                        value={affVisitors}
                        onChange={(e) => setAffVisitors(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-aff-visitors"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="aff-conversion">Conversion Rate (%)</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="aff-conversion"
                        min={0.5}
                        max={10}
                        step={0.5}
                        value={[affConversionRate]}
                        onValueChange={(val) => setAffConversionRate(val[0])}
                        className="flex-1"
                        data-testid="slider-aff-conversion"
                      />
                      <Input
                        type="number"
                        value={affConversionRate}
                        onChange={(e) => setAffConversionRate(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-aff-conversion"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="aff-commission">Avg. Commission ($)</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="aff-commission"
                        min={5}
                        max={500}
                        step={5}
                        value={[affCommission]}
                        onValueChange={(val) => setAffCommission(val[0])}
                        className="flex-1"
                        data-testid="slider-aff-commission"
                      />
                      <Input
                        type="number"
                        value={affCommission}
                        onChange={(e) => setAffCommission(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-aff-commission"
                      />
                    </div>
                  </div>
                </>
              )}

              {type === "dropshipping" && (
                <>
                  <div className="space-y-3">
                    <Label htmlFor="ds-orders">Monthly Orders</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="ds-orders"
                        min={10}
                        max={1000}
                        step={10}
                        value={[dsOrders]}
                        onValueChange={(val) => setDsOrders(val[0])}
                        className="flex-1"
                        data-testid="slider-ds-orders"
                      />
                      <Input
                        type="number"
                        value={dsOrders}
                        onChange={(e) => setDsOrders(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-ds-orders"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="ds-avg">Average Order Value ($)</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="ds-avg"
                        min={10}
                        max={200}
                        step={5}
                        value={[dsAvgOrder]}
                        onValueChange={(val) => setDsAvgOrder(val[0])}
                        className="flex-1"
                        data-testid="slider-ds-avg"
                      />
                      <Input
                        type="number"
                        value={dsAvgOrder}
                        onChange={(e) => setDsAvgOrder(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-ds-avg"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="ds-margin">Profit Margin (%)</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="ds-margin"
                        min={10}
                        max={60}
                        step={5}
                        value={[dsMargin]}
                        onValueChange={(val) => setDsMargin(val[0])}
                        className="flex-1"
                        data-testid="slider-ds-margin"
                      />
                      <Input
                        type="number"
                        value={dsMargin}
                        onChange={(e) => setDsMargin(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-ds-margin"
                      />
                    </div>
                  </div>
                </>
              )}

              {type === "blogging" && (
                <>
                  <div className="space-y-3">
                    <Label htmlFor="blog-visitors">Monthly Pageviews</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="blog-visitors"
                        min={1000}
                        max={500000}
                        step={1000}
                        value={[blogVisitors]}
                        onValueChange={(val) => setBlogVisitors(val[0])}
                        className="flex-1"
                        data-testid="slider-blog-visitors"
                      />
                      <Input
                        type="number"
                        value={blogVisitors}
                        onChange={(e) => setBlogVisitors(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-blog-visitors"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="blog-rpm">RPM ($)</Label>
                    <div className="flex items-center gap-4">
                      <Slider
                        id="blog-rpm"
                        min={1}
                        max={50}
                        step={1}
                        value={[blogRPM]}
                        onValueChange={(val) => setBlogRPM(val[0])}
                        className="flex-1"
                        data-testid="slider-blog-rpm"
                      />
                      <Input
                        type="number"
                        value={blogRPM}
                        onChange={(e) => setBlogRPM(Number(e.target.value))}
                        className="w-32"
                        data-testid="input-blog-rpm"
                      />
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle>Estimated Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="text-6xl font-bold text-primary mb-2" data-testid="text-earnings-result">
                  ${earnings}
                </div>
                <div className="text-xl text-muted-foreground">per month</div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Annual Estimate</span>
                  <span className="font-semibold" data-testid="text-annual-earnings">
                    ${(parseFloat(earnings) * 12).toFixed(2)}
                  </span>
                </div>
                
                {type === "youtube" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Per 1K Views</span>
                      <span className="font-semibold">${ytCPM.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Views</span>
                      <span className="font-semibold">{ytViews.toLocaleString()}</span>
                    </div>
                  </>
                )}
                
                {type === "affiliate" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Expected Conversions</span>
                      <span className="font-semibold">{Math.round(affVisitors * (affConversionRate / 100))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Conversion Rate</span>
                      <span className="font-semibold">{affConversionRate}%</span>
                    </div>
                  </>
                )}
                
                {type === "dropshipping" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Revenue</span>
                      <span className="font-semibold">${(dsOrders * dsAvgOrder).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Profit Margin</span>
                      <span className="font-semibold">{dsMargin}%</span>
                    </div>
                  </>
                )}
                
                {type === "blogging" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Per 1K Views</span>
                      <span className="font-semibold">${blogRPM}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Pageviews</span>
                      <span className="font-semibold">{blogVisitors.toLocaleString()}</span>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground">
                  * These are estimates based on industry averages. Actual earnings vary based on niche, audience, and optimization.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-3xl font-bold mb-6 text-center" data-testid="text-faq-heading">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs[type].map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`}>
                <AccordionTrigger data-testid={`accordion-faq-${idx}`}>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent data-testid={`text-faq-answer-${idx}`}>
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <Footer />
    </div>
  );
}
