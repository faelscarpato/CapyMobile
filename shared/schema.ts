import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  apiKey: text("api_key"),
  preferences: json("preferences").$type<{
    theme: 'light' | 'dark';
    notifications: boolean;
    language: string;
  }>().default({ theme: 'dark', notifications: true, language: 'pt-BR' }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const tools = pgTable("tools", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  icon: text("icon").notNull(),
  gradient: text("gradient").notNull(),
  tags: json("tags").$type<string[]>().default([]),
  featured: boolean("featured").default(false),
  endpoint: text("endpoint"),
  isActive: boolean("is_active").default(true),
});

export const favorites = pgTable("favorites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  toolId: varchar("tool_id").notNull().references(() => tools.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  apiKey: true,
  preferences: true,
});

export const insertToolSchema = createInsertSchema(tools).omit({
  id: true,
});

export const insertFavoriteSchema = createInsertSchema(favorites).pick({
  userId: true,
  toolId: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertTool = z.infer<typeof insertToolSchema>;
export type Tool = typeof tools.$inferSelect;
export type InsertFavorite = z.infer<typeof insertFavoriteSchema>;
export type Favorite = typeof favorites.$inferSelect;
