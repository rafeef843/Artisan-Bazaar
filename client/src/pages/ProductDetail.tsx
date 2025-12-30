import { useRoute, useLocation } from "wouter";
import { useProduct } from "@/hooks/use-products";
import { useLanguage } from "@/hooks/use-language";
import { useCart } from "@/hooks/use-cart";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const [, setLocation] = useLocation();
  const id = params ? parseInt(params.id) : 0;
  const { data: product, isLoading } = useProduct(id);
  const { t, language, isRTL } = useLanguage();
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState("");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">{t("loading")}</div>;
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Product not found</div>;
  }

  const name = language === "en" ? product.nameEn : product.nameAr;
  const description = language === "en" ? product.descriptionEn : product.descriptionAr;
  const materials = language === "en" ? product.materialsEn : product.materialsAr;
  const size = language === "en" ? product.sizeEn : product.sizeAr;
  const price = (product.price / 100).toFixed(2);
  const images = product.images.length > 0 ? product.images : ["https://images.unsplash.com/photo-1598463160477-85b46e8c7414?auto=format&fit=crop&q=80&w=800"];

  const handleAddToCart = () => {
    addToCart(product, quantity, customText);
    setLocation("/cart");
  };

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb-ish back button */}
        <button 
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
        >
          {isRTL ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
          {t("nav.shop")}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Images Section */}
          <div className="space-y-4">
            <motion.div 
              layoutId={`product-image-${product.id}`}
              className="aspect-square bg-secondary rounded-3xl overflow-hidden shadow-sm"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImageIndex}
                  src={images[activeImageIndex]} 
                  alt={name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </motion.div>
            
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto py-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`
                      relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all
                      ${activeImageIndex === idx ? "border-primary ring-2 ring-primary/20" : "border-transparent opacity-70 hover:opacity-100"}
                    `}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              {name}
            </h1>
            
            <div className="text-3xl font-mono text-primary font-bold mb-8">
              ${price}
            </div>

            <div className="prose prose-purple max-w-none mb-8 text-muted-foreground leading-relaxed">
              <p>{description}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8 p-6 bg-secondary/30 rounded-2xl border border-border/50">
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t("product.materials")}</h3>
                <p className="text-sm text-muted-foreground">{materials}</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t("product.size")}</h3>
                <p className="text-sm text-muted-foreground">{size}</p>
              </div>
            </div>

            {product.isCustomizable && (
              <div className="mb-8">
                <label className="block font-medium mb-2">{t("product.customize")}</label>
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full p-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  rows={3}
                  placeholder={language === "en" ? "Enter name or special request..." : "أدخل الاسم أو طلب خاص..."}
                />
              </div>
            )}

            <div className="mt-auto pt-8 border-t border-border space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-xl bg-background">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:text-primary transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:text-primary transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 px-6 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {t("product.addToCart")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
