import { useState, useEffect } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CalculatorFeedback } from "@/components/CalculatorFeedback";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, TrendingUp, Lightbulb, DollarSign, Globe, Sparkles, ArrowRight } from "lucide-react";
import { 
  generateCalculatorSchema, 
  generateFAQSchema, 
  generateBreadcrumbSchema 
} from "@/lib/schema";
import { 
  countryCPMData, 
  countries, 
  generateAIInsights, 
  formatCurrency, 
  formatNumber, 
  instagramRates, 
  freelanceRates, 
  digitalProductTiers, 
  newsletterRates,
  AIInsight 
} from "@/lib/calculatorData";

export interface CalculatorConfig {
  type: string;
  title: string;
  description: string;
  headerImage: string;
  slug: string;
  fields: CalculatorField[];
  calculate: (inputs: Record<string, any>) => CalculatorResult;
  faqs: FAQ[];
  seoSections?: SEOSection[];
  relatedCalculators?: RelatedCalculator[];
}

export interface RelatedCalculator {
  name: string;
  href: string;
  description: string;
}

export interface CalculatorField {
  id: string;
  label: string;
  type: "slider" | "select" | "number";
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number | string;
  options?: { value: string; label: string }[];
  helpText?: string;
  suffix?: string;
}

export interface CalculatorResult {
  monthly: number;
  annual: number;
  breakdown: { label: string; value: string | number }[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SEOSection {
  title: string;
  content: string | string[];
}

export default function AdvancedCalculator({ config }: { config: CalculatorConfig }) {
  const [inputs, setInputs] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    config.fields.forEach(field => {
      initial[field.id] = field.defaultValue;
    });
    return initial;
  });

  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [result, setResult] = useState<CalculatorResult>({ monthly: 0, annual: 0, breakdown: [] });

  // Auto-detect CPM/RPM based on country selection
  useEffect(() => {
    const country = inputs.country as keyof typeof countryCPMData;
    if (country && countryCPMData[country]) {
      const rates = countryCPMData[country];
      
      // Auto-set CPM/RPM based on calculator type
      if (config.type === "youtube" && !inputs.manualCPM) {
        setInputs(prev => ({ ...prev, cpm: rates.youtube }));
      } else if (config.type === "blogging" && !inputs.manualRPM) {
        setInputs(prev => ({ ...prev, rpm: rates.blog }));
      } else if (config.type === "tiktok" && !inputs.manualCPM) {
        setInputs(prev => ({ ...prev, cpm: rates.tiktok }));
      } else if (config.type === "twitch" && !inputs.manualCPM) {
        setInputs(prev => ({ ...prev, cpm: rates.twitch }));
      }
    }
  }, [inputs.country, config.type]);

  // Calculate results and AI insights whenever inputs change
  useEffect(() => {
    const newResult = config.calculate(inputs);
    setResult(newResult);
    
    const insights = generateAIInsights(config.type, inputs);
    setAiInsights(insights);
  }, [inputs, config]);

  const handleInputChange = (fieldId: string, value: any) => {
    // Reset manual override flags when country changes (allows auto-detection to work again)
    // Only for calculators that use country-based CPM/RPM auto-detection
    if (fieldId === "country") {
      const updates: Record<string, any> = { [fieldId]: value };
      
      // Only reset flags for calculator types that use auto-detection
      if (["youtube", "blogging", "tiktok", "twitch"].includes(config.type)) {
        updates.manualCPM = false;
        updates.manualRPM = false;
      }
      
      setInputs(prev => ({ ...prev, ...updates }));
    }
    // Set manual override flags when user edits CPM/RPM fields
    else if (fieldId === "cpm") {
      setInputs(prev => ({ ...prev, [fieldId]: value, manualCPM: true }));
    } else if (fieldId === "rpm") {
      setInputs(prev => ({ ...prev, [fieldId]: value, manualRPM: true }));
    } else {
      setInputs(prev => ({ ...prev, [fieldId]: value }));
    }
  };

  const renderField = (field: CalculatorField) => {
    const value = inputs[field.id];

    if (field.type === "select") {
      return (
        <div key={field.id} className="space-y-2">
          <Label htmlFor={field.id} className="text-base flex items-center gap-2">
            {field.id === "country" && <Globe className="h-4 w-4" />}
            {field.label}
          </Label>
          <Select value={String(value)} onValueChange={(val) => handleInputChange(field.id, val)}>
            <SelectTrigger className="h-12" data-testid={`select-${field.id}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {field.helpText && (
            <p className="text-sm text-muted-foreground">{field.helpText}</p>
          )}
        </div>
      );
    }

    if (field.type === "number" || field.type === "slider") {
      return (
        <div key={field.id} className="space-y-3">
          <Label htmlFor={field.id} className="text-base">
            {field.label} {field.suffix && <span className="text-muted-foreground">({field.suffix})</span>}
          </Label>
          <div className="flex items-center gap-4">
            {field.type === "slider" && field.min !== undefined && field.max !== undefined && (
              <Slider
                id={field.id}
                min={field.min}
                max={field.max}
                step={field.step || 1}
                value={[Number(value)]}
                onValueChange={(val) => handleInputChange(field.id, val[0])}
                className="flex-1"
                data-testid={`slider-${field.id}`}
              />
            )}
            <Input
              type="number"
              value={value}
              onChange={(e) => handleInputChange(field.id, Number(e.target.value))}
              className="w-32"
              data-testid={`input-${field.id}`}
            />
          </div>
          {field.helpText && (
            <p className="text-sm text-muted-foreground">{field.helpText}</p>
          )}
        </div>
      );
    }

    return null;
  };

  const getInsightIcon = (type: AIInsight["type"]) => {
    switch (type) {
      case "tip":
        return <Lightbulb className="h-4 w-4" />;
      case "warning":
        return <AlertCircle className="h-4 w-4" />;
      case "opportunity":
        return <TrendingUp className="h-4 w-4" />;
    }
  };

  const getInsightColor = (type: AIInsight["type"]) => {
    switch (type) {
      case "tip":
        return "default";
      case "warning":
        return "destructive";
      case "opportunity":
        return "default";
    }
  };

  // Generate schema markup
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Calculators", href: "/calculators" },
    { label: config.title, href: `/calculators/${config.slug}` }
  ];

  const softwareSchema = generateCalculatorSchema(
    config.title,
    config.description,
    `/calculators/${config.slug}`
  );

  const faqSchema = generateFAQSchema(
    config.faqs.map(faq => ({ question: faq.question, answer: faq.answer }))
  );

  const breadcrumbSchema = generateBreadcrumbSchema(
    breadcrumbItems.map(item => ({ name: item.label, url: item.href }))
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Header />

      {/* Breadcrumbs */}
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-4 py-3">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden h-64">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10" />
        <img
          src={config.headerImage}
          alt={config.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" data-testid="text-calculator-title">
              {config.title}
            </h1>
            <p className="text-xl text-white/90" data-testid="text-calculator-description">
              {config.description}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Calculator Inputs
              </CardTitle>
              <CardDescription>
                Adjust values to estimate your potential earnings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {config.fields.map(renderField)}
            </CardContent>
          </Card>

          {/* Results Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Estimated Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="text-6xl font-bold text-primary mb-2" data-testid="text-earnings-result">
                    {formatCurrency(result.monthly)}
                  </div>
                  <div className="text-xl text-muted-foreground">per month</div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Annual Estimate</span>
                    <span className="font-semibold" data-testid="text-annual-earnings">
                      {formatCurrency(result.annual)}
                    </span>
                  </div>
                  
                  {result.breakdown.map((item, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-semibold">
                        {typeof item.value === 'number' ? formatNumber(item.value) : item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    * Estimates based on industry data and AI analysis. Actual results vary by niche, quality, and strategy.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            {aiInsights.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    AI Insights
                  </CardTitle>
                  <CardDescription>Personalized recommendations based on your inputs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {aiInsights.map((insight, idx) => (
                    <div
                      key={idx}
                      className="flex gap-3 p-3 rounded-lg border"
                      data-testid={`insight-${idx}`}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {getInsightIcon(insight.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{insight.message}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* SEO Sections */}
        {config.seoSections && config.seoSections.length > 0 && (
          <div className="max-w-4xl mx-auto mt-16 space-y-8">
            {config.seoSections.map((section, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle>{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  {Array.isArray(section.content) ? (
                    <ul className="space-y-2">
                      {section.content.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">{section.content}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-3xl font-bold mb-6 text-center" data-testid="text-faq-heading">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {config.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`}>
                <AccordionTrigger data-testid={`accordion-faq-${idx}`}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent data-testid={`text-faq-answer-${idx}`}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Related Calculators - Internal Linking */}
        {config.relatedCalculators && config.relatedCalculators.length > 0 && (
          <div className="max-w-4xl mx-auto mt-16">
            <Card>
              <CardHeader>
                <CardTitle>Related Calculators</CardTitle>
                <CardDescription>
                  Explore other calculators to plan your online earning strategy
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {config.relatedCalculators.map((calc, idx) => (
                    <Link 
                      key={idx} 
                      href={calc.href}
                      className="block p-4 rounded-lg border hover-elevate active-elevate-2 cursor-pointer transition-all"
                      data-testid={`link-related-calc-${calc.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{calc.name}</h3>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">{calc.description}</p>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Calculator Feedback */}
        <div className="max-w-4xl mx-auto">
          <CalculatorFeedback calculatorType={config.type} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
