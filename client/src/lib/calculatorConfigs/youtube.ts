import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { countries } from "../calculatorData";
import youtubeHeaderImg from "@assets/stock_images/youtube_video_creato_a20236d4.jpg";

export const youtubeConfig: CalculatorConfig = {
  type: "youtube",
  title: "YouTube Earnings Calculator",
  description: "Estimate your potential YouTube ad revenue with country-based CPM rates and expert insights",
  headerImage: youtubeHeaderImg,
  slug: "youtube",
  
  relatedCalculators: [
    {
      name: "YouTube Shorts Calculator",
      href: "/calculators/youtube-shorts",
      description: "Calculate earnings from YouTube Shorts with creator bonuses"
    },
    {
      name: "TikTok Money Calculator",
      href: "/calculators/tiktok",
      description: "Estimate TikTok Creator Fund and sponsorship income"
    },
    {
      name: "Twitch Earnings Calculator",
      href: "/calculators/twitch",
      description: "Calculate streaming income from subs, bits, and donations"
    }
  ],
  
  fields: [
    {
      id: "country",
      label: "Primary Audience Country",
      type: "select",
      defaultValue: "United States",
      options: countries.map(c => ({ value: c, label: c })),
      helpText: "Where most of your views come from - determines CPM rates",
    },
    {
      id: "monthlyViews",
      label: "Monthly Views",
      type: "slider",
      min: 1000,
      max: 10000000,
      step: 1000,
      defaultValue: 100000,
      helpText: "Total video views per month across your channel",
    },
    {
      id: "cpm",
      label: "CPM (Auto-detected)",
      type: "number",
      min: 0.5,
      max: 20,
      step: 0.1,
      defaultValue: 3,
      suffix: "$",
      helpText: "Cost per 1,000 views - auto-set by country, you can override",
    },
    {
      id: "watchTime",
      label: "Avg Watch Time",
      type: "slider",
      min: 10,
      max: 100,
      step: 5,
      defaultValue: 50,
      suffix: "%",
      helpText: "Average percentage of video watched (affects CPM)",
    },
  ],

  calculate: (inputs) => {
    const monthlyViews = Number(inputs.monthlyViews) || 0;
    const cpm = Number(inputs.cpm) || 3;
    const watchTime = Number(inputs.watchTime) || 50;
    
    // YouTube takes 45% of ad revenue, creator gets 55%
    const youtubeRevShare = 0.55;
    
    // Watch time bonus multiplier (better watch time = higher CPM)
    const watchTimeMultiplier = watchTime > 50 ? 1 + ((watchTime - 50) / 100) : 0.8 + (watchTime / 100);
    
    // Calculate base monthly earnings
    const effectiveCPM = cpm * watchTimeMultiplier;
    const monthlyEarnings = (monthlyViews / 1000) * effectiveCPM * youtubeRevShare;
    
    // Calculate RPM safely (guard against division by zero)
    const rpm = monthlyViews > 0 ? monthlyEarnings / (monthlyViews / 1000) : 0;
    
    return {
      monthly: monthlyEarnings,
      annual: monthlyEarnings * 12,
      breakdown: [
        {
          label: "Monthly Views",
          value: monthlyViews.toLocaleString(),
        },
        {
          label: "Base CPM",
          value: `$${cpm.toFixed(2)}`,
        },
        {
          label: "Watch Time Multiplier",
          value: `${watchTimeMultiplier.toFixed(2)}x`,
        },
        {
          label: "Effective CPM",
          value: `$${effectiveCPM.toFixed(2)}`,
        },
        {
          label: "Your Share (55%)",
          value: `$${(effectiveCPM * youtubeRevShare).toFixed(2)} per 1K views`,
        },
        {
          label: "Estimated RPM",
          value: `$${rpm.toFixed(2)}`,
        },
      ],
    };
  },

  faqs: [
    {
      question: "What is a good CPM for YouTube?",
      answer: "CPM varies significantly by country and niche. US/UK/Canada typically see $3-$8 CPM, while developing countries may see $0.50-$2. Finance and tech niches can reach $10-20 CPM, while gaming/entertainment averages $2-5. Your actual earnings depend on viewer location, watch time, and content category.",
    },
    {
      question: "How does YouTube's revenue share work?",
      answer: "YouTube keeps 45% of ad revenue and pays creators 55%. So if an ad generates $10, you receive $5.50. This applies to all monetized views through the YouTube Partner Program. Additional revenue from memberships, Super Chat, and merch shelf have different revenue splits.",
    },
    {
      question: "Why do my actual earnings differ from this calculator?",
      answer: "This calculator provides estimates based on average CPM rates. Your actual earnings vary based on viewer demographics, watch time, ad formats shown, advertiser demand, seasonality (Q4 typically has higher CPMs), and your specific content niche. Use this as a baseline projection.",
    },
    {
      question: "How can I increase my YouTube CPM?",
      answer: "Focus on: 1) Creating longer videos (8-10+ minutes) to enable mid-roll ads, 2) Targeting high-CPM niches (finance, tech, business), 3) Attracting viewers from high-CPM countries, 4) Improving audience retention and watch time, 5) Creating content that attracts premium advertisers, 6) Enabling all ad formats in your monetization settings.",
    },
    {
      question: "How many views do I need to make $1000/month on YouTube?",
      answer: "With an average $3 CPM and YouTube's 55% share, you'd need approximately 600,000 views per month to earn $1,000. However, this varies significantly: at $5 CPM you'd need 360,000 views, while at $1 CPM you'd need 1.8 million views. Focus on increasing both views AND CPM for maximum earnings.",
    },
    {
      question: "What is watch time and why does it matter?",
      answer: "Watch time is the percentage of your video that viewers watch on average. Higher watch time (above 50%) signals quality content to YouTube's algorithm, leading to better recommendations, more views, and higher CPM rates. Videos with 70%+ watch time often see 20-40% higher ad revenue.",
    },
    {
      question: "When can I start monetizing my YouTube channel?",
      answer: "To join the YouTube Partner Program, you need: 1) 1,000 subscribers, 2) 4,000 watch hours in the past 12 months (or 10 million Shorts views in 90 days), 3) Follow YouTube's monetization policies, 4) Have an AdSense account linked. After meeting these requirements, you can apply for monetization.",
    },
    {
      question: "Why does CPM vary by country?",
      answer: "CPM reflects advertiser demand and purchasing power in each country. Advertisers in wealthy countries (US, UK, Canada, Australia) pay more to reach audiences who can afford their products. Countries with lower purchasing power see lower CPMs. Create globally appealing content or specifically target high-CPM regions to maximize earnings.",
    },
  ],

  seoSections: [
    {
      title: "How to Use the YouTube Earnings Calculator",
      content: "Our advanced YouTube earnings calculator helps you estimate your ad revenue with precision. Select your primary audience country to auto-detect CPM rates, enter your monthly views, and adjust watch time percentage. The calculator automatically factors in YouTube's 55/45 revenue split and watch time bonuses to give you accurate projections.",
    },
    {
      title: "Understanding YouTube CPM and RPM",
      content: "CPM (Cost Per Mille) is what advertisers pay per 1,000 views, while RPM (Revenue Per Mille) is what you actually earn per 1,000 views after YouTube's cut. Our calculator shows both metrics and explains how watch time affects your effective CPM. Higher quality content with better retention typically earns 20-40% more than average.",
    },
    {
      title: "Maximizing Your YouTube Revenue",
      content: [
        "Create videos longer than 8 minutes to enable mid-roll ads and increase revenue",
        "Target high-CPM niches like finance, technology, business education, or real estate",
        "Focus on attracting viewers from high-CPM countries (US, UK, Canada, Australia, Germany)",
        "Improve watch time through better hooks, pacing, and audience retention strategies",
        "Enable all ad formats in your monetization settings to maximize fill rate",
        "Post consistently to build momentum and increase monthly view counts",
        "Use keyword research to target topics with high advertiser demand",
        "Analyze your YouTube Analytics to identify which videos generate the highest RPM",
      ],
    },
  ],
};
