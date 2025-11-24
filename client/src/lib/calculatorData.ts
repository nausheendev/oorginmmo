// Country-based CPM/RPM data for different platforms
export const countryCPMData = {
  // Tier 1 countries (High CPM)
  "United States": { youtube: 7, youtubeshorts: 0.10, blog: 18, tiktok: 5, twitch: 4.5 },
  "Canada": { youtube: 6, youtubeshorts: 0.09, blog: 15, tiktok: 4.2, twitch: 4 },
  "United Kingdom": { youtube: 5.5, youtubeshorts: 0.08, blog: 14, tiktok: 4, twitch: 3.8 },
  "Australia": { youtube: 6.5, youtubeshorts: 0.09, blog: 16, tiktok: 4.5, twitch: 4.2 },
  "Germany": { youtube: 5, youtubeshorts: 0.075, blog: 13, tiktok: 3.8, twitch: 3.5 },
  "Norway": { youtube: 6, youtubeshorts: 0.09, blog: 15, tiktok: 4.2, twitch: 4 },
  "Switzerland": { youtube: 6.5, youtubeshorts: 0.10, blog: 16, tiktok: 4.5, twitch: 4.2 },
  "Netherlands": { youtube: 5.2, youtubeshorts: 0.08, blog: 13, tiktok: 3.9, twitch: 3.6 },
  
  // Tier 2 countries (Medium CPM)
  "France": { youtube: 4, youtubeshorts: 0.06, blog: 10, tiktok: 3, twitch: 2.8 },
  "Spain": { youtube: 3.5, youtubeshorts: 0.05, blog: 9, tiktok: 2.7, twitch: 2.5 },
  "Italy": { youtube: 3.5, youtubeshorts: 0.05, blog: 9, tiktok: 2.7, twitch: 2.5 },
  "Japan": { youtube: 4.5, youtubeshorts: 0.07, blog: 11, tiktok: 3.5, twitch: 3.2 },
  "South Korea": { youtube: 4, youtubeshorts: 0.06, blog: 10, tiktok: 3.2, twitch: 3 },
  "Singapore": { youtube: 4.5, youtubeshorts: 0.07, blog: 11, tiktok: 3.5, twitch: 3.2 },
  "UAE": { youtube: 4.2, youtubeshorts: 0.065, blog: 10.5, tiktok: 3.3, twitch: 3.1 },
  
  // Tier 3 countries (Lower CPM)
  "Brazil": { youtube: 2, youtubeshorts: 0.03, blog: 5, tiktok: 1.5, twitch: 1.4 },
  "Mexico": { youtube: 2.2, youtubeshorts: 0.035, blog: 5.5, tiktok: 1.7, twitch: 1.6 },
  "India": { youtube: 1, youtubeshorts: 0.015, blog: 3, tiktok: 0.8, twitch: 0.7 },
  "Pakistan": { youtube: 0.8, youtubeshorts: 0.012, blog: 2.5, tiktok: 0.6, twitch: 0.5 },
  "Philippines": { youtube: 1.5, youtubeshorts: 0.025, blog: 4, tiktok: 1.2, twitch: 1 },
  "Indonesia": { youtube: 1.2, youtubeshorts: 0.02, blog: 3.5, tiktok: 1, twitch: 0.9 },
  "Thailand": { youtube: 1.8, youtubeshorts: 0.03, blog: 4.5, tiktok: 1.4, twitch: 1.3 },
  "Vietnam": { youtube: 1.5, youtubeshorts: 0.025, blog: 4, tiktok: 1.2, twitch: 1.1 },
  "Nigeria": { youtube: 1, youtubeshorts: 0.015, blog: 3, tiktok: 0.8, twitch: 0.7 },
  "South Africa": { youtube: 2, youtubeshorts: 0.03, blog: 5, tiktok: 1.5, twitch: 1.4 },
  
  // Mixed/Worldwide average
  "Worldwide": { youtube: 3, youtubeshorts: 0.05, blog: 8, tiktok: 2.5, twitch: 2.3 },
};

export const countries = Object.keys(countryCPMData);

// Instagram engagement rate to earnings multiplier by follower count
export const instagramRates = {
  nano: { min: 1000, max: 10000, postRate: 100, storyRate: 50 },
  micro: { min: 10000, max: 50000, postRate: 500, storyRate: 200 },
  mid: { min: 50000, max: 100000, postRate: 1500, storyRate: 600 },
  macro: { min: 100000, max: 500000, postRate: 5000, storyRate: 2000 },
  mega: { min: 500000, max: 1000000, postRate: 15000, storyRate: 6000 },
  celebrity: { min: 1000000, max: 10000000, postRate: 50000, storyRate: 20000 },
};

// Freelance rates by skill and experience (hourly in USD)
export const freelanceRates = {
  "Writing & Translation": {
    beginner: 15,
    intermediate: 35,
    advanced: 75,
    expert: 150,
  },
  "Graphic Design": {
    beginner: 20,
    intermediate: 45,
    advanced: 85,
    expert: 175,
  },
  "Web Development": {
    beginner: 25,
    intermediate: 60,
    advanced: 120,
    expert: 200,
  },
  "Video Editing": {
    beginner: 20,
    intermediate: 50,
    advanced: 100,
    expert: 180,
  },
  "Social Media Marketing": {
    beginner: 20,
    intermediate: 40,
    advanced: 80,
    expert: 150,
  },
  "SEO & Digital Marketing": {
    beginner: 25,
    intermediate: 50,
    advanced: 100,
    expert: 175,
  },
  "Mobile App Development": {
    beginner: 30,
    intermediate: 70,
    advanced: 140,
    expert: 225,
  },
  "Data Science & AI": {
    beginner: 35,
    intermediate: 80,
    advanced: 150,
    expert: 250,
  },
  "Consulting": {
    beginner: 40,
    intermediate: 90,
    advanced: 180,
    expert: 300,
  },
};

// Digital product pricing tiers
export const digitalProductTiers = {
  ebook: { low: 9, mid: 19, high: 49 },
  course: { low: 49, mid: 149, high: 497 },
  template: { low: 19, mid: 49, high: 99 },
  software: { low: 29, mid: 79, high: 199 },
  membership: { low: 19, mid: 49, high: 99 },
};

// Newsletter monetization rates
export const newsletterRates = {
  sponsorship: {
    small: 0.05, // $0.05 per subscriber per sponsored post
    medium: 0.15,
    large: 0.30,
  },
  affiliate: {
    perSubscriber: 0.10, // monthly affiliate revenue per subscriber
  },
  premium: {
    conversionRate: 0.05, // 5% of free subscribers convert to paid
  },
};

// AI Insights Generator
export interface AIInsight {
  type: "tip" | "warning" | "opportunity";
  message: string;
}

export function generateAIInsights(
  calculatorType: string,
  inputs: Record<string, any>
): AIInsight[] {
  const insights: AIInsight[] = [];

  switch (calculatorType) {
    case "youtube":
      if (inputs.cpm < 2) {
        insights.push({
          type: "warning",
          message: "Your CPM is below average. Consider targeting US/UK audiences or finance/tech niches for higher rates.",
        });
      }
      if (inputs.views > 100000) {
        insights.push({
          type: "opportunity",
          message: "With 100K+ views, you qualify for YouTube's Partner Plus program. Consider diversifying with memberships and Super Thanks.",
        });
      }
      insights.push({
        type: "tip",
        message: "Increase watch time beyond 50% to boost CPM by 20-40%.",
      });
      break;

    case "tiktok":
      if (inputs.views < 100000) {
        insights.push({
          type: "tip",
          message: "Focus on consistent posting (2-3 times daily) to reach the Creator Fund threshold faster.",
        });
      }
      if (inputs.engagementRate > 5) {
        insights.push({
          type: "opportunity",
          message: "Your high engagement rate makes you perfect for brand partnerships. Reach out to brands in your niche.",
        });
      }
      break;

    case "instagram":
      const tier = getInstagramTier(inputs.followers);
      if (tier === "micro" || tier === "mid") {
        insights.push({
          type: "opportunity",
          message: "Micro and mid-tier influencers often have the highest engagement rates and brand partnership ROI.",
        });
      }
      if (inputs.engagementRate < 3) {
        insights.push({
          type: "warning",
          message: "Engagement rate below 3% may limit sponsorship opportunities. Focus on authentic content and community building.",
        });
      }
      break;

    case "twitch":
      if (inputs.subscribers < 50) {
        insights.push({
          type: "tip",
          message: "Stream consistently 3-5 times per week to build a subscriber base faster.",
        });
      }
      if (inputs.avgViewers > 75) {
        insights.push({
          type: "opportunity",
          message: "You qualify for Twitch Partner! Apply now for better revenue share (70/30) and more monetization features.",
        });
      }
      break;

    case "freelance":
      const skillRates = inputs.skill && freelanceRates[inputs.skill as keyof typeof freelanceRates];
      if (skillRates && inputs.rate < skillRates.intermediate) {
        insights.push({
          type: "tip",
          message: "Your rate is below market average. Build a strong portfolio and increase rates by 20-30% every 6 months.",
        });
      }
      insights.push({
        type: "opportunity",
        message: "Consider packaging services into fixed-price projects for 30-50% higher effective hourly rates.",
      });
      break;

    case "newsletter":
      if (inputs.subscribers > 1000 && inputs.sponsorships === 0) {
        insights.push({
          type: "opportunity",
          message: "With 1000+ subscribers, you can start securing sponsorships. Join platforms like Paved or Swapstack.",
        });
      }
      if (inputs.openRate > 40) {
        insights.push({
          type: "tip",
          message: "Your open rate is excellent! This gives you strong leverage when negotiating sponsorship rates.",
        });
      }
      break;

    case "digitalproduct":
      if (inputs.price < 20) {
        insights.push({
          type: "warning",
          message: "Low prices can signal low value. Consider bundling or adding bonuses to justify $47-97 price point.",
        });
      }
      if (inputs.traffic > 5000 && inputs.conversionRate < 2) {
        insights.push({
          type: "opportunity",
          message: "High traffic but low conversion? Improve sales copy, add testimonials, and create urgency with limited-time offers.",
        });
      }
      break;
  }

  return insights;
}

function getInstagramTier(followers: number): string {
  if (followers >= 1000000) return "celebrity";
  if (followers >= 500000) return "mega";
  if (followers >= 100000) return "macro";
  if (followers >= 50000) return "mid";
  if (followers >= 10000) return "micro";
  return "nano";
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
