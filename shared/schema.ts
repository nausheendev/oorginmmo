import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb, pgEnum, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const listingTypeEnum = pgEnum("listing_type", ["tool", "service", "mentor"]);
export const listingStatusEnum = pgEnum("listing_status", ["pending", "approved", "rejected"]);
export const userRoleEnum = pgEnum("user_role", ["user", "admin", "moderator", "editor"]);
export const blueprintStatusEnum = pgEnum("blueprint_status", ["draft", "generated", "delivered"]);
export const otpTypeEnum = pgEnum("otp_type", ["email_verification", "password_reset"]);

// Users table
export const users = pgTable("users", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password"),
  googleId: text("google_id").unique(),
  name: text("name"),
  role: userRoleEnum("role").default("user").notNull(),
  isPremium: boolean("is_premium").default(false).notNull(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  verificationToken: text("verification_token"),
  whatsAppNumber: text("whatsapp_number"),
  whatsAppVerified: boolean("whatsapp_verified").default(false).notNull(),
  listingsCount: jsonb("listings_count").default({ tool: 0, service: 0, mentor: 0 }).$type<{ tool: number; service: number; mentor: number }>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Categories table
export const categories = pgTable("categories", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  listingType: listingTypeEnum("listing_type").notNull(),
});

// Tags table
export const tags = pgTable("tags", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
});

// Listings table (tools, services, mentors)
export const listings = pgTable("listings", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  type: listingTypeEnum("type").notNull(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  shortDescription: text("short_description").notNull(),
  longDescription: text("long_description").notNull(),
  howItHelps: text("how_it_helps"),
  features: text("features").array(),
  pricingPublic: text("pricing_public"),
  oorginPremiumPrice: text("oorgin_premium_price"),
  supportedLanguages: text("supported_languages").array(),
  availableCountries: text("available_countries").array(),
  categoryId: varchar("category_id", { length: 255 }).references(() => categories.id),
  tagIds: text("tag_ids").array(),
  logoUrl: text("logo_url"),
  screenshots: text("screenshots").array(),
  videoDemoUrl: text("video_demo_url"),
  websiteUrl: text("website_url"),
  affiliateUrl: text("affiliate_url"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  pros: text("pros").array(),
  cons: text("cons").array(),
  faqs: jsonb("faqs").$type<Array<{ question: string; answer: string }>>(),
  status: listingStatusEnum("status").default("pending").notNull(),
  submittedBy: varchar("submitted_by", { length: 255 }).references(() => users.id),
  submitterEmail: text("submitter_email"),
  averageRating: integer("average_rating").default(0),
  totalReviews: integer("total_reviews").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  typeIdx: index("listings_type_idx").on(table.type),
  statusIdx: index("listings_status_idx").on(table.status),
  slugIdx: index("listings_slug_idx").on(table.slug),
}));

// Reviews table
export const reviews = pgTable("reviews", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  listingId: varchar("listing_id", { length: 255 }).references(() => listings.id, { onDelete: "cascade" }).notNull(),
  userId: varchar("user_id", { length: 255 }).references(() => users.id),
  userName: text("user_name"),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  listingIdx: index("reviews_listing_idx").on(table.listingId),
}));

// Income Blueprints table
export const blueprints = pgTable("blueprints", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 255 }).references(() => users.id),
  email: text("email").notNull(),
  status: blueprintStatusEnum("status").default("draft").notNull(),
  
  // Enhanced questionnaire data
  incomeGoal: integer("income_goal"),
  monthlyBudget: integer("monthly_budget"),
  country: text("country"),
  age: integer("age"),
  targetCountry: text("target_country"),
  experienceLevel: text("experience_level"),
  interests: text("interests").array(),
  goals: text("goals"),
  currentSituation: text("current_situation"),
  skills: text("skills").array(),
  timeCommitment: text("time_commitment"),
  
  // Generated blueprint data
  suggestedNiche: text("suggested_niche"),
  suggestedMethod: text("suggested_method"),
  roadmap30: jsonb("roadmap_30").$type<any>(),
  roadmap60: jsonb("roadmap_60").$type<any>(),
  roadmap90: jsonb("roadmap_90").$type<any>(),
  recommendedTools: text("recommended_tools").array(),
  recommendedServices: text("recommended_services").array(),
  recommendedMentors: text("recommended_mentors").array(),
  earningEstimates: jsonb("earning_estimates").$type<any>(),
  assumptions: text("assumptions").array(),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdx: index("blueprints_user_idx").on(table.userId),
  emailIdx: index("blueprints_email_idx").on(table.email),
}));

// Newsletter subscriptions
export const newsletters = pgTable("newsletters", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  preferences: jsonb("preferences").$type<{
    saasTools: boolean;
    affiliateTips: boolean;
    freelancing: boolean;
    sideHustles: boolean;
    digitalProducts: boolean;
  }>(),
  verified: boolean("verified").default(false).notNull(),
  verificationToken: text("verification_token"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  emailIdx: index("newsletters_email_idx").on(table.email),
}));

// Calculator feedback
export const calculatorFeedback = pgTable("calculator_feedback", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  calculatorType: text("calculator_type").notNull(),
  feedbackType: text("feedback_type").notNull(), // "thumbs_up" or "thumbs_down"
  comment: text("comment"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  calculatorTypeIdx: index("calc_feedback_type_idx").on(table.calculatorType),
  createdAtIdx: index("calc_feedback_created_idx").on(table.createdAt),
}));

// OTP Verifications
export const otpVerifications = pgTable("otp_verifications", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  otp: text("otp").notNull(),
  type: otpTypeEnum("type").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  verified: boolean("verified").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  emailIdx: index("otp_email_idx").on(table.email),
  expiresAtIdx: index("otp_expires_idx").on(table.expiresAt),
}));

// Email Settings
export const emailSettings = pgTable("email_settings", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  fromName: text("from_name").notNull(),
  fromEmail: text("from_email").notNull(),
  smtpHost: text("smtp_host").notNull(),
  smtpPort: integer("smtp_port").notNull(),
  smtpUsername: text("smtp_username").notNull(),
  smtpPassword: text("smtp_password").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Email Templates
export const emailTemplates = pgTable("email_templates", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  subject: text("subject").notNull(),
  htmlBody: text("html_body").notNull(),
  textBody: text("text_body"),
  variables: text("variables").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  slugIdx: index("email_templates_slug_idx").on(table.slug),
}));

// Roles
export const roles = pgTable("roles", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  permissions: text("permissions").array().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Staff
export const staff = pgTable("staff", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 255 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
  roleId: varchar("role_id", { length: 255 }).references(() => roles.id, { onDelete: "set null" }),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  userIdx: index("staff_user_idx").on(table.userId),
  roleIdx: index("staff_role_idx").on(table.roleId),
}));

// Admin settings
export const settings = pgTable("settings", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value"),
  encrypted: boolean("encrypted").default(false).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  listings: many(listings),
  reviews: many(reviews),
  blueprints: many(blueprints),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  listings: many(listings),
}));

export const listingsRelations = relations(listings, ({ one, many }) => ({
  category: one(categories, {
    fields: [listings.categoryId],
    references: [categories.id],
  }),
  submitter: one(users, {
    fields: [listings.submittedBy],
    references: [users.id],
  }),
  reviews: many(reviews),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  listing: one(listings, {
    fields: [reviews.listingId],
    references: [listings.id],
  }),
  user: one(users, {
    fields: [reviews.userId],
    references: [users.id],
  }),
}));

export const blueprintsRelations = relations(blueprints, ({ one }) => ({
  user: one(users, {
    fields: [blueprints.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email(),
  password: z.string().min(8).optional(),
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export const insertTagSchema = createInsertSchema(tags).omit({
  id: true,
});

export const insertListingSchema = createInsertSchema(listings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  averageRating: true,
  totalReviews: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
}).extend({
  rating: z.number().min(1).max(5),
});

export const insertBlueprintSchema = createInsertSchema(blueprints).omit({
  id: true,
  createdAt: true,
});

export const insertNewsletterSchema = createInsertSchema(newsletters).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email(),
});

export const insertSettingSchema = createInsertSchema(settings).omit({
  id: true,
  updatedAt: true,
});

export const insertCalculatorFeedbackSchema = createInsertSchema(calculatorFeedback).omit({
  id: true,
  createdAt: true,
}).extend({
  calculatorType: z.string().min(1),
  feedbackType: z.enum(["thumbs_up", "thumbs_down"]),
  comment: z.string().optional(),
});

export const insertOtpVerificationSchema = createInsertSchema(otpVerifications).omit({
  id: true,
  createdAt: true,
});

export const insertEmailSettingsSchema = createInsertSchema(emailSettings).omit({
  id: true,
  updatedAt: true,
}).extend({
  fromEmail: z.string().email(),
  smtpPort: z.number().min(1).max(65535),
});

export const insertEmailTemplateSchema = createInsertSchema(emailTemplates).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRoleSchema = createInsertSchema(roles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStaffSchema = createInsertSchema(staff).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export type Tag = typeof tags.$inferSelect;
export type InsertTag = z.infer<typeof insertTagSchema>;

export type Listing = typeof listings.$inferSelect;
export type InsertListing = z.infer<typeof insertListingSchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

export type Blueprint = typeof blueprints.$inferSelect;
export type InsertBlueprint = z.infer<typeof insertBlueprintSchema>;

export type Newsletter = typeof newsletters.$inferSelect;
export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;

export type Setting = typeof settings.$inferSelect;
export type InsertSetting = z.infer<typeof insertSettingSchema>;

export type CalculatorFeedback = typeof calculatorFeedback.$inferSelect;
export type InsertCalculatorFeedback = z.infer<typeof insertCalculatorFeedbackSchema>;

export type OtpVerification = typeof otpVerifications.$inferSelect;
export type InsertOtpVerification = z.infer<typeof insertOtpVerificationSchema>;

export type EmailSettings = typeof emailSettings.$inferSelect;
export type InsertEmailSettings = z.infer<typeof insertEmailSettingsSchema>;

export type EmailTemplate = typeof emailTemplates.$inferSelect;
export type InsertEmailTemplate = z.infer<typeof insertEmailTemplateSchema>;

export type Role = typeof roles.$inferSelect;
export type InsertRole = z.infer<typeof insertRoleSchema>;

export type Staff = typeof staff.$inferSelect;
export type InsertStaff = z.infer<typeof insertStaffSchema>;
