import { useLanguage } from "@/hooks/use-language";
import { Instagram, Facebook, Mail } from "lucide-react";

export function Footer() {
  const { t, language } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary/30 border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className={`text-2xl font-bold text-primary ${language === "ar" ? "font-arabic-sans" : "font-serif"}`}>
              {language === "en" ? "Handmade Haven" : "ملاذ الحرف"}
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-xs">
              {t("hero.subtitle")}
            </p>
          </div>

          {/* Links (Placeholder) */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t("nav.shop")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{t("cat.resin")}</li>
              <li>{t("cat.crochet")}</li>
              <li>{t("cat.amigurumi")}</li>
              <li>{t("cat.custom")}</li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{language === "en" ? "Connect" : "تواصل معنا"}</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white shadow-sm text-primary hover:scale-110 transition-transform">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white shadow-sm text-primary hover:scale-110 transition-transform">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white shadow-sm text-primary hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© {year} {language === "en" ? "Handmade Haven" : "ملاذ الحرف"}. {t("footer.rights")}.</p>
        </div>
      </div>
    </footer>
  );
}
