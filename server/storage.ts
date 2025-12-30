import { products, orders, bazars, type Product, type InsertProduct, type Order, type InsertOrder, type Bazar, type InsertBazar } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProducts(category?: string): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  createProduct(product: InsertProduct): Promise<Product>;
  getBazars(): Promise<Bazar[]>;
  createBazar(bazar: InsertBazar): Promise<Bazar>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(category?: string): Promise<Product[]> {
    if (category) {
      return await db.select().from(products).where(eq(products.category, category));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(insertOrder).returning();
    return order;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async getBazars(): Promise<Bazar[]> {
    return await db.select().from(bazars);
  }

  async createBazar(insertBazar: InsertBazar): Promise<Bazar> {
    const [bazar] = await db.insert(bazars).values(insertBazar).returning();
    return bazar;
  }
}

export const storage = new DatabaseStorage();
