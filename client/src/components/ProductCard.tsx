import { Link } from "wouter";
import { type Product } from "@shared/schema";
import { useLanguage } from "@/hooks/use-language";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();
  const { addToCart } = useCart();

  const name = language === "en" ? product.nameEn : product.nameAr;
  const price = (product.price / 100).toFixed(2);
  
  // Use first image or placeholder
  const imageUrl = product.images?.[0] || "https://images.unsplash.com/photo-1598463160477-85b46e8c7414?auto=format&fit=crop&q=80&w=600"; 
  // <!-- unsplash: handmade crochet detail -->

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group bg-card rounded-2xl overflow-hidden border border-border/40 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full"
    >
      <Link href={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-secondary">
        <img 
          src={imageUrl} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </Link>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="text-lg font-bold mb-1 text-foreground line-clamp-2 leading-tight">
            <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">
              {name}
            </Link>
          </h3>
          <p className="text-muted-foreground text-sm mb-3">
            {language === "en" ? product.category : t(`cat.${product.category.toLowerCase()}`)}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
          <span className="text-xl font-bold text-primary font-mono">
            ${price}
          </span>
          <button
            onClick={() => addToCart(product, 1)}
            className="p-2.5 rounded-xl bg-secondary text-foreground hover:bg-primary hover:text-white transition-all active:scale-95"
            aria-label={t("product.addToCart")}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
