import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import dropshippingHeaderImg from "@assets/stock_images/dropshipping_ecommer_d1275baa.jpg";

export const dropshippingConfig: CalculatorConfig = {
  type: "dropshipping",
  title: "Dropshipping Profit Calculator",
  description: "Estimate profit margins and monthly earnings for your dropshipping store",
  headerImage: dropshippingHeaderImg,
  slug: "dropshipping",
  
  relatedCalculators: [
    {
      name: "DropServicing Calculator",
      href: "/calculators/dropservicing",
      description: "Calculate service reselling profits"
    },
    {
      name: "Affiliate Marketing Calculator",
      href: "/calculators/affiliate",
      description: "Estimate affiliate commission earnings"
    },
    {
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Calculate digital product revenue"
    }
  ],
  
  fields: [
    {
      id: "sellingPrice",
      label: "Average Selling Price",
      type: "slider",
      min: 10,
      max: 500,
      step: 5,
      defaultValue: 50,
      suffix: "$",
      helpText: "Average price you sell products for",
    },
    {
      id: "productCost",
      label: "Product Cost",
      type: "slider",
      min: 5,
      max: 250,
      step: 5,
      defaultValue: 20,
      suffix: "$",
      helpText: "Cost to purchase product from supplier (including shipping)",
    },
    {
      id: "monthlyOrders",
      label: "Monthly Orders",
      type: "slider",
      min: 10,
      max: 1000,
      step: 10,
      defaultValue: 100,
      helpText: "Number of orders you expect to fulfill per month",
    },
    {
      id: "adSpend",
      label: "Monthly Ad Spend",
      type: "slider",
      min: 100,
      max: 10000,
      step: 100,
      defaultValue: 1500,
      suffix: "$",
      helpText: "Total monthly budget for Facebook/Instagram/TikTok ads",
    },
    {
      id: "otherCosts",
      label: "Other Monthly Costs",
      type: "slider",
      min: 50,
      max: 2000,
      step: 50,
      defaultValue: 300,
      suffix: "$",
      helpText: "Platform fees, apps, email marketing, etc.",
    },
  ],

  calculate: (inputs) => {
    const sellingPrice = Number(inputs.sellingPrice) || 50;
    const productCost = Number(inputs.productCost) || 20;
    const monthlyOrders = Number(inputs.monthlyOrders) || 100;
    const adSpend = Number(inputs.adSpend) || 1500;
    const otherCosts = Number(inputs.otherCosts) || 300;
    
    // Calculate revenue and costs
    const monthlyRevenue = sellingPrice * monthlyOrders;
    const totalProductCost = productCost * monthlyOrders;
    const totalMonthlyCosts = totalProductCost + adSpend + otherCosts;
    
    // Calculate profit
    const monthlyProfit = monthlyRevenue - totalMonthlyCosts;
    
    // Guard against division by zero
    const profitMargin = monthlyRevenue > 0 ? (monthlyProfit / monthlyRevenue) * 100 : 0;
    
    // Calculate breakeven orders
    const fixedCosts = adSpend + otherCosts;
    const profitPerOrder = sellingPrice - productCost;
    const breakEvenOrders = profitPerOrder > 0 ? Math.ceil(fixedCosts / profitPerOrder) : 0;
    
    // Format values safely
    const formatSafeNumber = (num: number) => {
      if (!isFinite(num)) return "N/A";
      return num.toLocaleString();
    };
    
    const formatSafePercent = (num: number) => {
      if (!isFinite(num)) return "N/A";
      return `${num.toFixed(1)}%`;
    };
    
    return {
      monthly: monthlyProfit,
      annual: monthlyProfit * 12,
      breakdown: [
        {
          label: "Monthly Revenue",
          value: `$${monthlyRevenue.toLocaleString()}`,
        },
        {
          label: "Product Costs",
          value: `$${totalProductCost.toLocaleString()}`,
        },
        {
          label: "Marketing Costs",
          value: `$${adSpend.toLocaleString()}`,
        },
        {
          label: "Other Costs",
          value: `$${otherCosts.toLocaleString()}`,
        },
        {
          label: "Profit Margin",
          value: formatSafePercent(profitMargin),
        },
        {
          label: "Break-Even Orders",
          value: formatSafeNumber(breakEvenOrders),
        },
      ],
    };
  },

  faqs: [
    {
      question: "What is a good profit margin for dropshipping?",
      answer: "Healthy dropshipping profit margins range from 15-30% after all expenses. Beginners often start at 10-15% while learning, while experienced stores optimize to 25-40%. Product-dependent niches like jewelry can achieve 50%+ margins. Focus on increasing prices and reducing costs rather than volume alone.",
    },
    {
      question: "How much should I budget for Facebook ads?",
      answer: "Start with $10-20/day ($300-600/month) to test products and gather data. Scale to $50-100/day ($1,500-3,000/month) for proven winners. Successful stores typically spend 20-30% of revenue on ads. Track ROAS (Return on Ad Spend) - aim for 2.5x+ to be profitable after all costs.",
    },
    {
      question: "What are typical monthly costs for a dropshipping store?",
      answer: "Essential costs include: Shopify ($29-299/month), apps and plugins ($50-200/month), domain and email ($20-30/month), ad spend ($500-5000/month), and transaction fees (2-3% of sales). Total monthly overhead typically ranges from $600-1,500 before ad spend, which varies by scale.",
    },
    {
      question: "How long does it take to become profitable with dropshipping?",
      answer: "Most successful dropshippers become profitable within 3-6 months of consistent testing and optimization. The first 1-2 months focus on finding winning products, the next 2-3 months on scaling ads and improving conversion rates. Budget for at least $2,000-3,000 in initial investment and testing costs.",
    },
    {
      question: "What is the average order value for dropshipping?",
      answer: "Average order values (AOV) vary by niche: Fashion/accessories $30-60, Home & garden $40-80, Electronics $50-150, Jewelry $40-100. Higher AOV products allow for more ad spend per customer. Use upsells, bundles, and cross-sells to increase AOV by 20-40%.",
    },
    {
      question: "Should I focus on cheap or expensive products?",
      answer: "Products in the $30-70 range offer the best balance - high enough for good profit margins but low enough for impulse purchases. Avoid sub-$20 products (thin margins after ads) and $100+ products (require more trust and longer sales cycles). Test multiple price points to find your sweet spot.",
    },
    {
      question: "What's a realistic profit for a beginner dropshipping store?",
      answer: "Realistic first-year milestones: $0-500/month profit in months 1-3 (learning phase), $500-2,000/month in months 4-6 (first winners), $2,000-5,000/month in months 7-12 (scaled winners). Top performers can reach $10,000+/month within 12 months, but this requires significant ad spend, testing, and optimization.",
    },
    {
      question: "How do I price my dropshipping products?",
      answer: "Use the 3x rule: Sell price should be 3x your product cost (including shipping). For a $15 product, sell at $45. This covers your product cost (33%), ad spend (30-40%), platform fees (5%), and leaves 15-25% profit. Test pricing - sometimes higher prices with better marketing convert better than competing on price.",
    },
  ],

  seoSections: [
    {
      title: "How to Use the Dropshipping Calculator",
      content: "This calculator helps you project profitability for your dropshipping business. Enter your average selling price and product costs, estimate monthly order volume, and factor in advertising spend and platform fees. The calculator shows your profit margins, break-even point, and annual earnings potential to help you make informed business decisions.",
    },
    {
      title: "Understanding Dropshipping Costs",
      content: "Dropshipping costs include: Product cost (typically 20-40% of selling price), shipping fees (built into product cost or charged separately), payment processing (2-3%), platform fees ($29-299/month), app subscriptions ($50-200/month), and marketing costs (20-40% of revenue). Track all expenses to maintain healthy profit margins.",
    },
    {
      title: "Maximizing Dropshipping Profits",
      content: [
        "Test multiple products to find 2-3 winners with proven ROAS above 2.5x",
        "Optimize product pages with high-quality images, compelling copy, and social proof",
        "Negotiate better rates with suppliers once you prove consistent volume",
        "Use email marketing and retargeting to increase customer lifetime value",
        "Implement upsells and cross-sells to increase average order value by 30-50%",
        "Focus on branded products or unique bundles to reduce competition",
        "Target niche audiences instead of competing in saturated mass markets",
        "Build a brand with custom packaging and follow-up emails for repeat purchases",
        "Track metrics daily: conversion rate, AOV, CAC, ROAS, and profit margins",
        "Scale winning ad campaigns gradually (20-30% daily increase) to maintain profitability",
      ],
    },
  ],
};
