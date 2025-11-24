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
  }): Promise<Listing[]> {
    let query = db.select().from(listings);
    const conditions = [];

    if (filters?.type) {
      conditions.push(eq(listings.type, filters.type as any));
    }

    if (filters?.status) {
      conditions.push(eq(listings.status, filters.status as any));
    } else {
      // Default to approved listings only
      conditions.push(eq(listings.status, 'approved'));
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
      .values(insertListing)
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
}

export const storage = new DatabaseStorage();
