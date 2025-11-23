import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import { randomBytes } from "crypto";

// using the javascript_openai blueprint
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, name } = req.body;

      // Check if user exists
      const existing = await storage.getUserByEmail(email);
      if (existing) {
        return res.status(400).json({ error: "Email already in use" });
      }

      // Create user with verification token
      const verificationToken = randomBytes(32).toString('hex');
      const user = await storage.createUser({
        email,
        password, // In production, hash this!
        name,
        verificationToken,
      });

      res.json({ success: true, userId: user.id });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await storage.getUserByEmail(email);
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      res.json({ success: true, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Listings routes
  app.get("/api/:type(tools|services|mentors)", async (req, res) => {
    try {
      const type = req.params.type.slice(0, -1); // Remove 's' (tools -> tool)
      const { search, categories, countries, premiumOnly } = req.query;

      const listings = await storage.getListings({
        type,
        status: 'approved',
        search: search as string,
        categories: categories ? (categories as string).split(',') : undefined,
        countries: countries ? (countries as string).split(',') : undefined,
      });

      res.json(listings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/:type(tools|services|mentors)/:slug", async (req, res) => {
    try {
      const { slug } = req.params;

      const listing = await storage.getListingBySlug(slug);
      if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
      }

      res.json(listing);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/listings/submit", async (req, res) => {
    try {
      const data = req.body;
      const slug = slugify(data.name);

      // Check if slug already exists
      const existing = await storage.getListingBySlug(slug);
      if (existing) {
        return res.status(400).json({ error: "A listing with this name already exists" });
      }

      // Create listing with pending status
      const listing = await storage.createListing({
        ...data,
        slug,
        status: 'pending',
      });

      // Generate AI content (pros/cons/FAQs) in the background
      if (data.longDescription) {
        try {
          const aiPrompt = `Based on this description of a ${data.type}, generate:
1. 3-5 pros (benefits/advantages)
2. 3-5 cons (limitations/disadvantages)
3. 3-5 frequently asked questions with answers

Description: ${data.longDescription}

Features: ${data.features?.join(', ') || 'N/A'}

Respond with JSON in this format:
{
  "pros": ["pro1", "pro2", ...],
  "cons": ["con1", "con2", ...],
  "faqs": [
    {"question": "Q1?", "answer": "A1"},
    {"question": "Q2?", "answer": "A2"},
    ...
  ]
}`;

          const response = await openai.chat.completions.create({
            model: "gpt-5",
            messages: [
              {
                role: "system",
                content: "You are an expert at analyzing tools, services, and mentors for online entrepreneurs. Provide balanced, honest assessments. Respond with JSON only."
              },
              {
                role: "user",
                content: aiPrompt
              }
            ],
            response_format: { type: "json_object" },
          });

          const aiContent = JSON.parse(response.choices[0].message.content || "{}");

          // Update listing with AI-generated content
          await storage.updateListing(listing.id, {
            pros: aiContent.pros || [],
            cons: aiContent.cons || [],
            faqs: aiContent.faqs || [],
          });
        } catch (aiError) {
          console.error("Failed to generate AI content:", aiError);
          // Continue anyway - listing is already created
        }
      }

      res.json({ success: true, listingId: listing.id });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Categories - support both /api/categories and /api/categories/:type
  app.get("/api/categories/:type", async (req, res) => {
    try {
      const { type } = req.params;
      const categories = await storage.getCategories(type);
      res.json(categories);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Reviews
  app.get("/api/listings/:id/reviews", async (req, res) => {
    try {
      const { id } = req.params;
      const reviews = await storage.getReviewsByListing(id);
      res.json(reviews);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/reviews", async (req, res) => {
    try {
      const review = await storage.createReview(req.body);
      res.json(review);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Income Blueprint Generator
  app.post("/api/blueprints/generate", async (req, res) => {
    try {
      const { goals, currentSituation, skills, budget, timeCommitment, email } = req.body;

      // Create draft blueprint
      const blueprint = await storage.createBlueprint({
        email,
        goals,
        currentSituation,
        skills,
        budget,
        timeCommitment,
        status: 'draft',
      });

      // Generate AI blueprint
      const prompt = `Create a detailed 30/60/90-day income roadmap for someone with these details:

Goals: ${goals}
Current Situation: ${currentSituation}
Skills: ${skills.join(', ')}
Budget: ${budget}/month
Time Available: ${timeCommitment} hours/week

Provide a personalized roadmap with:
1. Month 1 (Days 1-30): Foundation phase with specific actionable steps
2. Month 2 (Days 31-60): Growth phase with scaling strategies
3. Month 3 (Days 61-90): Acceleration phase with optimization tactics
4. Recommended tools and services (3-5 specific names)
5. Realistic earning estimates for each month
6. Key assumptions

Respond with JSON in this format:
{
  "roadmap30": {
    "title": "Month 1: Foundation",
    "focus": "...",
    "steps": ["step1", "step2", ...]
  },
  "roadmap60": {
    "title": "Month 2: Growth",
    "focus": "...",
    "steps": ["step1", "step2", ...]
  },
  "roadmap90": {
    "title": "Month 3: Acceleration",
    "focus": "...",
    "steps": ["step1", "step2", ...]
  },
  "recommendedTools": ["tool1", "tool2", ...],
  "earningEstimates": {
    "month1": "estimate",
    "month2": "estimate",
    "month3": "estimate"
  },
  "assumptions": ["assumption1", "assumption2", ...]
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are an expert business coach specializing in online income generation. Create detailed, realistic, actionable roadmaps. Respond with JSON only."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
      });

      const roadmap = JSON.parse(response.choices[0].message.content || "{}");

      // Update blueprint with AI-generated data
      await storage.updateBlueprint(blueprint.id, {
        roadmap30: roadmap.roadmap30,
        roadmap60: roadmap.roadmap60,
        roadmap90: roadmap.roadmap90,
        recommendedTools: roadmap.recommendedTools || [],
        earningEstimates: roadmap.earningEstimates,
        assumptions: roadmap.assumptions || [],
        status: 'generated',
      });

      res.json({ success: true, blueprintId: blueprint.id });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Newsletter subscription
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const { email, preferences } = req.body;

      const existing = await storage.getNewsletter(email);
      if (existing) {
        return res.status(400).json({ error: "Email already subscribed" });
      }

      const verificationToken = randomBytes(32).toString('hex');
      const newsletter = await storage.createNewsletter({
        email,
        preferences: preferences || {
          saasTools: true,
          affiliateTips: true,
          freelancing: true,
          sideHustles: true,
          digitalProducts: true,
        },
        verificationToken,
      });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin routes
  app.get("/api/admin/listings/pending", async (req, res) => {
    try {
      const listings = await storage.getListings({ status: 'pending' });
      res.json(listings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/listings/:id/approve", async (req, res) => {
    try {
      const { id } = req.params;
      const listing = await storage.updateListing(id, { status: 'approved' });
      res.json(listing);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/listings/:id/reject", async (req, res) => {
    try {
      const { id } = req.params;
      const listing = await storage.updateListing(id, { status: 'rejected' });
      res.json(listing);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
