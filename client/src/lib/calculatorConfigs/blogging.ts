import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { countries } from "../calculatorData";
import bloggingHeaderImg from "@assets/stock_images/blogger_writing_arti_fb5ebe51.jpg";

export const bloggingConfig: CalculatorConfig = {
  type: "blogging",
  title: "Blogging Revenue Calculator",
  description: "Project your blog earnings with country-based RPM and monetization strategies",
  headerImage: bloggingHeaderImg,
  slug: "blogging",
  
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
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Calculate earnings from selling digital products"
    }
  ],
  
  fields: [
    {
      id: "country",
      label: "Primary Audience Country",
      type: "select",
      defaultValue: "United States",
      options: countries.map(c => ({ value: c, label: c })),
      helpText: "Where most of your readers are from - affects RPM rates",
    },
    {
      id: "monthlyPageviews",
      label: "Monthly Pageviews",
      type: "slider",
      min: 1000,
      max: 5000000,
      step: 1000,
      defaultValue: 50000,
      helpText: "Total page views per month (not unique visitors)",
    },
    {
      id: "rpm",
      label: "RPM (Auto-detected)",
      type: "number",
      min: 1,
      max: 50,
      step: 0.5,
      defaultValue: 10,
      suffix: "$",
      helpText: "Revenue per 1,000 pageviews - auto-set by country",
    },
    {
      id: "affiliateIncome",
      label: "Monthly Affiliate Income",
      type: "slider",
      min: 0,
      max: 10000,
      step: 100,
      defaultValue: 500,
      suffix: "$",
      helpText: "Additional income from affiliate links and partnerships",
    },
  ],

  calculate: (inputs) => {
    const pageviews = Number(inputs.monthlyPageviews) || 0;
    const rpm = Number(inputs.rpm) || 10;
    const affiliateIncome = Number(inputs.affiliateIncome) || 0;
    
    // Calculate ad revenue
    const adRevenue = (pageviews / 1000) * rpm;
    
    // Total monthly earnings
    const monthlyEarnings = adRevenue + affiliateIncome;
    
    // Calculate potential with optimized RPM (25% increase)
    const optimizedRPM = rpm * 1.25;
    const potentialAdRevenue = (pageviews / 1000) * optimizedRPM;
    const potentialMonthly = potentialAdRevenue + affiliateIncome;
    
    // Calculate revenue mix safely (guard against division by zero)
    const adPercent = monthlyEarnings > 0 ? ((adRevenue / monthlyEarnings) * 100).toFixed(0) : "0";
    const affiliatePercent = monthlyEarnings > 0 ? ((affiliateIncome / monthlyEarnings) * 100).toFixed(0) : "0";
    
    return {
      monthly: monthlyEarnings,
      annual: monthlyEarnings * 12,
      breakdown: [
        {
          label: "Monthly Pageviews",
          value: pageviews.toLocaleString(),
        },
        {
          label: "Current RPM",
          value: `$${rpm.toFixed(2)}`,
        },
        {
          label: "Ad Revenue",
          value: `$${adRevenue.toFixed(2)}`,
        },
        {
          label: "Affiliate Income",
          value: `$${affiliateIncome.toFixed(2)}`,
        },
        {
          label: "Revenue Mix",
          value: `${adPercent}% ads / ${affiliatePercent}% affiliate`,
        },
        {
          label: "Potential with Optimized RPM",
          value: `$${potentialMonthly.toFixed(2)}/mo`,
        },
      ],
    };
  },

  faqs: [
    {
      question: "What is a good RPM for a blog?",
      answer: "Average blog RPM ranges from $5-15, though this varies widely by niche and traffic source. Finance, technology, and business blogs can achieve $15-30 RPM, while lifestyle and entertainment blogs average $3-8 RPM. Higher RPM comes from premium niches, direct traffic, and engaged audiences from wealthy countries.",
    },
    {
      question: "Which ad network pays the best for blogs?",
      answer: "AdThrive and Mediavine (requiring 50K+ sessions/month) offer $15-25 RPM. Ezoic (10K+ pageviews) provides $8-15 RPM. Google AdSense is beginner-friendly but offers lower rates ($3-8 RPM). Premium networks require traffic thresholds but significantly increase earnings per visitor.",
    },
    {
      question: "How much traffic do I need to make $1000/month from blogging?",
      answer: "With a $10 RPM from ads alone, you need 100,000 pageviews per month to earn $1,000. However, combining ads with affiliate marketing can reduce this to 50,000 pageviews. Focus on high-RPM niches and multiple monetization streams to reach income goals with less traffic.",
    },
    {
      question: "Should I focus on ads or affiliate marketing for my blog?",
      answer: "Most profitable blogs use both. Ads provide passive income from all pageviews, while affiliates can earn $50-500 per sale. Start with ads when you hit 10K+ monthly pageviews, then add relevant affiliate links in product reviews and comparison posts. Mature blogs typically earn 40% from ads, 60% from affiliates.",
    },
    {
      question: "How can I increase my blog's RPM?",
      answer: "Increase RPM by: 1) Targeting high-value niches (finance, SaaS, business), 2) Improving site speed and user experience, 3) Creating longer-form content (1500+ words) with more ad placements, 4) Attracting traffic from wealthy countries, 5) Using premium ad networks, 6) Increasing mobile optimization.",
    },
    {
      question: "What's the difference between RPM and CPM?",
      answer: "RPM (Revenue Per Mille) is total earnings per 1,000 pageviews including all revenue sources. CPM (Cost Per Mille) is what advertisers pay per 1,000 ad impressions. Your RPM is typically 30-50% of CPM due to ad network revenue share and not all pageviews showing ads.",
    },
    {
      question: "How long does it take to monetize a blog?",
      answer: "Most blogs need 6-12 months to reach minimum ad network requirements (10,000+ monthly pageviews). Significant income ($1,000+/month) typically takes 12-24 months of consistent publishing (2-4 posts/week). Focus on SEO, evergreen content, and building email lists to accelerate growth.",
    },
    {
      question: "What are the best blog niches for high RPM?",
      answer: "Top RPM niches include: Personal Finance & Investing ($15-30 RPM), SaaS & Business Tools ($15-25 RPM), Insurance & Legal ($20-35 RPM), Web Hosting & Tech ($12-20 RPM), Real Estate ($15-25 RPM). These niches have high advertiser competition and valuable customer lifetime value.",
    },
  ],

  seoSections: [
    {
      title: "How to Use the Blogging Revenue Calculator",
      content: "Our blogging calculator estimates your earnings from both ad revenue and affiliate marketing. Select your primary audience country to auto-detect RPM rates, enter your monthly pageviews, and add any affiliate income. The calculator shows your total revenue potential and opportunities to increase earnings through RPM optimization.",
    },
    {
      title: "Understanding Blog RPM",
      content: "RPM (Revenue Per Mille) represents total earnings per 1,000 pageviews from all sources. It varies by niche, traffic quality, ad placements, and audience location. High-performing blogs in premium niches can achieve $20-30 RPM, while general lifestyle blogs average $5-10 RPM. Track your RPM monthly to identify trends and optimization opportunities.",
    },
    {
      title: "Strategies to Increase Blog Revenue",
      content: [
        "Apply to premium ad networks (Mediavine, AdThrive) once you meet traffic requirements",
        "Target high-RPM keywords in finance, technology, insurance, and B2B niches",
        "Optimize ad placements with in-content ads and sticky sidebar units",
        "Improve site speed to reduce bounce rate and increase pages per session",
        "Create longer-form content (2000+ words) to justify more ad placements",
        "Build an email list to drive repeat traffic and promote affiliate products",
        "Focus on SEO and organic traffic for higher RPM than social media traffic",
        "Add affiliate links in product reviews, comparison posts, and resource pages",
        "Target countries with high purchasing power (US, UK, Canada, Australia)",
        "Use Ezoic or AdSense for beginners, then graduate to premium networks",
      ],
    },
  ],
};
