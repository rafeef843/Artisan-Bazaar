import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.shop": { en: "Shop", ar: "المتجر" },
  "nav.cart": { en: "Cart", ar: "السلة" },
  
  // Categories
  "cat.resin": { en: "Resin Art", ar: "فن الريزين" },
  "cat.crochet": { en: "Crochet", ar: "كروشيه" },
  "cat.amigurumi": { en: "Amigurumi Toys", ar: "ألعاب أميجرومي" },
  "cat.custom": { en: "Custom Gifts", ar: "هدايا مخصصة" },
  "cat.all": { en: "All Products", ar: "كل المنتجات" },

  // Product Page
  "product.price": { en: "Price", ar: "السعر" },
  "product.addToCart": { en: "Add to Cart", ar: "أضف إلى السلة" },
  "product.materials": { en: "Materials", ar: "المواد" },
  "product.size": { en: "Size", ar: "الحجم" },
  "product.description": { en: "Description", ar: "الوصف" },
  "product.customize": { en: "Customization Note", ar: "ملاحظات التخصيص" },
  
  // Cart & Checkout
  "cart.title": { en: "Your Cart", ar: "سلة التسوق" },
  "cart.empty": { en: "Your cart is empty", ar: "سلتك فارغة" },
  "cart.total": { en: "Total", ar: "المجموع" },
  "cart.checkout": { en: "Checkout", ar: "إتمام الشراء" },
  "checkout.title": { en: "Checkout", ar: "الدفع" },
  "checkout.name": { en: "Full Name", ar: "الاسم الكامل" },
  "checkout.email": { en: "Email Address", ar: "البريد الإلكتروني" },
  "checkout.phone": { en: "Phone Number", ar: "رقم الهاتف" },
  "checkout.submit": { en: "Place Order", ar: "تأكيد الطلب" },
  "checkout.success": { en: "Order Placed Successfully!", ar: "تم استلام طلبك بنجاح!" },
  
  // General
  "loading": { en: "Loading...", ar: "جاري التحميل..." },
  "error": { en: "Something went wrong", ar: "حدث خطأ ما" },
  "footer.rights": { en: "All rights reserved", ar: "جميع الحقوق محفوظة" },
  "hero.title": { en: "Handmade with Love", ar: "صُنع بحب" },
  "hero.subtitle": { en: "Unique gifts for special moments", ar: "هدايا فريدة للحظات المميزة" },
  "btn.explore": { en: "Explore Collection", ar: "تصفح المجموعة" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  const isRTL = language === "ar";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
