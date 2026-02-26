import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "practitioner", "artist"]).default("user").notNull(),
  bio: text("bio"),
  avatar: text("avatar"),
  city: varchar("city", { length: 100 }),
  language: varchar("language", { length: 10 }).default("en"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Global tent locations
 */
export const tents = mysqlTable("tents", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  address: text("address"),
  description: text("description"),
  capacity: int("capacity"),
  amenities: text("amenities"), // JSON array
  imageUrl: text("imageUrl"),
  contactEmail: varchar("contactEmail", { length: 320 }),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Tent = typeof tents.$inferSelect;
export type InsertTent = typeof tents.$inferInsert;

/**
 * Events (moon ceremonies, dinners, workshops, etc.)
 */
export const events = mysqlTable("events", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  description: text("description"),
  eventType: mysqlEnum("eventType", ["moon_ceremony", "dinner", "workshop", "art_show", "performance", "gathering"]).notNull(),
  startTime: timestamp("startTime").notNull(),
  endTime: timestamp("endTime"),
  location: varchar("location", { length: 300 }),
  tentId: int("tentId"),
  capacity: int("capacity"),
  price: decimal("price", { precision: 10, scale: 2 }),
  isSlidingScale: boolean("isSlidingScale").default(false),
  imageUrl: text("imageUrl"),
  organizerId: int("organizerId").notNull(),
  isPublished: boolean("isPublished").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;

/**
 * Event RSVPs
 */
export const eventRsvps = mysqlTable("eventRsvps", {
  id: int("id").autoincrement().primaryKey(),
  eventId: int("eventId").notNull(),
  userId: int("userId").notNull(),
  status: mysqlEnum("status", ["attending", "maybe", "cancelled"]).default("attending"),
  paidAmount: decimal("paidAmount", { precision: 10, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type EventRsvp = typeof eventRsvps.$inferSelect;
export type InsertEventRsvp = typeof eventRsvps.$inferInsert;

/**
 * Practitioners (coaches, healers, psychics, etc.)
 */
export const practitioners = mysqlTable("practitioners", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  practitionerType: mysqlEnum("practitionerType", ["coach", "healer", "psychic", "writer", "artist", "speaker"]).notNull(),
  title: varchar("title", { length: 200 }),
  specialty: varchar("specialty", { length: 300 }),
  bio: text("bio"),
  experience: text("experience"),
  rate: decimal("rate", { precision: 10, scale: 2 }),
  isSlidingScale: boolean("isSlidingScale").default(false),
  availability: text("availability"), // JSON
  imageUrl: text("imageUrl"),
  isVerified: boolean("isVerified").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Practitioner = typeof practitioners.$inferSelect;
export type InsertPractitioner = typeof practitioners.$inferInsert;

/**
 * Marketplace listings
 */
export const marketplaceListings = mysqlTable("marketplaceListings", {
  id: int("id").autoincrement().primaryKey(),
  sellerId: int("sellerId").notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  description: text("description"),
  category: mysqlEnum("category", ["artwork", "print", "service", "workshop", "commission"]).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  isSlidingScale: boolean("isSlidingScale").default(false),
  minPrice: decimal("minPrice", { precision: 10, scale: 2 }),
  maxPrice: decimal("maxPrice", { precision: 10, scale: 2 }),
  imageUrl: text("imageUrl"),
  images: text("images"), // JSON array
  stock: int("stock").default(1),
  isAvailable: boolean("isAvailable").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MarketplaceListing = typeof marketplaceListings.$inferSelect;
export type InsertMarketplaceListing = typeof marketplaceListings.$inferInsert;

/**
 * Live shows and performances
 */
export const shows = mysqlTable("shows", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  artist: varchar("artist", { length: 200 }).notNull(),
  description: text("description"),
  genre: varchar("genre", { length: 100 }),
  showDate: timestamp("showDate").notNull(),
  venue: varchar("venue", { length: 300 }),
  tentId: int("tentId"),
  price: decimal("price", { precision: 10, scale: 2 }),
  isSlidingScale: boolean("isSlidingScale").default(true),
  imageUrl: text("imageUrl"),
  ticketsAvailable: int("ticketsAvailable"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Show = typeof shows.$inferSelect;
export type InsertShow = typeof shows.$inferInsert;

/**
 * Radio shows and podcasts
 */
export const radioShows = mysqlTable("radioShows", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  host: varchar("host", { length: 200 }),
  description: text("description"),
  category: varchar("category", { length: 100 }),
  schedule: varchar("schedule", { length: 200 }),
  streamUrl: text("streamUrl"),
  imageUrl: text("imageUrl"),
  isLive: boolean("isLive").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type RadioShow = typeof radioShows.$inferSelect;
export type InsertRadioShow = typeof radioShows.$inferInsert;

/**
 * Coffee shop menu items
 */
export const menuItems = mysqlTable("menuItems", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  category: mysqlEnum("category", ["coffee", "tea", "elixir", "food", "pastry"]).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  tentId: int("tentId"),
  imageUrl: text("imageUrl"),
  isAvailable: boolean("isAvailable").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MenuItem = typeof menuItems.$inferSelect;
export type InsertMenuItem = typeof menuItems.$inferInsert;

/**
 * Couchsurfing/hosting requests
 */
export const hostingRequests = mysqlTable("hostingRequests", {
  id: int("id").autoincrement().primaryKey(),
  guestId: int("guestId").notNull(),
  tentId: int("tentId"),
  city: varchar("city", { length: 100 }),
  startDate: timestamp("startDate").notNull(),
  endDate: timestamp("endDate").notNull(),
  guestCount: int("guestCount").default(1),
  message: text("message"),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "completed"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type HostingRequest = typeof hostingRequests.$inferSelect;
export type InsertHostingRequest = typeof hostingRequests.$inferInsert;

/**
 * Newsletter subscriptions
 */
export const newsletterSubscriptions = mysqlTable("newsletterSubscriptions", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 200 }),
  language: varchar("language", { length: 10 }).default("en"),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;
export type InsertNewsletterSubscription = typeof newsletterSubscriptions.$inferInsert;

/**
 * Gallery artworks
 */
export const artworks = mysqlTable("artworks", {
  id: int("id").autoincrement().primaryKey(),
  artistId: int("artistId").notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  description: text("description"),
  category: mysqlEnum("category", ["film", "photography", "painting", "digital", "mixed_media", "sculpture"]).notNull(),
  imageUrl: text("imageUrl").notNull(),
  year: int("year"),
  medium: varchar("medium", { length: 200 }),
  dimensions: varchar("dimensions", { length: 100 }),
  isForSale: boolean("isForSale").default(false),
  price: decimal("price", { precision: 10, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Artwork = typeof artworks.$inferSelect;
export type InsertArtwork = typeof artworks.$inferInsert;
