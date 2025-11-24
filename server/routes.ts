import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import { randomBytes } from "crypto";
import { hashPassword, verifyPassword } from "./utils/auth";
import { generateOTP, getOTPExpiry } from "./utils/otp";
import { sendOTPEmail } from "./utils/email";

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
  // Authentication routes - SECURE with password hashing and OTP
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, name } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }

      // Check if user exists
      const existing = await storage.getUserByEmail(email);
      if (existing) {
        return res.status(400).json({ error: "Email already in use" });
      }

      // Hash password securely
      const hashedPassword = await hashPassword(password);

      // Create user (NOT verified yet)
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        name,
        emailVerified: false,
      });

      // Generate and send OTP
      const otp = generateOTP();
      const expiresAt = getOTPExpiry();

      await storage.createOTP({
        email,
        otp,
        type: "email_verification",
        expiresAt,
        verified: false,
      });

      // Send OTP email (if email settings exist)
      try {
        const emailSettings = await storage.getActiveEmailSettings();
        if (emailSettings) {
          await sendOTPEmail(emailSettings, email, otp, name);
        }
      } catch (emailError) {
        console.error("Failed to send OTP email:", emailError);
        // Continue anyway - admin can verify manually
      }

      res.json({ 
        success: true, 
        userId: user.id,
        message: "Please verify your email with the OTP sent to your inbox" 
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/auth/verify-otp", async (req, res) => {
    try {
      const { email, otp } = req.body;

      if (!email || !otp) {
        return res.status(400).json({ error: "Email and OTP are required" });
      }

      const isValid = await storage.verifyOTP(email, otp, "email_verification");
      
      if (!isValid) {
        return res.status(400).json({ error: "Invalid or expired OTP" });
      }

      // Mark user as verified
      const user = await storage.getUserByEmail(email);
      if (user) {
        await storage.updateUser(user.id, { emailVerified: true });
      }

      res.json({ success: true, message: "Email verified successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/auth/resend-otp", async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      if (user.emailVerified) {
        return res.status(400).json({ error: "Email already verified" });
      }

      // Generate new OTP
      const otp = generateOTP();
      const expiresAt = getOTPExpiry();

      await storage.createOTP({
        email,
        otp,
        type: "email_verification",
        expiresAt,
        verified: false,
      });

      // Send OTP email
      try {
        const emailSettings = await storage.getActiveEmailSettings();
        if (emailSettings) {
          await sendOTPEmail(emailSettings, email, otp, user.name);
        }
      } catch (emailError) {
        console.error("Failed to send OTP email:", emailError);
      }

      res.json({ success: true, message: "New OTP sent to your email" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user || !user.password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Verify password securely
      const isValidPassword = await verifyPassword(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      if (!user.emailVerified) {
        return res.status(403).json({ 
          error: "Email not verified", 
          requiresVerification: true 
        });
      }

      res.json({ 
        success: true, 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name, 
          role: user.role,
          isPremium: user.isPremium,
          emailVerified: user.emailVerified,
          whatsAppVerified: user.whatsAppVerified
        } 
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // User Dashboard routes
  app.get("/api/user/listings", async (req, res) => {
    try {
      const { userId } = req.query;
      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }

      const listings = await storage.getListings({ submittedBy: userId as string });
      res.json(listings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin routes - Email Settings
  app.get("/api/admin/email-settings", async (req, res) => {
    try {
      const settings = await storage.getEmailSettings();
      res.json(settings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/email-settings", async (req, res) => {
    try {
      const settings = await storage.createEmailSettings(req.body);
      res.json(settings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/email-settings/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const settings = await storage.updateEmailSettings(id, req.body);
      res.json(settings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin routes - Email Templates
  app.get("/api/admin/email-templates", async (req, res) => {
    try {
      const templates = await storage.getEmailTemplates();
      res.json(templates);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/email-templates", async (req, res) => {
    try {
      const template = await storage.createEmailTemplate(req.body);
      res.json(template);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/email-templates/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const template = await storage.updateEmailTemplate(id, req.body);
      res.json(template);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/admin/email-templates/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteEmailTemplate(id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin routes - Roles
  app.get("/api/admin/roles", async (req, res) => {
    try {
      const roles = await storage.getRoles();
      res.json(roles);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/roles", async (req, res) => {
    try {
      const role = await storage.createRole(req.body);
      res.json(role);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/roles/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const role = await storage.updateRole(id, req.body);
      res.json(role);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/admin/roles/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteRole(id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin routes - Staff
  app.get("/api/admin/staff", async (req, res) => {
    try {
      const staff = await storage.getStaff();
      res.json(staff);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/staff", async (req, res) => {
    try {
      const staffMember = await storage.createStaff(req.body);
      res.json(staffMember);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/staff/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const staffMember = await storage.updateStaff(id, req.body);
      res.json(staffMember);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/admin/staff/:id", async (req, res) => {
    try {
      const { id} = req.params;
      await storage.deleteStaff(id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin routes - Settings
  app.get("/api/admin/settings", async (req, res) => {
    try {
      const { key } = req.query;
      if (key) {
        const setting = await storage.getSetting(key as string);
        res.json(setting);
      } else {
        // Return all settings - would need to implement getAllSettings in storage
        res.json({});
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/settings", async (req, res) => {
    try {
      const { key, value } = req.body;
      const setting = await storage.updateSetting(key, value);
      res.json(setting);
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

  // AI Make Money Online Planner
  app.post("/api/blueprints/generate", async (req, res) => {
    try {
      const { 
        email, 
        incomeGoal, 
        monthlyBudget, 
        country, 
        age, 
        targetCountry, 
        experienceLevel, 
        interests, 
        skills, 
        timeCommitment, 
        goals 
      } = req.body;

      // Create draft blueprint
      const blueprint = await storage.createBlueprint({
        email,
        incomeGoal,
        monthlyBudget,
        country,
        age,
        targetCountry,
        experienceLevel,
        interests,
        skills,
        timeCommitment,
        goals,
        status: 'draft',
      });

      // Enhanced AI prompt to help beginners find their niche
      const budgetText = monthlyBudget > 0 ? `$${monthlyBudget}/month` : "no budget (recommend free tools only)";
      const skillsText = skills && skills.length > 0 ? skills.join(', ') : "no specific skills yet";
      const interestsText = interests && interests.length > 0 ? interests.join(', ') : "open to suggestions";
      
      const prompt = `You are an expert online income strategist helping someone earn money online. Analyze their profile and create a personalized plan.

PROFILE:
- Income Goal: $${incomeGoal}/month
- Monthly Budget: ${budgetText}
- Location: ${country || "Not specified"}
- Age: ${age || "Not specified"}
- Target Audience: ${targetCountry || "Global"}
- Experience Level: ${experienceLevel || "beginner"}
- Interests: ${interestsText}
- Current Skills: ${skillsText}
- Time Available: ${timeCommitment || "Not specified"}
- Main Goal: ${goals || "Start earning online"}

CRITICAL INSTRUCTIONS FOR BEGINNERS:
If they are a beginner or have no skills, you MUST:
1. Suggest a specific profitable niche based on their interests, location, and target audience
2. Recommend a beginner-friendly income method (e.g., freelancing, content creation, affiliate marketing, online services)
3. Explain WHY this niche and method are perfect for their situation
4. Provide step-by-step guidance assuming zero prior knowledge
5. If budget is $0, recommend only free tools and platforms

Create a realistic, actionable 30/60/90-day roadmap with:
- Month 1: Foundation (learning, setup, first small wins)
- Month 2: Growth (scaling, optimization, building systems)
- Month 3: Acceleration (maximizing earnings, exploring new opportunities)

Be honest about earnings - no hype! Base estimates on their experience level, time commitment, and budget.

Respond with JSON in this exact format:
{
  "suggestedNiche": "specific niche recommendation with reasoning",
  "suggestedMethod": "specific income method (e.g., Freelance Writing, YouTube Content Creation, Print on Demand)",
  "whyThisWorks": "2-3 sentences explaining why this niche and method are perfect for their profile",
  "roadmap30": {
    "title": "Month 1: Foundation",
    "focus": "clear focus area",
    "steps": ["specific action 1", "specific action 2", "specific action 3", "specific action 4", "specific action 5"]
  },
  "roadmap60": {
    "title": "Month 2: Growth",
    "focus": "clear focus area",
    "steps": ["specific action 1", "specific action 2", "specific action 3", "specific action 4", "specific action 5"]
  },
  "roadmap90": {
    "title": "Month 3: Acceleration",
    "focus": "clear focus area",
    "steps": ["specific action 1", "specific action 2", "specific action 3", "specific action 4", "specific action 5"]
  },
  "recommendedTools": ["tool 1 (free/paid)", "tool 2 (free/paid)", "tool 3 (free/paid)"],
  "earningEstimates": {
    "month1": "$X - $Y",
    "month2": "$X - $Y",
    "month3": "$X - $Y"
  },
  "assumptions": ["assumption 1", "assumption 2", "assumption 3"]
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are an expert online income strategist who helps beginners find profitable niches and create realistic earning plans. Always provide specific, actionable advice. Be honest about earnings potential. Respond with valid JSON only."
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
        suggestedNiche: roadmap.suggestedNiche,
        suggestedMethod: roadmap.suggestedMethod,
        roadmap30: roadmap.roadmap30,
        roadmap60: roadmap.roadmap60,
        roadmap90: roadmap.roadmap90,
        recommendedTools: roadmap.recommendedTools || [],
        earningEstimates: roadmap.earningEstimates,
        assumptions: roadmap.assumptions || [],
        status: 'generated',
      });

      res.json({ 
        success: true, 
        blueprintId: blueprint.id,
        message: "Your personalized plan has been generated! Check your email."
      });
    } catch (error: any) {
      console.error("Blueprint generation error:", error);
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

  // Calculator feedback routes
  app.post("/api/calculator-feedback", async (req, res) => {
    try {
      const userAgent = req.get('user-agent') || undefined;

      // Validate request body with Zod schema
      const { insertCalculatorFeedbackSchema } = await import("@shared/schema");
      const validationResult = insertCalculatorFeedbackSchema.safeParse({
        ...req.body,
        userAgent,
      });

      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid feedback data", 
          details: validationResult.error.errors 
        });
      }

      const feedback = await storage.createCalculatorFeedback(validationResult.data);

      res.json({ success: true, feedback });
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
