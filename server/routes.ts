import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existing = await storage.getProducts();
  if (existing.length === 0) {
    const seedBazars = [
      {
        nameEn: "Crafts & Markets Fair",
        nameAr: "معرض الحرف واليدويات",
        descriptionEn: "Annual crafts festival showcasing handmade items from local artisans.",
        descriptionAr: "مهرجان الحرف السنوي يعرض الأشياء المصنوعة يدويًا من الحرفيين المحليين.",
        locationEn: "Downtown Community Center, Main Hall",
        locationAr: "مركز المجتمع في وسط المدينة، الصالة الرئيسية",
        dateEn: "March 15 - 17, 2024",
        dateAr: "١٥ - ١٧ مارس ٢٠٢٤",
        image: "https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800"
      },
      {
        nameEn: "Spring Gift Bazaar",
        nameAr: "بازار الهدايا الربيعي",
        descriptionEn: "Seasonal bazaar featuring unique gifts and handcrafted goods.",
        descriptionAr: "بازار موسمي يعرض هدايا فريدة وسلع مصنوعة يدويًا.",
        locationEn: "Central Market Square",
        locationAr: "ساحة السوق المركزية",
        dateEn: "April 1 - 8, 2024",
        dateAr: "١ - ٨ أبريل ٢٠٢٤",
        image: "https://images.unsplash.com/photo-1609708536573-bc67cbbf1d7e?w=800"
      }
    ];

    const seedProducts = [
      {
        nameEn: "Blue Ocean Resin Tray",
        nameAr: "صينية ريزين أوشن بلو",
        descriptionEn: "Handcrafted resin tray with ocean wave effects. Perfect for serving or decor.",
        descriptionAr: "صينية ريزين مصنوعة يدويًا بتأثيرات أمواج المحيط. مثالية للتقديم أو الديكور.",
        price: 4500, // 45.00
        category: "resin",
        images: ["https://images.unsplash.com/photo-1615486511484-92e172cc416d?w=800"],
        materialsEn: "Epoxy Resin, Pigments, Wood",
        materialsAr: "ريزين إيبوكسي، أصباغ، خشب",
        sizeEn: "30cm diameter",
        sizeAr: "قطر ٣٠ سم",
        isCustomizable: true
      },
      {
        nameEn: "Handmade Crochet Scarf",
        nameAr: "وشاح كروشيه يدوي",
        descriptionEn: "Soft and warm wool scarf, available in multiple colors.",
        descriptionAr: "وشاح صوف ناعم ودافئ، متوفر بألوان متعددة.",
        price: 3000,
        category: "crochet",
        images: ["https://images.unsplash.com/photo-1584687586116-43224b172d5c?w=800"],
        materialsEn: "100% Wool Yarn",
        materialsAr: "١٠٠٪ خيط صوف",
        sizeEn: "150cm x 20cm",
        sizeAr: "١٥٠ سم × ٢٠ سم",
        isCustomizable: false
      },
      {
        nameEn: "Cute Bunny Amigurumi",
        nameAr: "أرنب أميجرومي لطيف",
        descriptionEn: "Adorable handmade bunny doll, safe for kids.",
        descriptionAr: "دمية أرنب مصنوعة يدويًا، آمنة للأطفال.",
        price: 2500,
        category: "amigurumi",
        images: ["https://images.unsplash.com/photo-1550949352-7e9b04856037?w=800"],
        materialsEn: "Cotton Yarn, Safety Eyes, Fiberfill",
        materialsAr: "خيط قطن، عيون آمنة، حشوة فايبر",
        sizeEn: "20cm height",
        sizeAr: "ارتفاع ٢٠ سم",
        isCustomizable: true
      },
      {
        nameEn: "Custom Name Resin Keychains",
        nameAr: "ميداليات ريزين بالاسم",
        descriptionEn: "Personalized keychains with your name and choice of colors.",
        descriptionAr: "ميداليات مخصصة باسمك واختيارك للألوان.",
        price: 1500,
        category: "custom",
        images: ["https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=800"],
        materialsEn: "Resin, Gold Flakes, Metal Keyring",
        materialsAr: "ريزين، رقائق ذهبية، حلقة مفاتيح معدنية",
        sizeEn: "5cm letter",
        sizeAr: "حرف ٥ سم",
        isCustomizable: true
      }
    ];

    for (const p of seedProducts) {
      await storage.createProduct(p);
    }
    for (const b of seedBazars) {
      await storage.createBazar(b);
    }
    console.log("Seeded database with products and bazars");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await seedDatabase();

  app.get(api.products.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const products = await storage.getProducts(category);
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      throw err;
    }
  });

  app.get(api.bazars.list.path, async (req, res) => {
    const allBazars = await storage.getBazars();
    res.json(allBazars);
  });

  return httpServer;
}
