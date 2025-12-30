import { useLanguage } from "@/hooks/use-language";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { useLocation, useSearch } from "wouter";
import { motion } from "framer-motion";

export default function Shop() {
  const { t } = useLanguage();
  const [location] = useLocation();
  const searchStr = useSearch();
  const searchParams = new URLSearchParams(searchStr);
  const activeCategory = searchParams.get("category");

  const { data: products, isLoading, error } = useProducts(activeCategory || undefined);

  const categories = [
    { id: undefined, label: t("cat.all") },
    { id: "resin", label: t("cat.resin") },
    { id: "crochet", label: t("cat.crochet") },
    { id: "amigurumi", label: t("cat.amigurumi") },
    { id: "custom", label: t("cat.custom") },
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">{t("nav.shop")}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("hero.subtitle")}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory || (cat.id === undefined && !activeCategory);
            return (
              <a 
                key={cat.label} 
                href={cat.id ? `/shop?category=${cat.id}` : '/shop'}
                className={`
                  px-6 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105" 
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}
                `}
              >
                {cat.label}
              </a>
            );
          })}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-card rounded-2xl h-96 animate-pulse border border-border/50" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 text-destructive">
            {t("error")}
          </div>
        ) : products?.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            No products found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products?.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
