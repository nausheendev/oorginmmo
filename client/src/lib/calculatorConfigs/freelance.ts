import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import { freelanceRates } from "../calculatorData";
import freelanceHeaderImg from "@assets/stock_images/freelancer_working_o_f2fa0783.jpg";

const skills = Object.keys(freelanceRates);

export const freelanceConfig: CalculatorConfig = {
  type: "freelance",
  title: "Freelance Rate Calculator",
  description: "Calculate your optimal hourly and project rates based on skill, experience, and market data",
  headerImage: freelanceHeaderImg,
  slug: "freelance",
  
  relatedCalculators: [
    {
      name: "DropServicing Calculator",
      href: "/calculators/dropservicing",
      description: "Calculate profits from reselling outsourced services"
    },
    {
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Estimate earnings from digital product sales"
    },
    {
      name: "Blogging Revenue Calculator",
      href: "/calculators/blogging",
      description: "Calculate blog monetization earnings"
    }
  ],
  
  fields: [
    {
      id: "skill",
      label: "Your Skill/Service",
      type: "select",
      defaultValue: skills[0],
      options: skills.map(s => ({ value: s, label: s })),
      helpText: "Your primary freelance service or expertise",
    },
    {
      id: "experienceLevel",
      label: "Experience Level",
      type: "select",
      defaultValue: "intermediate",
      options: [
        { value: "beginner", label: "Beginner (0-2 years)" },
        { value: "intermediate", label: "Intermediate (2-5 years)" },
        { value: "advanced", label: "Advanced (5-10 years)" },
        { value: "expert", label: "Expert (10+ years)" },
      ],
      helpText: "Your years of experience in this field",
    },
    {
      id: "hoursPerWeek",
      label: "Billable Hours/Week",
      type: "slider",
      min: 5,
      max: 40,
      step: 5,
      defaultValue: 30,
      helpText: "Hours you can bill to clients (not total work time)",
    },
    {
      id: "rate",
      label: "Your Hourly Rate",
      type: "slider",
      min: 10,
      max: 300,
      step: 5,
      defaultValue: 50,
      suffix: "$/hr",
      helpText: "Your current or target hourly rate",
    },
    {
      id: "utilizationRate",
      label: "Utilization Rate",
      type: "slider",
      min: 50,
      max: 100,
      step: 5,
      defaultValue: 80,
      suffix: "%",
      helpText: "% of available hours actually billed to clients",
    },
    {
      id: "valueBasedMultiplier",
      label: "Value-Based Pricing",
      type: "slider",
      min: 1,
      max: 3,
      step: 0.1,
      defaultValue: 1.0,
      suffix: "x",
      helpText: "Charge based on value delivered (1x = hourly, 2-3x = high value)",
    },
  ],

  calculate: (inputs) => {
    // Get market rate for skill and experience
    const skillRates = freelanceRates[inputs.skill as keyof typeof freelanceRates];
    const marketRate = skillRates?.[inputs.experienceLevel as keyof typeof skillRates] || 50;
    
    // Calculate weekly and monthly earnings
    const weeksPerMonth = 4.33;
    const effectiveHoursPerWeek = inputs.hoursPerWeek * (inputs.utilizationRate / 100);
    const weeklyEarnings = effectiveHoursPerWeek * inputs.rate * inputs.valueBasedMultiplier;
    const monthly = weeklyEarnings * weeksPerMonth;
    
    // Suggested project rates
    const smallProjectRate = inputs.rate * 10 * inputs.valueBasedMultiplier;
    const mediumProjectRate = inputs.rate * 40 * inputs.valueBasedMultiplier;
    const largeProjectRate = inputs.rate * 160 * inputs.valueBasedMultiplier;
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        { label: "Market Rate (Reference)", value: `$${marketRate}/hr` },
        { label: "Your Effective Rate", value: `$${(inputs.rate * inputs.valueBasedMultiplier).toFixed(0)}/hr` },
        { label: "Billable Hours/Week", value: effectiveHoursPerWeek.toFixed(1) },
        { label: "Small Project (10-15hr)", value: `$${smallProjectRate.toFixed(0)}` },
        { label: "Medium Project (40-60hr)", value: `$${mediumProjectRate.toFixed(0)}` },
        { label: "Large Project (160+hr)", value: `$${largeProjectRate.toFixed(0)}` },
      ],
    };
  },

  faqs: [
    {
      question: "How do I calculate my freelance hourly rate?",
      answer: "Start with your desired annual income, add 30% for taxes and benefits, then divide by billable hours (typically 1,000-1,400/year). For example, if you want $60K/year: ($60,000 + $18,000) / 1,200 hours = $65/hour. Then adjust based on market rates and experience.",
    },
    {
      question: "What's the difference between hourly and project-based pricing?",
      answer: "Hourly billing trades time for money, limiting income to hours worked. Project-based pricing charges for value delivered, allowing you to earn more by working efficiently. Most successful freelancers use project rates 1.5-3x higher than their effective hourly rate.",
    },
    {
      question: "How much should I charge as a beginner freelancer?",
      answer: "Beginners typically charge $15-35/hour depending on skill. Start lower to build portfolio and reviews, then increase rates by 20-30% every 3-6 months. By year 2, you should be at $40-80/hour. Don't undersell - even beginners provide value.",
    },
    {
      question: "What's a utilization rate and why does it matter?",
      answer: "Utilization rate is the percentage of your available time you actually bill to clients. If you work 40 hours/week but only bill 30, your utilization is 75%. Account for admin, marketing, and unpaid work. 70-80% utilization is realistic for most freelancers.",
    },
    {
      question: "Should I charge the same rate for all clients?",
      answer: "Not necessarily. Charge premium rates (1.5-2x) for rush jobs, complex projects, or difficult clients. Offer slight discounts for retainer agreements or long-term contracts. Adjust based on client budget, project value, and your expertise level.",
    },
    {
      question: "How do I know if my rates are too low?",
      answer: "Signs your rates are too low: 1) Every prospect accepts without negotiation, 2) You're fully booked but struggling financially, 3) You're working 50+ hours/week, 4) Your rates haven't increased in 12+ months. Test 20-30% increases - you'll be surprised how often they're accepted.",
    },
    {
      question: "What's value-based pricing and when should I use it?",
      answer: "Value-based pricing charges based on the value you create, not time spent. If you design a website that brings a client $100K in revenue, you might charge $10-15K regardless of hours. Use it for: strategy, design, marketing, and business outcomes. Avoid for commoditized work.",
    },
    {
      question: "How can I increase my freelance income without working more hours?",
      answer: "1) Raise rates by 20-30% (most effective), 2) Switch to value-based project pricing, 3) Specialize in high-paying niches, 4) Focus on retainer clients for consistent income, 5) Create productized services with fixed pricing, 6) Reduce low-value admin tasks.",
    },
  ],

  seoSections: [
    {
      title: "How to Price Your Freelance Services",
      content: "Our calculator helps you determine competitive rates by analyzing your skill, experience level, and market benchmarks. It accounts for utilization rate (the reality that not all hours are billable), value-based pricing multipliers, and provides project-based pricing suggestions for different project sizes.",
    },
    {
      title: "Freelance Pricing Strategies",
      content: [
        "Start with market research: check Upwork, Fiverr, Glassdoor for your skill + location",
        "Calculate your minimum viable rate: (Desired income + 30% taxes) / 1,200 billable hours",
        "Account for utilization: If you work 40hr/wk, realistically bill 25-30hr/wk (65-75%)",
        "Increase rates 20-30% every 6-12 months as you gain experience and testimonials",
        "Use value-based pricing for strategy, consulting, and outcome-focused work",
        "Charge rush fees: +50% for same-day, +30% for 48-hour turnaround",
        "Offer retainer discounts: 10-15% off for 3-6 month commitments with guaranteed hours",
        "Package services: Bundle related services for 20-40% higher total project value",
      ],
    },
    {
      title: "Freelance Rate Benchmarks by Skill",
      content: "Beginner rates (0-2 years): Writing $15-30/hr, Design $20-40/hr, Web Dev $25-50/hr, Marketing $20-35/hr. Intermediate (2-5 years): Writing $35-60/hr, Design $45-80/hr, Web Dev $60-100/hr, Marketing $40-75/hr. Advanced (5-10 years): Writing $75-120/hr, Design $85-150/hr, Web Dev $120-180/hr, Marketing $80-140/hr. Expert (10+ years): Can command $150-300+/hr depending on specialization and client budgets.",
    },
  ],
};
