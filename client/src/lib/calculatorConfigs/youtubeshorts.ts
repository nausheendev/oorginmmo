import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { countries, countryCPMData } from "../calculatorData";
import youtubeShortsHeaderImg from "@assets/stock_images/youtube_shorts_verti_57f67803.jpg";

export const youtubeShortsConfig: CalculatorConfig = {
  type: "youtubeshorts",
  title: "YouTube Shorts Income Calculator",
  description: "Estimate your potential YouTube Shorts revenue from ads, creator bonuses, and monetization programs",
  headerImage: youtubeShortsHeaderImg,
  slug: "youtube-shorts",
  
  relatedCalculators: [
    {
      name: "YouTube Earnings Calculator",
      href: "/calculators/youtube",
      description: "Estimate long-form YouTube video ad revenue"
    },
    {
      name: "TikTok Money Calculator",
      href: "/calculators/tiktok",
      description: "Calculate TikTok Creator Fund earnings"
    },
    {
      name: "Instagram Money Calculator",
      href: "/calculators/instagram",
      description: "Estimate Instagram Reels and sponsored post income"
    }
  ],
  
  fields: [
    {
      id: "country",
      label: "Primary Audience Country",
      type: "select",
      defaultValue: "United States",
      options: countries.map(c => ({ value: c, label: c })),
      helpText: "Where most of your Shorts views come from - affects ad revenue",
    },
    {
      id: "monthlyViews",
      label: "Monthly Shorts Views",
      type: "slider",
      min: 10000,
      max: 50000000,
      step: 10000,
      defaultValue: 500000,
      helpText: "Total Shorts views per month across your channel",
    },
    {
      id: "engagementRate",
      label: "Engagement Rate",
      type: "slider",
      min: 1,
      max: 20,
      step: 0.5,
      defaultValue: 5,
      suffix: "%",
      helpText: "Average likes, comments, shares per 100 views (affects monetization)",
    },
    {
      id: "subscriberGrowth",
      label: "Monthly New Subscribers",
      type: "slider",
      min: 0,
      max: 50000,
      step: 100,
      defaultValue: 1000,
      helpText: "Subscribers gained from Shorts help qualify for Partner Program",
    },
  ],

  calculate: (inputs) => {
    const country = inputs.country as string || "United States";
    const monthlyViews = Number(inputs.monthlyViews) || 0;
    
    // Always use country-based CPM from dataset (ignore manual input)
    const countryData = countryCPMData[country as keyof typeof countryCPMData];
    const cpm = countryData?.youtubeshorts || 0.05;
    
    const engagementRate = Number(inputs.engagementRate) || 5;
    const subscriberGrowth = Number(inputs.subscriberGrowth) || 0;
    
    // YouTube Shorts revenue split: 45% to creators after music licensing
    const creatorShare = 0.45;
    
    // Engagement bonus multiplier (higher engagement = better performance)
    const engagementMultiplier = engagementRate > 5 ? 1 + ((engagementRate - 5) / 20) : 0.7 + (engagementRate / 10);
    
    // Calculate effective CPM with engagement bonus
    const effectiveCPM = cpm * engagementMultiplier;
    
    // Ad revenue from Shorts
    const monthlyAdRevenue = (monthlyViews / 1000) * effectiveCPM * creatorShare;
    
    // Bonus programs (YouTube Shorts Fund is being phased out, but include estimates)
    const bonusEligible = monthlyViews > 100000;
    const estimatedBonus = bonusEligible ? Math.min(monthlyViews / 10000, 500) : 0;
    
    // Total monthly earnings
    const monthly = monthlyAdRevenue + estimatedBonus;
    
    // RPM calculation (safe guard against division by zero)
    const rpm = monthlyViews > 0 ? (monthly / (monthlyViews / 1000)) : 0;
    
    // Partner Program qualification progress
    const partnerQualified = subscriberGrowth >= 1000;
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        {
          label: "Monthly Views",
          value: monthlyViews.toLocaleString(),
        },
        {
          label: "Base CPM",
          value: `$${cpm.toFixed(3)}`,
        },
        {
          label: "Engagement Multiplier",
          value: `${engagementMultiplier.toFixed(2)}x`,
        },
        {
          label: "Effective CPM",
          value: `$${effectiveCPM.toFixed(3)}`,
        },
        {
          label: "Ad Revenue",
          value: `$${monthlyAdRevenue.toFixed(2)}`,
        },
        {
          label: "Creator Bonuses",
          value: estimatedBonus > 0 ? `$${estimatedBonus.toFixed(2)}` : "$0",
        },
        {
          label: "Estimated RPM",
          value: `$${rpm.toFixed(3)}`,
        },
        {
          label: "Partner Program Status",
          value: partnerQualified ? "Qualified ✓" : `Need ${1000 - subscriberGrowth} subs`,
        },
      ],
    };
  },

  faqs: [
    {
      question: "How much do YouTube Shorts pay per view?",
      answer: "YouTube Shorts typically pay $0.02-$0.10 per 1,000 views (CPM), which is significantly lower than regular YouTube videos. This is because Shorts ads are displayed between videos rather than during playback. Earnings depend on viewer location, with US/UK viewers generating $0.05-$0.15 CPM, while other regions may see $0.01-$0.05 CPM.",
    },
    {
      question: "What is the YouTube Shorts revenue split?",
      answer: "YouTube keeps 55% of Shorts ad revenue and distributes 45% to creators. From the creator's 45%, a portion goes to music licensing if you use licensed music. This differs from regular videos where creators receive 55%. The lower share reflects the different ad format and music licensing costs.",
    },
    {
      question: "How many views do I need to make money from Shorts?",
      answer: "You need to join the YouTube Partner Program first: 1,000 subscribers AND either 4,000 watch hours (regular videos) OR 10 million Shorts views in 90 days. After qualifying, expect to earn $20-$100 per 1 million Shorts views, depending on your audience location and engagement.",
    },
    {
      question: "Why do Shorts pay less than regular YouTube videos?",
      answer: "Shorts have lower CPMs because: 1) Ads run between Shorts, not during them, 2) Shorter watch time means fewer ad impressions, 3) Revenue is pooled and shared among creators, 4) Music licensing costs reduce the creator pool, 5) Shorts are designed for viral reach rather than monetization. Focus on using Shorts to gain subscribers and drive traffic to long-form content.",
    },
    {
      question: "Can I make a living from YouTube Shorts alone?",
      answer: "It's challenging. With 10 million views per month (exceptional performance), you'd earn approximately $500-$1,500. Most successful creators use Shorts to: 1) Build subscribers quickly, 2) Drive traffic to long-form monetized videos, 3) Attract brand deals, 4) Promote products/courses. Treat Shorts as a growth tool rather than primary income source.",
    },
    {
      question: "How can I increase my YouTube Shorts earnings?",
      answer: "Maximize earnings by: 1) Posting 2-3 Shorts daily to increase view volume, 2) Targeting high-CPM countries (US, UK, Canada) with localized content, 3) Using trending sounds and hashtags for viral reach, 4) Creating binge-worthy content that keeps viewers watching more Shorts, 5) Converting Shorts viewers to long-form subscribers, 6) Leveraging Shorts for brand partnerships and product promotion.",
    },
    {
      question: "What's a good engagement rate for YouTube Shorts?",
      answer: "A good engagement rate for Shorts is 5-10% (likes + comments per 100 views). Rates above 10% are excellent and signal viral potential. High engagement improves your Shorts' distribution on the platform and increases the likelihood of appearing in the Shorts feed. Focus on compelling hooks in the first 2 seconds and clear calls-to-action (CTAs) to boost engagement.",
    },
    {
      question: "Should I use copyrighted music in Shorts?",
      answer: "Using popular licensed music can boost views but reduces your revenue share (music licensing takes a cut). For maximum earnings, use YouTube's royalty-free music library or original audio. However, if viral reach is your priority over immediate revenue, trending licensed music can help you gain subscribers faster, which increases long-term earning potential.",
    },
  ],
};
