import { storage } from "./storage";

async function seed() {
  console.log("Seeding database...");

  // Create categories
  const toolCategories = [
    { name: "Marketing", slug: "marketing", listingType: "tool" as const, description: "Marketing automation and analytics tools" },
    { name: "Productivity", slug: "productivity", listingType: "tool" as const, description: "Tools to boost productivity" },
    { name: "Design", slug: "design", listingType: "tool" as const, description: "Design and creative tools" },
    { name: "E-commerce", slug: "ecommerce", listingType: "tool" as const, description: "Online store and selling platforms" },
    { name: "Analytics", slug: "analytics", listingType: "tool" as const, description: "Data and analytics tools" },
  ];

  for (const cat of toolCategories) {
    try {
      await storage.createCategory(cat);
      console.log(`Created category: ${cat.name}`);
    } catch (error) {
      console.log(`Category ${cat.name} may already exist`);
    }
  }

  // Create sample tools
  const sampleTools = [
    {
      type: "tool" as const,
      name: "Notion",
      slug: "notion",
      shortDescription: "All-in-one workspace for notes, docs, and project management",
      longDescription: "Notion is a powerful all-in-one workspace that combines notes, docs, wikis, and project management. Perfect for organizing your business, tracking goals, and collaborating with teams.",
      howItHelps: "Helps you stay organized, manage projects efficiently, and collaborate with clients or team members. Great for content creators, freelancers, and online entrepreneurs.",
      features: ["Flexible workspaces", "Database functionality", "Team collaboration", "Templates library", "Mobile apps"],
      pricingPublic: "Free for personal use, $8/month per user for teams",
      oorginPremiumPrice: "$6/month per user",
      supportedLanguages: ["English", "Spanish", "French", "German", "Japanese"],
      availableCountries: ["Global"],
      websiteUrl: "https://notion.so",
      status: "approved" as const,
      pros: [
        "Highly customizable and flexible",
        "Great for both personal and team use",
        "Extensive template library",
        "Strong mobile apps",
        "Affordable pricing"
      ],
      cons: [
        "Can be overwhelming for beginners",
        "Offline functionality is limited",
        "Learning curve for advanced features"
      ],
      faqs: [
        {
          question: "Is Notion free?",
          answer: "Yes, Notion has a free personal plan with unlimited pages and blocks. Team plans start at $8/user/month."
        },
        {
          question: "Can I use Notion offline?",
          answer: "Notion has limited offline functionality. You can view cached pages but creating new content requires internet."
        },
        {
          question: "Is Notion good for project management?",
          answer: "Yes, Notion is excellent for project management with its database views, kanban boards, and calendar features."
        }
      ],
      averageRating: 5,
      totalReviews: 12,
    },
    {
      type: "tool" as const,
      name: "Shopify",
      slug: "shopify",
      shortDescription: "Complete e-commerce platform to sell products online",
      longDescription: "Shopify is the leading e-commerce platform that makes it easy to start, run, and grow your online store. With powerful features and beautiful themes, you can sell physical or digital products worldwide.",
      howItHelps: "Enables you to quickly launch an online store and start selling products. Perfect for dropshipping, print-on-demand, or selling your own products.",
      features: ["Hosted platform", "Payment processing", "Inventory management", "Marketing tools", "App integrations", "Mobile management"],
      pricingPublic: "Starting at $29/month",
      oorginPremiumPrice: "$25/month",
      supportedLanguages: ["English", "Spanish", "French", "German", "Italian", "Portuguese"],
      availableCountries: ["Global"],
      websiteUrl: "https://shopify.com",
      status: "approved" as const,
      pros: [
        "Easy to set up and use",
        "Extensive app marketplace",
        "Beautiful themes",
        "Excellent customer support",
        "Scalable for growth"
      ],
      cons: [
        "Monthly fees can add up with apps",
        "Transaction fees unless using Shopify Payments",
        "Limited customization without coding"
      ],
      faqs: [
        {
          question: "How much does Shopify cost?",
          answer: "Shopify plans start at $29/month for Basic, $79/month for Shopify, and $299/month for Advanced."
        },
        {
          question: "Can I dropship with Shopify?",
          answer: "Yes, Shopify is excellent for dropshipping with apps like Oberlo, Spocket, and DSers."
        },
        {
          question: "Does Shopify have transaction fees?",
          answer: "If you use Shopify Payments, there are no transaction fees. Otherwise, fees range from 0.5% to 2%."
        }
      ],
      averageRating: 4,
      totalReviews: 25,
    },
    {
      type: "tool" as const,
      name: "Canva",
      slug: "canva",
      shortDescription: "Easy-to-use graphic design tool for creating visual content",
      longDescription: "Canva is a user-friendly graphic design platform that makes it simple to create professional designs for social media, marketing materials, presentations, and more. No design experience required.",
      howItHelps: "Create professional-looking graphics for your social media, marketing campaigns, and content without hiring a designer. Perfect for content creators and marketers.",
      features: ["Drag-and-drop editor", "Templates library", "Brand kit", "Team collaboration", "Stock photos", "Social media scheduling"],
      pricingPublic: "Free with paid plans from $12.99/month",
      oorginPremiumPrice: "$9.99/month",
      supportedLanguages: ["100+ languages"],
      availableCountries: ["Global"],
      websiteUrl: "https://canva.com",
      status: "approved" as const,
      pros: [
        "Very easy to use",
        "Huge template library",
        "Free plan is generous",
        "Great for social media content",
        "Regular new features"
      ],
      cons: [
        "Limited advanced editing features",
        "Can feel restrictive for professional designers",
        "Some templates look similar"
      ],
      faqs: [
        {
          question: "Is Canva free?",
          answer: "Yes, Canva has a free plan with many features. Canva Pro costs $12.99/month and adds premium templates, photos, and features."
        },
        {
          question: "Can I use Canva designs commercially?",
          answer: "Yes, you can use Canva designs for commercial purposes, but check the license for specific elements."
        },
        {
          question: "Does Canva work offline?",
          answer: "No, Canva requires an internet connection to work. There's no offline mode currently."
        }
      ],
      averageRating: 5,
      totalReviews: 18,
    },
  ];

  for (const tool of sampleTools) {
    try {
      await storage.createListing(tool);
      console.log(`Created tool: ${tool.name}`);
    } catch (error) {
      console.log(`Tool ${tool.name} may already exist`);
    }
  }

  // Create sample services
  const sampleServices = [
    {
      type: "service" as const,
      name: "Fiverr Pro",
      slug: "fiverr-pro",
      shortDescription: "Hire vetted freelancers for your business needs",
      longDescription: "Fiverr Pro connects you with hand-vetted, top-tier freelancers for high-quality services across design, development, marketing, and more.",
      howItHelps: "Get professional help for tasks you can't do yourself, allowing you to focus on revenue-generating activities while experts handle the rest.",
      features: ["Vetted professionals", "Dedicated support", "Project management", "Premium quality"],
      pricingPublic: "Services start at $100",
      supportedLanguages: ["English"],
      availableCountries: ["Global"],
      websiteUrl: "https://fiverr.com/pro",
      status: "approved" as const,
      averageRating: 4,
      totalReviews: 8,
    },
    {
      type: "service" as const,
      name: "Upwork",
      slug: "upwork",
      shortDescription: "Find and hire freelancers for any project",
      longDescription: "Upwork is the world's largest freelancing platform where you can find skilled professionals for web development, design, writing, marketing, and virtual assistance.",
      howItHelps: "Outsource tasks and projects to skilled freelancers, allowing you to scale your business without full-time hires.",
      features: ["Global talent pool", "Work tracking", "Secure payments", "Client protection"],
      pricingPublic: "Free to post jobs, 5-20% service fee",
      supportedLanguages: ["English"],
      availableCountries: ["Global"],
      websiteUrl: "https://upwork.com",
      status: "approved" as const,
      averageRating: 4,
      totalReviews: 15,
    },
  ];

  for (const service of sampleServices) {
    try {
      await storage.createListing(service);
      console.log(`Created service: ${service.name}`);
    } catch (error) {
      console.log(`Service ${service.name} may already exist`);
    }
  }

  // Create sample mentors
  const sampleMentors = [
    {
      type: "mentor" as const,
      name: "Alex Johnson - E-commerce Expert",
      slug: "alex-johnson",
      shortDescription: "7-figure e-commerce entrepreneur helping others build profitable online stores",
      longDescription: "Alex has built multiple 7-figure e-commerce businesses and now mentors aspiring entrepreneurs. Specializes in Shopify stores, dropshipping, and product selection strategies.",
      howItHelps: "Get personalized guidance from someone who's successfully built the business you want to create. Avoid costly mistakes and accelerate your growth.",
      features: ["One-on-one coaching", "Weekly strategy sessions", "Store audits", "Marketing guidance"],
      pricingPublic: "$500/month for group coaching, $2000/month for 1-on-1",
      supportedLanguages: ["English"],
      availableCountries: ["United States", "Canada", "United Kingdom"],
      websiteUrl: "https://example.com/alex-johnson",
      status: "approved" as const,
      averageRating: 5,
      totalReviews: 6,
    },
  ];

  for (const mentor of sampleMentors) {
    try {
      await storage.createListing(mentor);
      console.log(`Created mentor: ${mentor.name}`);
    } catch (error) {
      console.log(`Mentor ${mentor.name} may already exist`);
    }
  }

  console.log("Seeding completed!");
}

seed().catch(console.error);
