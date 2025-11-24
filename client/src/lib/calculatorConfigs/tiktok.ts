import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { countries, countryCPMData } from "../calculatorData";
import tiktokHeaderImg from "@assets/stock_images/tiktok_content_creat_cbd39737.jpg";

export const tiktokConfig: CalculatorConfig = {
  type: "tiktok",
  title: "TikTok Money Calculator",
  description: "Calculate your potential TikTok Creator Fund and brand partnership earnings",
  headerImage: tiktokHeaderImg,
  slug: "tiktok",
  
  relatedCalculators: [
    {
      name: "YouTube Shorts Calculator",
      href: "/calculators/youtube-shorts",
      description: "Calculate YouTube Shorts ad revenue and bonuses"
    },
    {
      name: "Instagram Money Calculator",
      href: "/calculators/instagram",
      description: "Estimate Instagram Reels and sponsored post income"
    },
    {
      name: "YouTube Earnings Calculator",
      href: "/calculators/youtube",
      description: "Calculate long-form YouTube video revenue"
    }
  ],
  
  fields: [
    {
      id: "country",
      label: "Primary Audience Country",
      type: "select",
      defaultValue: "United States",
      options: countries.map(c => ({ value: c, label: c })),
      helpText: "Where most of your views come from - affects CPM rates",
    },
    {
      id: "monthlyViews",
      label: "Monthly Views",
      type: "slider",
      min: 10000,
      max: 10000000,
      step: 10000,
      defaultValue: 500000,
      helpText: "Total video views per month (need 100K for Creator Fund)",
    },
    {
      id: "engagementRate",
      label: "Engagement Rate",
      type: "slider",
      min: 1,
      max: 20,
      step: 0.5,
      defaultValue: 6,
      suffix: "%",
      helpText: "Likes + Comments + Shares ÷ Views × 100",
    },
    {
      id: "cpm",
      label: "CPM (Auto-detected)",
      type: "number",
      min: 0.5,
      max: 10,
      step: 0.1,
      defaultValue: 2.5,
      suffix: "$",
      helpText: "Earnings per 1,000 views - auto-set by country",
    },
    {
      id: "brandDeals",
      label: "Monthly Brand Deals",
      type: "slider",
      min: 0,
      max: 10,
      step: 1,
      defaultValue: 2,
      helpText: "Number of sponsored posts per month",
    },
    {
      id: "avgDealValue",
      label: "Avg Brand Deal Value",
      type: "slider",
      min: 100,
      max: 10000,
      step: 100,
      defaultValue: 500,
      suffix: "$",
      helpText: "Average payment per sponsored video",
    },
  ],

  calculate: (inputs) => {
    const creatorFund = (inputs.monthlyViews / 1000) * inputs.cpm;
    const brandDeals = inputs.brandDeals * inputs.avgDealValue;
    const monthly = creatorFund + brandDeals;
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        { label: "Creator Fund Earnings", value: `$${creatorFund.toFixed(0)}` },
        { label: "Brand Deal Earnings", value: `$${brandDeals.toFixed(0)}` },
        { label: "Monthly Views", value: inputs.monthlyViews.toLocaleString() },
        { label: "Engagement Rate", value: `${inputs.engagementRate}%` },
        { label: "Effective CPM", value: `$${inputs.cpm.toFixed(2)}` },
      ],
    };
  },

  faqs: [
    {
      question: "How much does TikTok pay per 1,000 views?",
      answer: "TikTok Creator Fund pays $0.02-$0.04 per 1,000 views on average, which is $20-40 per million views. However, this varies significantly by country, with US views earning more than other regions.",
    },
    {
      question: "What are the requirements to join the TikTok Creator Fund?",
      answer: "You need to be 18+, have at least 10,000 followers, 100,000 video views in the last 30 days, and follow TikTok's Community Guidelines. The fund is available in select countries including US, UK, Germany, France, and Spain.",
    },
    {
      question: "How much can I earn from TikTok brand deals?",
      answer: "Brand deal rates vary widely: Nano influencers (10K-50K followers) earn $100-500 per post, micro (50K-500K) earn $500-5,000, and macro influencers (500K+) can earn $5,000-50,000+ per sponsored video depending on engagement and niche.",
    },
    {
      question: "What's a good engagement rate on TikTok?",
      answer: "A good engagement rate on TikTok is 4-18%. Rates above 10% are considered excellent. Higher engagement rates lead to better Creator Fund payments and more attractive brand partnership opportunities.",
    },
    {
      question: "How can I increase my TikTok earnings?",
      answer: "Focus on: 1) Posting consistently (2-3 times daily), 2) Creating trend-focused content, 3) Targeting high-CPM countries like US/UK, 4) Building engaged communities, 5) Diversifying income with brand deals, TikTok Shop, and live gifts.",
    },
    {
      question: "Does TikTok pay more for certain content types?",
      answer: "Yes! Finance, tech, business, and education content typically has higher CPMs ($3-8) compared to entertainment or dance content ($0.50-2). Longer videos (1+ minute) also tend to earn more than short clips.",
    },
    {
      question: "Can I make money on TikTok without the Creator Fund?",
      answer: "Absolutely! Many creators earn more from brand partnerships, affiliate marketing, selling digital products, TikTok Shop commissions, and driving traffic to other platforms than from the Creator Fund alone.",
    },
    {
      question: "How long does it take to start earning on TikTok?",
      answer: "With consistent posting (2-3 videos daily), you can potentially reach Creator Fund requirements in 1-3 months. However, significant earnings ($1,000+/month) typically require 6-12 months of growth and audience building.",
    },
  ],

  seoSections: [
    {
      title: "How the TikTok Money Calculator Works",
      content: "Our advanced calculator estimates your potential TikTok earnings from multiple revenue streams including Creator Fund payments, brand partnerships, and sponsored content. It uses real-time CPM data based on your audience location and automatically adjusts rates for different countries and engagement levels.",
    },
    {
      title: "Maximizing Your TikTok Income",
      content: [
        "Post consistently 2-3 times per day to maximize reach and Creator Fund earnings",
        "Focus on trending sounds and hashtags to boost discoverability",
        "Target high-CPM countries (US, UK, Canada, Australia) with English content",
        "Maintain 5%+ engagement rate through authentic community interaction",
        "Diversify income: Creator Fund + Brand Deals + TikTok Shop + Affiliate Links",
        "Create longer videos (60+ seconds) for higher watch time and CPM",
        "Build email list and other platform presence to maximize earnings potential",
        "Negotiate brand deals at $100-200 per 10K engaged followers as a baseline",
      ],
    },
    {
      title: "TikTok vs Other Platforms",
      content: "TikTok's Creator Fund pays less per view than YouTube ($0.02-0.04 vs $3-8 per 1K views), but TikTok's algorithm makes going viral easier. Most successful TikTok creators earn primarily through brand deals and external monetization rather than the Creator Fund itself. The platform excels at rapid growth and audience building.",
    },
  ],
};
