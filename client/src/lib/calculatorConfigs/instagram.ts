import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { instagramRates } from "../calculatorData";
import instagramHeaderImg from "@assets/stock_images/instagram_influencer_1b77c44d.jpg";

export const instagramConfig: CalculatorConfig = {
  type: "instagram",
  title: "Instagram Money Calculator",
  description: "Estimate your Instagram sponsored post and story earnings potential",
  headerImage: instagramHeaderImg,
  slug: "instagram",
  
  relatedCalculators: [
    {
      name: "TikTok Money Calculator",
      href: "/calculators/tiktok",
      description: "Calculate TikTok Creator Fund and brand deals"
    },
    {
      name: "YouTube Shorts Calculator",
      href: "/calculators/youtube-shorts",
      description: "Estimate YouTube Shorts revenue and bonuses"
    },
    {
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Calculate earnings from selling digital products"
    }
  ],
  
  fields: [
    {
      id: "followers",
      label: "Follower Count",
      type: "slider",
      min: 1000,
      max: 1000000,
      step: 1000,
      defaultValue: 50000,
      helpText: "Your current number of Instagram followers",
    },
    {
      id: "engagementRate",
      label: "Engagement Rate",
      type: "slider",
      min: 0.5,
      max: 15,
      step: 0.5,
      defaultValue: 3.5,
      suffix: "%",
      helpText: "(Likes + Comments) ÷ Followers × 100",
    },
    {
      id: "monthlyPosts",
      label: "Sponsored Posts/Month",
      type: "slider",
      min: 0,
      max: 20,
      step: 1,
      defaultValue: 4,
      helpText: "Number of sponsored feed posts per month",
    },
    {
      id: "monthlyStories",
      label: "Sponsored Stories/Month",
      type: "slider",
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 8,
      helpText: "Number of sponsored story posts per month",
    },
    {
      id: "niche",
      label: "Content Niche",
      type: "select",
      defaultValue: "lifestyle",
      options: [
        { value: "fashion", label: "Fashion & Beauty" },
        { value: "fitness", label: "Fitness & Health" },
        { value: "lifestyle", label: "Lifestyle" },
        { value: "food", label: "Food & Cooking" },
        { value: "travel", label: "Travel" },
        { value: "tech", label: "Tech & Gadgets" },
        { value: "business", label: "Business & Finance" },
        { value: "parenting", label: "Parenting & Family" },
      ],
      helpText: "Your primary content category",
    },
  ],

  calculate: (inputs) => {
    // Determine tier based on followers
    let tier: keyof typeof instagramRates = "nano";
    if (inputs.followers >= 1000000) tier = "celebrity";
    else if (inputs.followers >= 500000) tier = "mega";
    else if (inputs.followers >= 100000) tier = "macro";
    else if (inputs.followers >= 50000) tier = "mid";
    else if (inputs.followers >= 10000) tier = "micro";

    const baseRates = instagramRates[tier];
    
    // Adjust for engagement rate (higher engagement = higher rates)
    const engagementMultiplier = Math.max(0.5, Math.min(2, inputs.engagementRate / 3.5));
    
    // Adjust for niche (some niches pay more)
    const nicheMultipliers: Record<string, number> = {
      fashion: 1.3,
      fitness: 1.2,
      lifestyle: 1.0,
      food: 1.1,
      travel: 1.4,
      tech: 1.5,
      business: 1.6,
      parenting: 1.2,
    };
    const nicheMultiplier = nicheMultipliers[inputs.niche] || 1.0;
    
    const postRate = baseRates.postRate * engagementMultiplier * nicheMultiplier;
    const storyRate = baseRates.storyRate * engagementMultiplier * nicheMultiplier;
    
    const postEarnings = inputs.monthlyPosts * postRate;
    const storyEarnings = inputs.monthlyStories * storyRate;
    const monthly = postEarnings + storyEarnings;
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        { label: "Influencer Tier", value: tier.charAt(0).toUpperCase() + tier.slice(1) },
        { label: "Post Earnings", value: `$${postEarnings.toFixed(0)}` },
        { label: "Story Earnings", value: `$${storyEarnings.toFixed(0)}` },
        { label: "Per Post Rate", value: `$${postRate.toFixed(0)}` },
        { label: "Per Story Rate", value: `$${storyRate.toFixed(0)}` },
        { label: "Engagement Rate", value: `${inputs.engagementRate}%` },
      ],
    };
  },

  faqs: [
    {
      question: "How much do Instagram influencers make per post?",
      answer: "Instagram earnings vary by follower count: Nano (1K-10K) earn $100-500, Micro (10K-50K) earn $500-2K, Mid-tier (50K-100K) earn $2K-5K, Macro (100K-500K) earn $5K-15K, and Mega influencers (500K+) can earn $15K-50K+ per sponsored post.",
    },
    {
      question: "What's a good engagement rate on Instagram?",
      answer: "A good Instagram engagement rate is 1-5%. Rates above 3% are considered very good, and above 6% are excellent. Micro-influencers (10K-100K) typically have the highest engagement rates (3-10%) compared to larger accounts.",
    },
    {
      question: "How many followers do I need to start making money on Instagram?",
      answer: "You can start earning with as few as 1,000 engaged followers. Nano-influencers (1K-10K followers) can secure brand deals worth $100-500 per post, especially in specific niches. However, consistent income typically begins around 10,000 followers.",
    },
    {
      question: "Which Instagram niches pay the most?",
      answer: "The highest-paying niches are: Business/Finance (1.5-2x average), Tech/Gadgets (1.4-1.8x), Travel (1.3-1.5x), and Fashion/Beauty (1.2-1.4x). Luxury lifestyle and celebrity niches command premium rates but are harder to break into.",
    },
    {
      question: "How do I calculate my Instagram engagement rate?",
      answer: "Engagement Rate = (Likes + Comments) ÷ Followers × 100. For example, if you have 10,000 followers and get 350 likes and 50 comments per post, your engagement rate is (350+50)/10,000 × 100 = 4%.",
    },
    {
      question: "Should I charge more for Reels vs regular posts?",
      answer: "Yes! Instagram Reels typically command 1.5-2x higher rates than feed posts due to higher reach and engagement. Many influencers charge $1,500-3,000 for a Reel if they normally charge $1,000 for a feed post.",
    },
    {
      question: "How can I increase my Instagram earnings?",
      answer: "Focus on: 1) Growing engaged followers (not fake/bot followers), 2) Posting Reels consistently for higher reach, 3) Maintaining 3%+ engagement rate, 4) Building a media kit showcasing results, 5) Joining influencer marketplaces like AspireIQ or Upfluence, 6) Diversifying income with affiliate links and products.",
    },
    {
      question: "What's the difference between sponsored posts and stories?",
      answer: "Sponsored posts stay on your feed permanently and typically cost more ($500-5,000+). Sponsored stories disappear after 24 hours and cost less ($200-2,000). Many brands request both as part of a package deal for maximum visibility.",
    },
  ],

  seoSections: [
    {
      title: "How Our Instagram Money Calculator Works",
      content: "Our calculator analyzes your follower count, engagement rate, and niche to estimate realistic sponsored post and story earnings. It considers industry benchmarks, engagement multipliers, and niche-specific pricing to provide accurate income projections for Instagram influencers and content creators.",
    },
    {
      title: "Instagram Monetization Strategies",
      content: [
        "Build to 10,000+ followers to access swipe-up links and consistent sponsorships",
        "Maintain 3-6% engagement rate through authentic community interaction",
        "Create media kit showcasing demographics, reach, and past campaign results",
        "Join influencer marketplaces: AspireIQ, Upfluence, Grin, Creator.co",
        "Price posts at $100 per 10K followers as baseline, adjust for engagement and niche",
        "Package deals: Combine posts + stories + Reels for higher total value",
        "Diversify: Sponsored content + Affiliate links + Digital products + Coaching",
        "Focus on Reels - they get 20-30x more reach than regular posts",
      ],
    },
  ],
};
