import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import digitalProductHeaderImg from "@assets/stock_images/digital_product_onli_94d1e1ed.jpg";

export const digitalProductConfig: CalculatorConfig = {
  type: "digitalproduct",
  title: "Digital Product Profit Calculator",
  description: "Calculate potential revenue from selling ebooks, courses, templates, and digital downloads",
  headerImage: digitalProductHeaderImg,
  slug: "digital-product",
  
  relatedCalculators: [
    {
      name: "Affiliate Marketing Calculator",
      href: "/calculators/affiliate",
      description: "Calculate affiliate commission earnings"
    },
    {
      name: "Newsletter Calculator",
      href: "/calculators/newsletter",
      description: "Estimate newsletter monetization income"
    },
    {
      name: "Blogging Revenue Calculator",
      href: "/calculators/blogging",
      description: "Calculate blog ad and affiliate revenue"
    }
  ],
  
  fields: [
    {
      id: "productType",
      label: "Product Type",
      type: "select",
      defaultValue: "course",
      options: [
        { value: "ebook", label: "eBook / PDF Guide" },
        { value: "course", label: "Online Course" },
        { value: "template", label: "Templates / Toolkit" },
        { value: "software", label: "Software / App" },
        { value: "membership", label: "Membership / Community" },
      ],
      helpText: "Type of digital product you're selling",
    },
    {
      id: "price",
      label: "Product Price",
      type: "slider",
      min: 5,
      max: 500,
      step: 5,
      defaultValue: 49,
      suffix: "$",
      helpText: "One-time purchase price or monthly subscription",
    },
    {
      id: "monthlyTraffic",
      label: "Monthly Website Traffic",
      type: "slider",
      min: 100,
      max: 50000,
      step: 100,
      defaultValue: 3000,
      helpText: "Monthly visitors to your sales page",
    },
    {
      id: "conversionRate",
      label: "Conversion Rate",
      type: "slider",
      min: 0.5,
      max: 10,
      step: 0.5,
      defaultValue: 2,
      suffix: "%",
      helpText: "% of visitors who purchase",
    },
    {
      id: "monthlyCosts",
      label: "Monthly Costs",
      type: "slider",
      min: 0,
      max: 500,
      step: 10,
      defaultValue: 50,
      suffix: "$",
      helpText: "Hosting, email, payment processing, ads",
    },
    {
      id: "refundRate",
      label: "Refund Rate",
      type: "slider",
      min: 0,
      max: 20,
      step: 1,
      defaultValue: 5,
      suffix: "%",
      helpText: "% of customers who request refunds",
    },
  ],

  calculate: (inputs) => {
    // Calculate sales
    const visitors = inputs.monthlyTraffic;
    const conversions = visitors * (inputs.conversionRate / 100);
    const grossRevenue = conversions * inputs.price;
    
    // Account for refunds
    const refunds = grossRevenue * (inputs.refundRate / 100);
    const netRevenue = grossRevenue - refunds;
    
    // Calculate profit
    const monthly = netRevenue - inputs.monthlyCosts;
    
    // Calculate margins safely (guard against division by zero)
    const profitMargin = netRevenue > 0 ? (monthly / netRevenue) * 100 : 0;
    
    // Lifetime value projections
    const ltv = inputs.productType === "membership" 
      ? inputs.price * 6 // Average 6 month retention
      : inputs.price;
    
    // Format safe percentage
    const formatSafePercent = (num: number) => {
      if (!isFinite(num)) return "N/A";
      return `${num.toFixed(1)}%`;
    };
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        { label: "Monthly Sales", value: Math.round(conversions).toLocaleString() },
        { label: "Gross Revenue", value: `$${grossRevenue.toFixed(0)}` },
        { label: "After Refunds", value: `$${netRevenue.toFixed(0)}` },
        { label: "Monthly Costs", value: `$${inputs.monthlyCosts}` },
        { label: "Profit Margin", value: formatSafePercent(profitMargin) },
        { label: "Customer LTV", value: `$${ltv.toFixed(0)}` },
      ],
    };
  },

  faqs: [
    {
      question: "What's a good conversion rate for digital products?",
      answer: "Average conversion rates for digital products: Landing pages 1-3%, Sales pages with warm traffic 3-5%, Webinar funnels 20-40%, Email campaigns to subscribers 1-5%. Optimized funnels with testimonials and urgency can achieve 5-10% conversion rates.",
    },
    {
      question: "How much should I charge for my digital product?",
      answer: "Pricing guidelines: eBooks $9-49, Templates $19-99, Mini-courses $49-149, Full courses $149-997, Software/Tools $29-199/month, Memberships $19-99/month. Price based on transformation value, not time invested. Test prices - often you can charge 2-3x more than you think.",
    },
    {
      question: "What's a realistic refund rate for digital products?",
      answer: "Typical refund rates: eBooks 3-8%, Courses 5-15%, Software 5-10%, Memberships 10-20% (first month). Lower refunds by: setting clear expectations, offering previews, providing excellent onboarding, and delivering immediate value. 30-60 day guarantees are standard.",
    },
    {
      question: "How much traffic do I need to make $5,000/month?",
      answer: "With a $49 product and 2% conversion: you need 5,100 monthly visitors. With $149 product at 2%: 1,700 visitors. With $297 product at 3%: 560 visitors. Higher prices + better conversion = less traffic needed. Focus on qualified traffic over volume.",
    },
    {
      question: "What are typical costs for selling digital products?",
      answer: "Monthly costs: Email marketing $20-100 (Convertkit, Mailchimp), Payment processing 2.9% + $0.30 per sale, Hosting $10-50, Course platform $39-199 (Teachable, Kajabi), Ads $200-2,000+. Budget $100-500/month minimum for professional setup.",
    },
    {
      question: "Which digital product is most profitable?",
      answer: "Highest profit margins: Online courses (90-95%), Memberships (85-90%), eBooks (95%), Templates (90%). However, courses and memberships generate the most absolute revenue due to higher prices and lifetime value. Start with a $47-97 product to validate market.",
    },
    {
      question: "How can I increase my digital product sales?",
      answer: "1) Improve conversion rate: Add testimonials, create urgency, offer bonuses. 2) Increase traffic: SEO, content marketing, paid ads, partnerships. 3) Raise prices: Test 20-50% increases. 4) Upsell: Offer premium or bundle versions. 5) Build email list: Launch sequences convert 10-20%.",
    },
    {
      question: "Is passive income from digital products realistic?",
      answer: "Yes, but requires upfront work. After creating product and sales funnel (100-200 hours), you can earn passively through SEO and evergreen ads. However, most successful creators actively promote, update content, and engage customers. Expect 5-10 hours/week maintenance for 'passive' income.",
    },
  ],

  seoSections: [
    {
      title: "Digital Product Business Model",
      content: "Digital products offer 85-95% profit margins once created, with minimal ongoing costs (hosting, email, payment processing). Success requires: valuable content, strong sales copy, effective marketing funnel, and consistent traffic generation. The calculator accounts for refunds, costs, and conversion rates to project realistic profit.",
    },
    {
      title: "Launching a Profitable Digital Product",
      content: [
        "Validate demand: Survey audience, pre-sell to 10-20 customers before full creation",
        "Create minimum viable product (MVP): Launch with core value, improve based on feedback",
        "Build email list: Offer free lead magnet, warm up subscribers with value before selling",
        "Optimize sales page: Clear headline, testimonials, benefits-focused copy, strong CTA",
        "Price for value: Don't undercharge - $47-97 sweet spot for first product",
        "Set up automated funnel: Email sequence, thank you page, onboarding automation",
        "Drive traffic: SEO content, Pinterest, YouTube, paid ads, partnerships, webinars",
        "Iterate and scale: Collect feedback, improve product, add upsells, create bundles",
      ],
    },
  ],
};
