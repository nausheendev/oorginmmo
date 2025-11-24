// using the javascript_database blueprint
import {
  users,
  listings,
  categories,
  tags,
  reviews,
  blueprints,
  newsletters,
  settings,
  calculatorFeedback,
  otpVerifications,
  emailSettings,
  emailTemplates,
  roles,
  staff,
  type User,
  type InsertUser,
  type Listing,
  type InsertListing,
  type Category,
  type InsertCategory,
  type Review,
  type InsertReview,
  type Blueprint,
  type InsertBlueprint,
  type Newsletter,
  type InsertNewsletter,
  type Setting,
  type InsertSetting,
  type CalculatorFeedback,
  type InsertCalculatorFeedback,
  type OtpVerification,
  type InsertOtpVerification,
  type EmailSettings,
  type InsertEmailSettings,
  type EmailTemplate,
  type InsertEmailTemplate,
  type Role,
  type InsertRole,
  type Staff,
  type InsertStaff,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, or, like, inArray, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;

  // Listings
  getListings(filters?: {
    type?: string;
    status?: string;
    search?: string;
    categories?: string[];
    countries?: string[];
    submittedBy?: string;
  }): Promise<Listing[]>;
  getListing(id: string): Promise<Listing | undefined>;
  getListingBySlug(slug: string): Promise<Listing | undefined>;
  createListing(listing: InsertListing): Promise<Listing>;
  updateListing(id: string, data: Partial<Listing>): Promise<Listing | undefined>;
  deleteListing(id: string): Promise<void>;

  // Categories
  getCategories(type?: string): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Reviews
  getReviewsByListing(listingId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;

  // Blueprints
  getBlueprintsByUser(userId: string): Promise<Blueprint[]>;
  getBlueprintsByEmail(email: string): Promise<Blueprint[]>;
  createBlueprint(blueprint: InsertBlueprint): Promise<Blueprint>;
  updateBlueprint(id: string, data: Partial<Blueprint>): Promise<Blueprint | undefined>;

  // Newsletter
  getNewsletter(email: string): Promise<Newsletter | undefined>;
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;

  // Settings
  getSetting(key: string): Promise<Setting | undefined>;
  updateSetting(key: string, value: string): Promise<Setting>;

  // Calculator Feedback
  createCalculatorFeedback(feedback: InsertCalculatorFeedback): Promise<CalculatorFeedback>;

  // OTP Verifications  
  createOTP(otp: InsertOtpVerification): Promise<OtpVerification>;
  getOTPByEmail(email: string, type: string): Promise<OtpVerification | undefined>;
  verifyOTP(email: string, otp: string, type: string): Promise<boolean>;
  deleteExpiredOTPs(): Promise<void>;

  // Email Settings
  getActiveEmailSettings(): Promise<EmailSettings | undefined>;
  getEmailSettings(): Promise<EmailSettings[]>;
  createEmailSettings(settings: InsertEmailSettings): Promise<EmailSettings>;
  updateEmailSettings(id: string, data: Partial<EmailSettings>): Promise<EmailSettings | undefined>;

  // Email Templates
  getEmailTemplates(): Promise<EmailTemplate[]>;
  getEmailTemplateBySlug(slug: string): Promise<EmailTemplate | undefined>;
  createEmailTemplate(template: InsertEmailTemplate): Promise<EmailTemplate>;
  updateEmailTemplate(id: string, data: Partial<EmailTemplate>): Promise<EmailTemplate | undefined>;
  deleteEmailTemplate(id: string): Promise<void>;

  // Roles
  getRoles(): Promise<Role[]>;
  getRole(id: string): Promise<Role | undefined>;
  createRole(role: InsertRole): Promise<Role>;
  updateRole(id: string, data: Partial<Role>): Promise<Role | undefined>;
  deleteRole(id: string): Promise<void>;

  // Staff
  getStaff(): Promise<Staff[]>;
  getStaffByUserId(userId: string): Promise<Staff | undefined>;
  createStaff(staffMember: InsertStaff): Promise<Staff>;
  updateStaff(id: string, data: Partial<Staff>): Promise<Staff | undefined>;
  deleteStaff(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(data)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Listings
  async getListings(filters?: {
    type?: string;
    status?: string;
    search?: string;
    categories?: string[];
    countries?: string[];
    submittedBy?: string;
  }): Promise<Listing[]> {
    let query = db.select().from(listings);
    const conditions = [];

    if (filters?.type) {
      conditions.push(eq(listings.type, filters.type as any));
    }

    if (filters?.status) {
      conditions.push(eq(listings.status, filters.status as any));
    } else if (!filters?.submittedBy) {
      // Default to approved listings only (unless filtering by user)
      conditions.push(eq(listings.status, 'approved'));
    }

    if (filters?.submittedBy) {
      conditions.push(eq(listings.submittedBy, filters.submittedBy));
    }

    if (filters?.search) {
      conditions.push(
        or(
          like(listings.name, `%${filters.search}%`),
          like(listings.shortDescription, `%${filters.search}%`)
        )
      );
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }

    return await query;
  }

  async getListing(id: string): Promise<Listing | undefined> {
    const [listing] = await db.select().from(listings).where(eq(listings.id, id));
    return listing || undefined;
  }

  async getListingBySlug(slug: string): Promise<Listing | undefined> {
    const [listing] = await db.select().from(listings).where(eq(listings.slug, slug));
    return listing || undefined;
  }

  async createListing(insertListing: InsertListing): Promise<Listing> {
    const [listing] = await db
      .insert(listings)
      .values(insertListing as any)
      .returning();
    return listing;
  }

  async updateListing(id: string, data: Partial<Listing>): Promise<Listing | undefined> {
    const [listing] = await db
      .update(listings)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(listings.id, id))
      .returning();
    return listing || undefined;
  }

  async deleteListing(id: string): Promise<void> {
    await db.delete(listings).where(eq(listings.id, id));
  }

  // Categories
  async getCategories(type?: string): Promise<Category[]> {
    if (type) {
      return await db.select().from(categories).where(eq(categories.listingType, type as any));
    }
    return await db.select().from(categories);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db
      .insert(categories)
      .values(insertCategory)
      .returning();
    return category;
  }

  // Reviews
  async getReviewsByListing(listingId: string): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.listingId, listingId));
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const [review] = await db
      .insert(reviews)
      .values(insertReview)
      .returning();

    // Update listing average rating
    const listingReviews = await this.getReviewsByListing(insertReview.listingId);
    const avgRating = Math.round(
      listingReviews.reduce((sum, r) => sum + r.rating, 0) / listingReviews.length
    );

    await db
      .update(listings)
      .set({
        averageRating: avgRating,
        totalReviews: listingReviews.length,
      })
      .where(eq(listings.id, insertReview.listingId));

    return review;
  }

  // Blueprints
  async getBlueprintsByUser(userId: string): Promise<Blueprint[]> {
    return await db.select().from(blueprints).where(eq(blueprints.userId, userId));
  }

  async getBlueprintsByEmail(email: string): Promise<Blueprint[]> {
    return await db.select().from(blueprints).where(eq(blueprints.email, email));
  }

  async createBlueprint(insertBlueprint: InsertBlueprint): Promise<Blueprint> {
    const [blueprint] = await db
      .insert(blueprints)
      .values(insertBlueprint)
      .returning();
    return blueprint;
  }

  async updateBlueprint(id: string, data: Partial<Blueprint>): Promise<Blueprint | undefined> {
    const [blueprint] = await db
      .update(blueprints)
      .set(data)
      .where(eq(blueprints.id, id))
      .returning();
    return blueprint || undefined;
  }

  // Newsletter
  async getNewsletter(email: string): Promise<Newsletter | undefined> {
    const [newsletter] = await db.select().from(newsletters).where(eq(newsletters.email, email));
    return newsletter || undefined;
  }

  async createNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const [newsletter] = await db
      .insert(newsletters)
      .values(insertNewsletter)
      .returning();
    return newsletter;
  }

  // Settings
  async getSetting(key: string): Promise<Setting | undefined> {
    const [setting] = await db.select().from(settings).where(eq(settings.key, key));
    return setting || undefined;
  }

  async updateSetting(key: string, value: string): Promise<Setting> {
    const existing = await this.getSetting(key);
    
    if (existing) {
      const [updated] = await db
        .update(settings)
        .set({ value, updatedAt: new Date() })
        .where(eq(settings.key, key))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(settings)
        .values({ key, value })
        .returning();
      return created;
    }
  }

  // Calculator Feedback
  async createCalculatorFeedback(insertFeedback: InsertCalculatorFeedback): Promise<CalculatorFeedback> {
    const [feedback] = await db
      .insert(calculatorFeedback)
      .values({
        ...insertFeedback,
        userAgent: insertFeedback.userAgent,
      })
      .returning();
    return feedback;
  }

  // OTP Verifications
  async createOTP(insertOtp: InsertOtpVerification): Promise<OtpVerification> {
    const [otp] = await db
      .insert(otpVerifications)
      .values(insertOtp)
      .returning();
    return otp;
  }

  async getOTPByEmail(email: string, type: string): Promise<OtpVerification | undefined> {
    const [otp] = await db
      .select()
      .from(otpVerifications)
      .where(and(eq(otpVerifications.email, email), eq(otpVerifications.type, type as any)))
      .orderBy(sql`${otpVerifications.createdAt} DESC`)
      .limit(1);
    return otp || undefined;
  }

  async verifyOTP(email: string, otpCode: string, type: string): Promise<boolean> {
    const otp = await this.getOTPByEmail(email, type);
    
    if (!otp || otp.verified) {
      return false;
    }

    if (new Date() > otp.expiresAt) {
      return false;
    }

    if (otp.otp !== otpCode) {
      return false;
    }

    // Mark OTP as verified
    await db
      .update(otpVerifications)
      .set({ verified: true })
      .where(eq(otpVerifications.id, otp.id));

    return true;
  }

  async deleteExpiredOTPs(): Promise<void> {
    await db
      .delete(otpVerifications)
      .where(sql`${otpVerifications.expiresAt} < NOW()`);
  }

  // Email Settings
  async getActiveEmailSettings(): Promise<EmailSettings | undefined> {
    const [settings] = await db
      .select()
      .from(emailSettings)
      .where(eq(emailSettings.isActive, true))
      .limit(1);
    return settings || undefined;
  }

  async getEmailSettings(): Promise<EmailSettings[]> {
    return await db.select().from(emailSettings);
  }

  async createEmailSettings(insertSettings: InsertEmailSettings): Promise<EmailSettings> {
    const [settings] = await db
      .insert(emailSettings)
      .values(insertSettings)
      .returning();
    return settings;
  }

  async updateEmailSettings(id: string, data: Partial<EmailSettings>): Promise<EmailSettings | undefined> {
    const [settings] = await db
      .update(emailSettings)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(emailSettings.id, id))
      .returning();
    return settings || undefined;
  }

  // Email Templates
  async getEmailTemplates(): Promise<EmailTemplate[]> {
    return await db.select().from(emailTemplates);
  }

  async getEmailTemplateBySlug(slug: string): Promise<EmailTemplate | undefined> {
    const [template] = await db
      .select()
      .from(emailTemplates)
      .where(eq(emailTemplates.slug, slug));
    return template || undefined;
  }

  async createEmailTemplate(insertTemplate: InsertEmailTemplate): Promise<EmailTemplate> {
    const [template] = await db
      .insert(emailTemplates)
      .values(insertTemplate)
      .returning();
    return template;
  }

  async updateEmailTemplate(id: string, data: Partial<EmailTemplate>): Promise<EmailTemplate | undefined> {
    const [template] = await db
      .update(emailTemplates)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(emailTemplates.id, id))
      .returning();
    return template || undefined;
  }

  async deleteEmailTemplate(id: string): Promise<void> {
    await db.delete(emailTemplates).where(eq(emailTemplates.id, id));
  }

  // Roles
  async getRoles(): Promise<Role[]> {
    return await db.select().from(roles);
  }

  async getRole(id: string): Promise<Role | undefined> {
    const [role] = await db.select().from(roles).where(eq(roles.id, id));
    return role || undefined;
  }

  async createRole(insertRole: InsertRole): Promise<Role> {
    const [role] = await db
      .insert(roles)
      .values(insertRole)
      .returning();
    return role;
  }

  async updateRole(id: string, data: Partial<Role>): Promise<Role | undefined> {
    const [role] = await db
      .update(roles)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(roles.id, id))
      .returning();
    return role || undefined;
  }

  async deleteRole(id: string): Promise<void> {
    await db.delete(roles).where(eq(roles.id, id));
  }

  // Staff
  async getStaff(): Promise<Staff[]> {
    return await db.select().from(staff);
  }

  async getStaffByUserId(userId: string): Promise<Staff | undefined> {
    const [staffMember] = await db
      .select()
      .from(staff)
      .where(eq(staff.userId, userId));
    return staffMember || undefined;
  }

  async createStaff(insertStaff: InsertStaff): Promise<Staff> {
    const [staffMember] = await db
      .insert(staff)
      .values(insertStaff)
      .returning();
    return staffMember;
  }

  async updateStaff(id: string, data: Partial<Staff>): Promise<Staff | undefined> {
    const [staffMember] = await db
      .update(staff)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(staff.id, id))
      .returning();
    return staffMember || undefined;
  }

  async deleteStaff(id: string): Promise<void> {
    await db.delete(staff).where(eq(staff.id, id));
  }
}

export const storage = new DatabaseStorage();
