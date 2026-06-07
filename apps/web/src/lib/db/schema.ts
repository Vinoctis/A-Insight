import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const industries = sqliteTable("industries", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  nameEn: text("name_en"),
  templateId: text("template_id"),
  chainData: text("chain_data").notNull(),
  notes: text("notes"),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const companyCache = sqliteTable("company_cache", {
  symbol: text("symbol").primaryKey(),
  name: text("name").notNull(),
  exchange: text("exchange"),
  metricsJson: text("metrics_json"),
  revenueBreakdown: text("revenue_breakdown"),
  fetchedAt: integer("fetched_at", { mode: "timestamp" }).notNull(),
});

export const companyNotes = sqliteTable("company_notes", {
  id: text("id").primaryKey(),
  symbol: text("symbol").notNull(),
  industryId: text("industry_id").references(() => industries.id),
  content: text("content"),
  rating: integer("rating"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const keyVariables = sqliteTable("key_variables", {
  id: text("id").primaryKey(),
  industryId: text("industry_id")
    .notNull()
    .references(() => industries.id),
  name: text("name").notNull(),
  dataSourceKey: text("data_source_key"),
  unit: text("unit"),
  currentValue: real("current_value"),
  trend: text("trend"),
  lastUpdated: integer("last_updated", { mode: "timestamp" }),
});

export const watchlist = sqliteTable("watchlist", {
  symbol: text("symbol").primaryKey(),
  name: text("name").notNull(),
  addedAt: integer("added_at", { mode: "timestamp" }).notNull(),
});

export const stocks = sqliteTable("stocks", {
  symbol: text("symbol").primaryKey(),
  name: text("name").notNull(),
  exchange: text("exchange").notNull(),
  industry: text("industry"),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
