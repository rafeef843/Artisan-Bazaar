import { useLanguage } from "@/hooks/use-language";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function Home() {
  const { t, isRTL } = useLanguage();
  const { data: products, isLoading } = useProducts();

  // Featured categories with unsplash images
  const categories = [
    { 
      id: "resin", 
      name: t("cat.resin"), 
      image: "https://images.unsplash.com/photo-1615456208037-33230a84e2a6?auto=format&fit=crop&q=80&w=400" 
      // <!-- unsplash: resin art coaster -->
    },
    { 
      id: "crochet", 
      name: t("cat.crochet"), 
      image: "https://images.unsplash.com/photo-1605218427360-36390f8549e7?auto=format&fit=crop&q=80&w=400"
      // <!-- unsplash: crochet knitting yarn -->
    },
    { 
      id: "amigurumi", 
      name: t("cat.amigurumi"), 
      image: "https://images.unsplash.com/photo-1550949363-220025f1900d?auto=format&fit=crop&q=80&w=400"
      // <!-- unsplash: cute amigurumi bear -->
    },
    { 
      id: "custom", 
      name: t("cat.custom"), 
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=400"
      // <!-- unsplash: gift box present -->
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-secondary/30">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-multiply" />
        
        <div className="container px-4 text-center relative z-10 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight ${isRTL ? "font-arabic-sans" : "font-serif"}`}
          >
            {t("hero.title")}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-xl mx-auto font-light"
          >
            {t("hero.subtitle")}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link 
              href="/shop" 
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 font-medium group"
            >
              {t("btn.explore")}
              {isRTL ? <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> : <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-background">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <Link key={cat.id} href={`/shop?category=${cat.id}`}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow"
                >
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <h3 className="text-white text-xl md:text-2xl font-bold text-center px-2 drop-shadow-md">
                      {cat.name}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/20">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            {isRTL ? "وصل حديثاً" : "New Arrivals"}
          </h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-card rounded-2xl h-80 animate-pulse border border-border/50" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products?.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link 
              href="/shop" 
              className="inline-block px-6 py-2 text-primary border border-primary/20 rounded-full hover:bg-primary hover:text-white transition-colors"
            >
              {t("cat.all")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
