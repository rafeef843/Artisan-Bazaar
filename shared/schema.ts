import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  nameEn: text("name_en").notNull(),
  nameAr: text("name_ar").notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionAr: text("description_ar").notNull(),
  price: integer("price").notNull(), // stored in cents/smallest unit
  category: text("category").notNull(), // resin, crochet, amigurumi, custom
  images: text("images").array().notNull(),
  materialsEn: text("materials_en").notNull(),
  materialsAr: text("materials_ar").notNull(),
  sizeEn: text("size_en").notNull(),
  sizeAr: text("size_ar").notNull(),
  isCustomizable: boolean("is_customizable").default(false),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  status: text("status").notNull().default("pending"),
  totalAmount: integer("total_amount").notNull(),
  items: jsonb("items").notNull(), // Array of { productId, quantity, customization }
});

export const bazars = pgTable("bazars", {
  id: serial("id").primaryKey(),
  nameEn: text("name_en").notNull(),
  nameAr: text("name_ar").notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionAr: text("description_ar").notNull(),
  locationEn: text("location_en").notNull(),
  locationAr: text("location_ar").notNull(),
  dateEn: text("date_en").notNull(),
  dateAr: text("date_ar").notNull(),
  image: text("image").notNull(),
  isPast: boolean("is_past").default(false),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true });
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, status: true });
export const insertBazarSchema = createInsertSchema(bazars).omit({ id: true });

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Bazar = typeof bazars.$inferSelect;
export type InsertBazar = z.infer<typeof insertBazarSchema>;

export type CartItem = {
  product: Product;
  quantity: number;
  customization?: string;
};
