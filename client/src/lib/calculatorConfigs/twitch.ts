import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { countries } from "../calculatorData";
import twitchHeaderImg from "@assets/stock_images/twitch_streamer_gami_8669ea30.jpg";

export const twitchConfig: CalculatorConfig = {
  type: "twitch",
  title: "Twitch Earnings Calculator",
  description: "Calculate your potential Twitch income from subscriptions, bits, ads, and donations",
  headerImage: twitchHeaderImg,
  slug: "twitch",
  
  relatedCalculators: [
    {
      name: "YouTube Earnings Calculator",
      href: "/calculators/youtube",
      description: "Calculate long-form YouTube video revenue"
    },
    {
      name: "Newsletter Calculator",
      href: "/calculators/newsletter",
      description: "Estimate newsletter sponsorship income"
    },
    {
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Calculate digital product sales earnings"
    }
  ],
  
  fields: [
    {
      id: "country",
      label: "Primary Audience Country",
      type: "select",
      defaultValue: "United States",
      options: countries.map(c => ({ value: c, label: c })),
      helpText: "Where most viewers are located - affects ad revenue",
    },
    {
      id: "avgViewers",
      label: "Average Viewers",
      type: "slider",
      min: 5,
      max: 1000,
      step: 5,
      defaultValue: 50,
      helpText: "Concurrent viewers during streams (need 75 for Partner)",
    },
    {
      id: "subscribers",
      label: "Paid Subscribers",
      type: "slider",
      min: 0,
      max: 1000,
      step: 5,
      defaultValue: 30,
      helpText: "Number of monthly subscribers (all tiers)",
    },
    {
      id: "tier2Subs",
      label: "Tier 2 Subscribers",
      type: "slider",
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 5,
      helpText: "$9.99/month subs",
    },
    {
      id: "tier3Subs",
      label: "Tier 3 Subscribers",
      type: "slider",
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 2,
      helpText: "$24.99/month subs",
    },
    {
      id: "monthlyBits",
      label: "Monthly Bits",
      type: "slider",
      min: 0,
      max: 50000,
      step: 500,
      defaultValue: 5000,
      helpText: "Total bits cheered per month ($1 = 100 bits)",
    },
    {
      id: "hoursStreamed",
      label: "Monthly Stream Hours",
      type: "slider",
      min: 10,
      max: 200,
      step: 5,
      defaultValue: 80,
      helpText: "Total hours you stream per month",
    },
    {
      id: "partnerStatus",
      label: "Partnership Status",
      type: "select",
      defaultValue: "affiliate",
      options: [
        { value: "affiliate", label: "Affiliate (50/50 split)" },
        { value: "partner", label: "Partner (70/30 split)" },
      ],
      helpText: "Affects subscription revenue share",
    },
  ],

  calculate: (inputs) => {
    // Calculate tier 1 subs (total - tier2 - tier3)
    const tier1Subs = Math.max(0, inputs.subscribers - inputs.tier2Subs - inputs.tier3Subs);
    
    // Revenue share (Affiliate: 50%, Partner: 70%)
    const subShare = inputs.partnerStatus === "partner" ? 0.70 : 0.50;
    
    // Subscription revenue
    const tier1Revenue = tier1Subs * 4.99 * subShare;
    const tier2Revenue = inputs.tier2Subs * 9.99 * subShare;
    const tier3Revenue = inputs.tier3Subs * 24.99 * subShare;
    const subRevenue = tier1Revenue + tier2Revenue + tier3Revenue;
    
    // Bits revenue ($1 per 100 bits, streamer keeps $0.01 per bit)
    const bitsRevenue = inputs.monthlyBits * 0.01;
    
    // Ad revenue (CPM $3-5 for mid-roll ads, varies by country)
    const cpmMultiplier = inputs.country === "United States" ? 4.5 : 
                         inputs.country === "United Kingdom" ? 3.8 :
                         inputs.country === "Canada" ? 3.5 : 2.5;
    const adImpressions = inputs.hoursStreamed * inputs.avgViewers * 3; // ~3 mid-rolls per hour
    const adRevenue = (adImpressions / 1000) * cpmMultiplier;
    
    // Estimated donations (varies widely, conservative estimate)
    const donationsRevenue = inputs.avgViewers * 2; // $2 per avg viewer per month
    
    const monthly = subRevenue + bitsRevenue + adRevenue + donationsRevenue;
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        { label: "Subscription Revenue", value: `$${subRevenue.toFixed(0)}` },
        { label: "Bits Revenue", value: `$${bitsRevenue.toFixed(0)}` },
        { label: "Ad Revenue", value: `$${adRevenue.toFixed(0)}` },
        { label: "Est. Donations", value: `$${donationsRevenue.toFixed(0)}` },
        { label: "Partnership Status", value: inputs.partnerStatus === "partner" ? "Partner (70%)" : "Affiliate (50%)" },
        { label: "Total Subscribers", value: inputs.subscribers },
      ],
    };
  },

  faqs: [
    {
      question: "How much do Twitch streamers make per subscriber?",
      answer: "Affiliates earn 50% of subscription revenue ($2.50 from Tier 1, $5 from Tier 2, $12.50 from Tier 3). Partners earn 70% by default ($3.50, $7, $17.50 respectively). Top partners negotiate up to 90% revenue share.",
    },
    {
      question: "What's the difference between Twitch Affiliate and Partner?",
      answer: "Affiliates need 50 followers, 500 total minutes, 7 days streaming, and 3 average viewers. Partners need 75 average viewers and consistent streaming. Partners get 70/30 sub split, more emote slots, priority support, and access to exclusive features.",
    },
    {
      question: "How much are Twitch bits worth?",
      answer: "Streamers earn $0.01 per bit ($1 per 100 bits). However, viewers pay more than this - 100 bits costs $1.40 for viewers, with Twitch keeping the difference. This encourages creators to promote bit cheering.",
    },
    {
      question: "Can you make a living streaming on Twitch?",
      answer: "Yes, but it's challenging. To earn $3,000/month, you typically need 150+ subscribers or 200+ average viewers. Only top 1% of streamers (75+ average viewers) make significant income. Most successful streamers diversify with sponsorships, donations, and YouTube.",
    },
    {
      question: "How much can you earn from Twitch ads?",
      answer: "Twitch ad revenue is $3-5 CPM for mid-roll ads. With 50 average viewers streaming 80 hours/month running 3 ads per hour, you'd earn roughly $60-100/month from ads. Ad revenue is supplemental, not primary income for most streamers.",
    },
    {
      question: "What's a realistic income goal for new Twitch streamers?",
      answer: "Month 1-3: $0-50 (building audience). Months 4-6: $50-300 (Affiliate status). Months 7-12: $300-1,000 (growing subs). Year 2+: $1,000-5,000+ (if consistent and engaging). Most take 12-18 months to earn $1,000+/month.",
    },
    {
      question: "How can I maximize my Twitch earnings?",
      answer: "Focus on: 1) Streaming consistently 4-5 days/week, 2) Building community through Discord, 3) Promoting subscriber benefits and bits, 4) Running mid-roll ads every 15-20 minutes, 5) Creating engaging content that encourages donations, 6) Diversifying to YouTube and TikTok.",
    },
    {
      question: "Do most Twitch streamers make money?",
      answer: "No. Only about 10% of Twitch streamers make minimum wage or better. The top 1% (Partners with 75+ average viewers) earn the majority of platform revenue. Success requires consistent streaming, engaging personality, and usually 12-24 months of growth.",
    },
  ],

  seoSections: [
    {
      title: "How the Twitch Calculator Works",
      content: "Our calculator estimates earnings from all Twitch revenue streams: subscriptions (Tier 1/2/3), bits, ads, and donations. It accounts for your partnership status (Affiliate 50/50 vs Partner 70/30 split), audience location for ad CPM, and streaming volume to provide accurate monthly income projections.",
    },
    {
      title: "Maximizing Twitch Revenue",
      content: [
        "Stream consistently 4-5 days/week, 3-4 hours per session for algorithm favorability",
        "Push for Partner status (75 avg viewers) to get 70/30 sub split and better features",
        "Run mid-roll ads every 15-20 minutes to maximize ad revenue without annoying viewers",
        "Create subscriber perks: exclusive Discord, emotes, badges, sub-only streams",
        "Promote bits with on-stream alerts, goals, and rewards to encourage cheering",
        "Set up donation alerts through StreamElements or Streamlabs",
        "Network with other streamers for raids and community growth",
        "Diversify income: Sponsorships + YouTube highlights + TikTok clips",
      ],
    },
  ],
};
