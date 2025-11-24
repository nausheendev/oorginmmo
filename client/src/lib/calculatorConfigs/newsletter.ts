import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import newsletterHeaderImg from "@assets/stock_images/newsletter_email_mar_8c7fbd00.jpg";

export const newsletterConfig: CalculatorConfig = {
  type: "newsletter",
  title: "Newsletter Income Calculator",
  description: "Estimate earnings from newsletter sponsorships, premium subscriptions, and affiliate revenue",
  headerImage: newsletterHeaderImg,
  slug: "newsletter",
  
  relatedCalculators: [
    {
      name: "Blogging Revenue Calculator",
      href: "/calculators/blogging",
      description: "Calculate blog ad and affiliate earnings"
    },
    {
      name: "Affiliate Marketing Calculator",
      href: "/calculators/affiliate",
      description: "Estimate affiliate commission income"
    },
    {
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Calculate digital product sales revenue"
    }
  ],
  
  fields: [
    {
      id: "subscribers",
      label: "Total Subscribers",
      type: "slider",
      min: 100,
      max: 100000,
      step: 100,
      defaultValue: 5000,
      helpText: "Your total newsletter subscriber count",
    },
    {
      id: "openRate",
      label: "Open Rate",
      type: "slider",
      min: 10,
      max: 70,
      step: 5,
      defaultValue: 40,
      suffix: "%",
      helpText: "Percentage of subscribers who open your emails",
    },
    {
      id: "sponsorshipsPerMonth",
      label: "Monthly Sponsorships",
      type: "slider",
      min: 0,
      max: 20,
      step: 1,
      defaultValue: 4,
      helpText: "Number of sponsored newsletters per month",
    },
    {
      id: "cpmRate",
      label: "Sponsorship CPM",
      type: "slider",
      min: 10,
      max: 100,
      step: 5,
      defaultValue: 50,
      suffix: "$",
      helpText: "Cost per 1,000 subscribers for sponsorships",
    },
    {
      id: "premiumTier",
      label: "Premium Subscription",
      type: "select",
      defaultValue: "none",
      options: [
        { value: "none", label: "No Premium Tier" },
        { value: "basic", label: "Basic ($5-10/month)" },
        { value: "premium", label: "Premium ($15-25/month)" },
        { value: "elite", label: "Elite ($50+/month)" },
      ],
      helpText: "Do you offer a paid subscription tier?",
    },
    {
      id: "premiumConversion",
      label: "Premium Conversion Rate",
      type: "slider",
      min: 0,
      max: 10,
      step: 0.5,
      defaultValue: 2,
      suffix: "%",
      helpText: "% of free subscribers who upgrade to premium",
    },
    {
      id: "affiliateRevenue",
      label: "Affiliate Revenue/Sub/Month",
      type: "slider",
      min: 0,
      max: 2,
      step: 0.05,
      defaultValue: 0.15,
      suffix: "$",
      helpText: "Average monthly affiliate earnings per subscriber",
    },
  ],

  calculate: (inputs) => {
    // Sponsorship revenue
    const sponsorshipRevenue = inputs.sponsorshipsPerMonth * (inputs.subscribers / 1000) * inputs.cpmRate;
    
    // Premium subscription revenue
    const premiumPrices = {
      none: 0,
      basic: 7.5,
      premium: 20,
      elite: 75,
    };
    const premiumPrice = premiumPrices[inputs.premiumTier as keyof typeof premiumPrices];
    const premiumSubscribers = inputs.subscribers * (inputs.premiumConversion / 100);
    const premiumRevenue = premiumSubscribers * premiumPrice;
    
    // Affiliate revenue
    const affiliateRevenue = inputs.subscribers * inputs.affiliateRevenue;
    
    const monthly = sponsorshipRevenue + premiumRevenue + affiliateRevenue;
    
    // Calculate effective RPM (Revenue per mille/1000 subscribers)
    const rpm = inputs.subscribers > 0 ? (monthly / inputs.subscribers) * 1000 : 0;
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        { label: "Sponsorship Revenue", value: `$${sponsorshipRevenue.toFixed(0)}` },
        { label: "Premium Subscriptions", value: `$${premiumRevenue.toFixed(0)}` },
        { label: "Affiliate Revenue", value: `$${affiliateRevenue.toFixed(0)}` },
        { label: "Premium Subscribers", value: Math.round(premiumSubscribers).toLocaleString() },
        { label: "Effective RPM", value: `$${rpm.toFixed(2)}` },
        { label: "Open Rate", value: `${inputs.openRate}%` },
      ],
    };
  },

  faqs: [
    {
      question: "How much do newsletter sponsorships pay?",
      answer: "Newsletter sponsorships typically pay $20-100 per 1,000 subscribers (CPM). Newsletters with high engagement (40%+ open rates) and specific niches (tech, finance, B2B) command $50-100 CPM. General interest newsletters earn $20-40 CPM.",
    },
    {
      question: "How many subscribers do I need to get sponsorships?",
      answer: "Most sponsors look for 1,000-5,000+ subscribers before considering sponsorships. However, niche newsletters with engaged audiences can secure deals at 500-1,000 subscribers. Platforms like Swapstack, Paved, and Passionfroot help connect newsletters with sponsors.",
    },
    {
      question: "What's a good newsletter open rate?",
      answer: "A good newsletter open rate is 30-50%. Rates above 40% are excellent and command premium sponsorship rates. Open rates below 20% suggest list quality issues. Focus on subject lines, send timing, and valuable content to improve opens.",
    },
    {
      question: "Should I offer a paid subscription tier?",
      answer: "Yes, if you have 1,000+ engaged subscribers. Paid tiers work best when offering: exclusive content, community access, templates/resources, or early access. Typical conversion rates are 1-5% of free subscribers. Price between $5-50/month depending on value.",
    },
    {
      question: "How do I calculate newsletter RPM?",
      answer: "RPM (Revenue Per Mille) = (Total Monthly Revenue / Total Subscribers) × 1,000. For example, if you earn $2,500/month with 5,000 subscribers: ($2,500 / 5,000) × 1,000 = $500 RPM. This metric helps compare monetization across different newsletter sizes.",
    },
    {
      question: "Can I make money with affiliate links in newsletters?",
      answer: "Yes! Successful newsletters earn $0.10-0.50 per subscriber monthly from affiliate links. Key strategies: 1) Only promote products you genuinely use, 2) Provide context and honest reviews, 3) Use trackable links, 4) Don't oversaturate (1-2 affiliate links per newsletter).",
    },
    {
      question: "What's the best newsletter monetization strategy?",
      answer: "Diversify income streams: 1) Sponsorships for consistent revenue (start at 1,000 subs), 2) Premium tier for superfans (5-10% conversion), 3) Affiliate links integrated naturally (10-15% of content), 4) Digital products/courses for high-value followers. Don't rely on just one source.",
    },
    {
      question: "How long does it take to monetize a newsletter?",
      answer: "Timeline: Months 1-3: Build to 500-1,000 subscribers. Months 4-6: First sponsorships ($200-500/month). Months 7-12: Grow to 5,000 subs, earn $1,000-2,000/month. Year 2+: 10,000+ subs, $3,000-10,000/month possible with diversified income. Consistency is key.",
    },
  ],

  seoSections: [
    {
      title: "Newsletter Monetization Methods",
      content: "Our calculator estimates revenue from three primary sources: sponsorships (brands pay $20-100 per 1,000 subscribers), premium subscriptions (1-5% of readers pay $5-50/month for exclusive content), and affiliate revenue ($0.10-0.50 per subscriber monthly). The most successful newsletters combine all three streams for stable, growing income.",
    },
    {
      title: "Growing Newsletter Revenue",
      content: [
        "Grow to 1,000 subscribers before pursuing sponsorships (use Swapstack, Paved, Passionfroot)",
        "Maintain 40%+ open rate through valuable content and optimized subject lines",
        "Launch paid tier at 1,000-2,000 subscribers with exclusive content or community access",
        "Price premium at $10-25/month, targeting 2-5% conversion rate",
        "Integrate 1-2 affiliate links per issue, only for products you genuinely recommend",
        "Bundle annual subscriptions at 20% discount to improve cash flow",
        "Create sponsor media kit showcasing demographics, open rates, and past campaigns",
        "Diversify: Sponsorships (40%) + Premium (40%) + Affiliates (20%) for stable income",
      ],
    },
  ],
};
