import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { countries } from "../calculatorData";
import affiliateHeaderImg from "@assets/stock_images/affiliate_marketing__5fdc9059.jpg";

export const affiliateConfig: CalculatorConfig = {
  type: "affiliate",
  title: "Affiliate Marketing Calculator",
  description: "Calculate your potential affiliate commissions with conversion optimization insights",
  headerImage: affiliateHeaderImg,
  slug: "affiliate",
  
  relatedCalculators: [
    {
      name: "Blogging Revenue Calculator",
      href: "/calculators/blogging",
      description: "Calculate blog earnings with ad and affiliate income"
    },
    {
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Estimate earnings from selling digital products"
    },
    {
      name: "Newsletter Calculator",
      href: "/calculators/newsletter",
      description: "Calculate newsletter sponsorship and premium revenue"
    }
  ],
  
  fields: [
    {
      id: "country",
      label: "Primary Traffic Country",
      type: "select",
      defaultValue: "United States",
      options: countries.map(c => ({ value: c, label: c })),
      helpText: "Where most of your traffic comes from (affects traffic quality)",
    },
    {
      id: "monthlyTraffic",
      label: "Monthly Website Traffic",
      type: "slider",
      min: 100,
      max: 1000000,
      step: 100,
      defaultValue: 10000,
      helpText: "Total monthly visitors to your site or landing pages",
    },
    {
      id: "conversionRate",
      label: "Conversion Rate",
      type: "slider",
      min: 0.1,
      max: 10,
      step: 0.1,
      defaultValue: 2,
      suffix: "%",
      helpText: "Percentage of visitors who click your affiliate links and buy",
    },
    {
      id: "avgCommission",
      label: "Average Commission",
      type: "slider",
      min: 5,
      max: 500,
      step: 5,
      defaultValue: 50,
      suffix: "$",
      helpText: "Average commission you earn per sale",
    },
    {
      id: "clickRate",
      label: "Click-Through Rate",
      type: "slider",
      min: 1,
      max: 20,
      step: 0.5,
      defaultValue: 5,
      suffix: "%",
      helpText: "Percentage of visitors who click your affiliate links",
    },
  ],

  calculate: (inputs) => {
    const traffic = Number(inputs.monthlyTraffic) || 0;
    const conversionRate = Number(inputs.conversionRate) / 100 || 0.02;
    const avgCommission = Number(inputs.avgCommission) || 50;
    const clickRate = Number(inputs.clickRate) / 100 || 0.05;
    
    // Calculate total clicks
    const monthlyClicks = traffic * clickRate;
    
    // Calculate sales from clicks
    const monthlySales = monthlyClicks * conversionRate;
    
    // Calculate monthly earnings
    const monthlyEarnings = monthlySales * avgCommission;
    
    // Calculate potential with improved CTR (10%)
    const improvedCTR = 0.10;
    const potentialClicks = traffic * improvedCTR;
    const potentialSales = potentialClicks * conversionRate;
    const potentialEarnings = potentialSales * avgCommission;
    
    // Calculate EPC safely (guard against division by zero)
    const epc = monthlyClicks > 0 ? monthlyEarnings / monthlyClicks : 0;
    
    return {
      monthly: monthlyEarnings,
      annual: monthlyEarnings * 12,
      breakdown: [
        {
          label: "Monthly Traffic",
          value: traffic.toLocaleString(),
        },
        {
          label: "Affiliate Link Clicks",
          value: Math.round(monthlyClicks).toLocaleString(),
        },
        {
          label: "Estimated Sales",
          value: Math.round(monthlySales).toLocaleString(),
        },
        {
          label: "Avg Commission",
          value: `$${avgCommission.toFixed(2)}`,
        },
        {
          label: "EPC (Earnings per Click)",
          value: `$${epc.toFixed(2)}`,
        },
        {
          label: "Potential with 10% CTR",
          value: `$${potentialEarnings.toFixed(2)}/mo`,
        },
      ],
    };
  },

  faqs: [
    {
      question: "What is a good conversion rate for affiliate marketing?",
      answer: "Average affiliate conversion rates range from 1% to 5%. High-performing campaigns can achieve 10%+ conversions. Your rate depends on traffic quality, product-market fit, trust with your audience, and how well you pre-sell the product. Focus on warm traffic and relevant products for better conversions.",
    },
    {
      question: "How can I increase my affiliate click-through rate?",
      answer: "Improve CTR by: 1) Placing affiliate links naturally within valuable content, 2) Using compelling call-to-actions, 3) Adding product comparison tables, 4) Creating detailed reviews with pros/cons, 5) Using visual elements like buttons and banners, 6) Recommending products you've actually used and trust.",
    },
    {
      question: "What are the best affiliate programs for beginners?",
      answer: "Top beginner-friendly programs include: Amazon Associates (3-10% commissions, any product), ShareASale (thousands of merchants, 5-50% commissions), ClickBank (digital products, 50-75% commissions), CJ Affiliate (major brands, varies), and Impact (quality brands, competitive rates). Start with products you already know and use.",
    },
    {
      question: "How much traffic do I need to make $1000/month with affiliates?",
      answer: "With a $50 average commission and 2% conversion rate, you'd need about 20,000 monthly visitors (at 5% CTR). However, this varies widely: high-ticket items ($200+ commission) require less traffic, while low-commission products need more. Focus on conversion optimization as much as traffic growth.",
    },
    {
      question: "Should I focus on high-ticket or low-ticket affiliate products?",
      answer: "Both work well but require different strategies. High-ticket ($100-500+ commission) needs fewer sales but requires building more trust through email sequences and detailed content. Low-ticket ($10-50) is easier to sell but needs higher traffic. Most successful affiliates promote a mix of both.",
    },
    {
      question: "How do I disclose affiliate links properly?",
      answer: "FTC requires clear disclosure before affiliate links. Use statements like 'This post contains affiliate links, meaning I earn a commission if you purchase through my link at no extra cost to you.' Place disclosures at the top of posts, before links, and make them noticeable. Transparency builds trust and is legally required.",
    },
    {
      question: "What's the difference between EPC and conversion rate?",
      answer: "EPC (Earnings Per Click) is the average revenue per affiliate link click, calculated as total earnings ÷ total clicks. Conversion rate is the percentage of clicks that result in sales. High EPC indicates profitable campaigns even with lower traffic. Track both metrics to optimize performance.",
    },
    {
      question: "How long does it take to see affiliate income?",
      answer: "Most beginners see their first commissions within 3-6 months of consistent content creation and promotion. Significant income ($500-1000/month) typically takes 6-12 months as you build traffic, authority, and optimize conversions. Focus on creating valuable content and building an email list for faster results.",
    },
  ],

  seoSections: [
    {
      title: "How to Use the Affiliate Marketing Calculator",
      content: "This calculator helps you project affiliate earnings based on your traffic, click-through rate, and conversion rate. Enter your monthly visitors and estimate how many click your affiliate links (typically 3-8%). Then set your expected conversion rate (1-3% for most niches) and average commission to see realistic revenue projections.",
    },
    {
      title: "Understanding Affiliate Metrics",
      content: "Key metrics include: CTR (Click-Through Rate) - percentage of visitors who click affiliate links, Conversion Rate - percentage of clicks that become sales, EPC (Earnings Per Click) - average revenue per click, and Commission Rate - your percentage of each sale. Monitor all four to identify optimization opportunities.",
    },
    {
      title: "Tips to Maximize Affiliate Revenue",
      content: [
        "Create in-depth product reviews and comparison articles targeting buyer keywords",
        "Build an email list to promote affiliate products to warm traffic",
        "Focus on high-intent keywords like 'best', 'review', 'vs', 'alternative'",
        "Test different placements - in-content links typically convert better than sidebar banners",
        "Create resource pages and 'tools I use' pages with multiple affiliate links",
        "Use link cloaking and tracking tools to monitor which links perform best",
        "Promote products you've actually used to create authentic, trustworthy content",
        "Optimize for mobile users as 60%+ of traffic comes from mobile devices",
        "Join multiple affiliate networks to maximize commission opportunities",
      ],
    },
  ],
};
