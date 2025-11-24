import { CalculatorConfig } from "@/pages/AdvancedCalculator";
import dropservicingHeaderImg from "@assets/stock_images/freelancer_working_o_f2fa0783.jpg";

export const dropservicingConfig: CalculatorConfig = {
  type: "dropservicing",
  title: "DropServicing Calculator",
  description: "Calculate profit margins from reselling services with outsourced fulfillment",
  headerImage: dropservicingHeaderImg,
  slug: "dropservicing",
  
  relatedCalculators: [
    {
      name: "Freelance Rate Calculator",
      href: "/calculators/freelance",
      description: "Calculate optimal freelance hourly rates"
    },
    {
      name: "Dropshipping Calculator",
      href: "/calculators/dropshipping",
      description: "Estimate dropshipping store profits"
    },
    {
      name: "Digital Product Calculator",
      href: "/calculators/digital-product",
      description: "Calculate digital product earnings"
    }
  ],
  
  fields: [
    {
      id: "serviceType",
      label: "Service Type",
      type: "select",
      defaultValue: "webdesign",
      options: [
        { value: "webdesign", label: "Web Design" },
        { value: "logodesign", label: "Logo & Graphic Design" },
        { value: "videoediting", label: "Video Editing" },
        { value: "copywriting", label: "Copywriting & Content" },
        { value: "seo", label: "SEO Services" },
        { value: "socialmedia", label: "Social Media Management" },
        { value: "voiceover", label: "Voiceover & Audio" },
        { value: "webdev", label: "Web Development" },
      ],
      helpText: "Type of service you're reselling",
    },
    {
      id: "monthlyClients",
      label: "Monthly Clients",
      type: "slider",
      min: 1,
      max: 30,
      step: 1,
      defaultValue: 5,
      helpText: "Number of clients you close per month",
    },
    {
      id: "avgProjectValue",
      label: "Avg Project Value (You Charge)",
      type: "slider",
      min: 100,
      max: 10000,
      step: 100,
      defaultValue: 1500,
      suffix: "$",
      helpText: "What you charge clients for the service",
    },
    {
      id: "outsourcingCost",
      label: "Outsourcing Cost",
      type: "slider",
      min: 50,
      max: 5000,
      step: 50,
      defaultValue: 500,
      suffix: "$",
      helpText: "What you pay freelancers/agencies to deliver",
    },
    {
      id: "operatingCosts",
      label: "Monthly Operating Costs",
      type: "slider",
      min: 0,
      max: 2000,
      step: 50,
      defaultValue: 300,
      suffix: "$",
      helpText: "Ads, tools, software, VA, website hosting",
    },
    {
      id: "timePerClient",
      label: "Hours Per Client",
      type: "slider",
      min: 1,
      max: 20,
      step: 1,
      defaultValue: 5,
      helpText: "Your time managing each client project",
    },
  ],

  calculate: (inputs) => {
    // Calculate revenue and costs
    const monthlyRevenue = inputs.monthlyClients * inputs.avgProjectValue;
    const outsourcingCosts = inputs.monthlyClients * inputs.outsourcingCost;
    const totalCosts = outsourcingCosts + inputs.operatingCosts;
    
    // Calculate profit
    const monthly = monthlyRevenue - totalCosts;
    
    // Calculate margins safely (guard against division by zero)
    const profitMargin = monthlyRevenue > 0 ? (monthly / monthlyRevenue) * 100 : 0;
    const markupRatio = inputs.outsourcingCost > 0 ? inputs.avgProjectValue / inputs.outsourcingCost : 0;
    
    // Calculate hourly rate (your effective rate)
    const totalHours = inputs.monthlyClients * inputs.timePerClient;
    const effectiveHourlyRate = totalHours > 0 ? monthly / totalHours : 0;
    
    // Format safe values
    const formatSafePercent = (num: number) => {
      if (!isFinite(num)) return "N/A";
      return `${num.toFixed(1)}%`;
    };
    
    const formatSafeRatio = (num: number) => {
      if (!isFinite(num)) return "N/A";
      return `${num.toFixed(1)}x`;
    };
    
    return {
      monthly,
      annual: monthly * 12,
      breakdown: [
        { label: "Monthly Revenue", value: `$${monthlyRevenue.toLocaleString()}` },
        { label: "Outsourcing Costs", value: `$${outsourcingCosts.toLocaleString()}` },
        { label: "Operating Costs", value: `$${inputs.operatingCosts}` },
        { label: "Profit Margin", value: formatSafePercent(profitMargin) },
        { label: "Markup Ratio", value: formatSafeRatio(markupRatio) },
        { label: "Your Effective Rate", value: `$${effectiveHourlyRate.toFixed(0)}/hr` },
      ],
    };
  },

  faqs: [
    {
      question: "What is drop servicing and how does it work?",
      answer: "Drop servicing is selling services (design, writing, development) to clients at a markup, then outsourcing the work to freelancers or agencies at a lower cost. You act as the middleman, managing clients and quality control. Typical markup is 2-5x the outsourcing cost.",
    },
    {
      question: "What's a realistic profit margin for drop servicing?",
      answer: "Healthy profit margins: 40-70% after all costs. If you charge $1,500 and outsource for $500, your gross margin is 67%. After operating costs (ads, tools, VA), net margins are typically 40-60%. Aim for at least 50% net margin to sustain the business.",
    },
    {
      question: "How much should I mark up outsourced services?",
      answer: "Standard markups: 2-3x for commodity services (logo design, basic websites), 3-5x for specialized work (custom development, strategy). If outsourcing costs $300, charge clients $900-1,500. Higher markups justify with: branding, customer service, guarantees, fast turnaround.",
    },
    {
      question: "Which services are best for drop servicing?",
      answer: "Best services: Web design (2-4x markup), Logo design (3-5x), Video editing (2-3x), SEO (3-5x), Social media management (2-3x), Copywriting (3-4x). Avoid commoditized services with thin margins. Focus on services where you can add value through positioning and client management.",
    },
    {
      question: "How do I find reliable freelancers to outsource to?",
      answer: "Best platforms: Upwork (vetted pros), Fiverr Pro (verified experts), Dribbble (designers), Toptal (premium developers). Test multiple freelancers with small paid trials. Build relationships with 2-3 reliable providers per service. Pay 10-20% above market rate for priority and quality.",
    },
    {
      question: "What are common costs in drop servicing?",
      answer: "Monthly costs: Ads $200-1,000 (Facebook, Google), CRM/Tools $50-150 (ClickUp, Dubsado), Website $10-50, VA for client comms $200-500, Email marketing $20-50, Payment processing 3% of revenue. Budget $500-1,500/month operating costs when starting.",
    },
    {
      question: "How many clients do I need to make $10,000/month profit?",
      answer: "Example: Charging $2,000, outsourcing for $600, operating costs $400/month: Profit per client = $1,400 - ($400/7 clients) = $1,343. Need 7-8 clients/month for $10K profit. With $1,000 price point: need 15-20 clients. Higher prices = fewer clients needed.",
    },
    {
      question: "Is drop servicing ethical?",
      answer: "Yes, when done transparently. You provide value through: customer acquisition, client management, quality control, fast turnaround, and guarantees. Don't misrepresent work as your own. Focus on results, not who does the work. Many agencies use this model successfully.",
    },
  ],

  seoSections: [
    {
      title: "How Drop Servicing Works",
      content: "Drop servicing involves selling services at premium prices, then outsourcing fulfillment to freelancers or agencies at lower costs. You profit from the markup while managing client relationships and quality. Success requires: reliable outsourcing partners, strong sales/marketing, efficient project management, and competitive pricing that still offers margins.",
    },
    {
      title: "Building a Profitable Drop Servicing Business",
      content: [
        "Choose high-value services: Web design, SEO, content, video - avoid commoditized work",
        "Find reliable outsourcers: Test 5-10 freelancers, keep 2-3 best performers per service",
        "Price for value: Charge 2-5x outsourcing cost based on positioning and market",
        "Build systems: Templates, SOPs, project management tools for smooth operations",
        "Market aggressively: Facebook/Google ads, cold outreach, partnerships, content marketing",
        "Focus on retention: Upsell existing clients, create recurring retainer packages",
        "Outsource admin: Hire VA ($5-15/hr) to handle client comms and project coordination",
        "Track metrics: Client acquisition cost, lifetime value, profit per project, monthly recurring revenue",
      ],
    },
  ],
};
