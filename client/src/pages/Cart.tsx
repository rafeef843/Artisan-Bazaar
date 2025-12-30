import { useCart } from "@/hooks/use-cart";
import { useLanguage } from "@/hooks/use-language";
import { Link } from "wouter";
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useCreateOrder } from "@/hooks/use-products";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertOrderSchema } from "@shared/schema";
import { z } from "zod";

// Create a client-side schema for validation that coerces totalAmount
const checkoutSchema = insertOrderSchema.extend({
  // Override items to be compatible with form handling if needed, 
  // but we usually just submit the cart data separately
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function Cart() {
  const { items, removeFromCart, cartTotal, clearCart } = useCart();
  const { t, language, isRTL } = useLanguage();
  const { toast } = useToast();
  const createOrder = useCreateOrder();
  
  const [step, setStep] = useState<"cart" | "checkout">("cart");

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      totalAmount: 0,
      items: [],
    }
  });

  const onSubmit = async (data: any) => {
    try {
      // Construct the payload properly
      const orderPayload = {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        totalAmount: Math.round(cartTotal * 100), // Convert to cents
        items: items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          customization: item.customization,
          priceSnapshot: item.product.price
        }))
      };

      await createOrder.mutateAsync(orderPayload);
      
      clearCart();
      toast({
        title: t("checkout.success"),
        description: language === "en" ? "We will contact you shortly." : "سنتواصل معك قريباً.",
      });
      setStep("cart"); // Reset or redirect
      window.location.href = "/";
    } catch (error) {
      toast({
        variant: "destructive",
        title: t("error"),
        description: (error as Error).message,
      });
    }
  };

  if (items.length === 0 && step === "cart") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-6 text-muted-foreground">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold mb-2">{t("cart.empty")}</h2>
        <p className="text-muted-foreground mb-8 max-w-sm">
          {language === "en" 
            ? "Looks like you haven't found the perfect gift yet." 
            : "يبدو أنك لم تجد الهدية المثالية بعد."}
        </p>
        <Link href="/shop" className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
          {t("nav.shop")}
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">
          {step === "cart" ? t("cart.title") : t("checkout.title")}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {step === "cart" ? (
              // Cart Items List
              <div className="space-y-4">
                {items.map((item, index) => {
                  const product = item.product;
                  const name = language === "en" ? product.nameEn : product.nameAr;
                  const img = product.images?.[0] || "https://images.unsplash.com/photo-1598463160477-85b46e8c7414?auto=format&fit=crop&q=80&w=200";

                  return (
                    <div key={index} className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-sm">
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                        <img src={img} alt={name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold line-clamp-1">{name}</h3>
                          <button 
                            onClick={() => removeFromCart(index)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {item.customization && (
                          <p className="text-xs text-muted-foreground mt-1 bg-secondary/50 p-1 rounded inline-block">
                            "{item.customization}"
                          </p>
                        )}
                        <div className="mt-auto flex justify-between items-end">
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                          <p className="font-mono font-bold text-primary">
                            ${((product.price * item.quantity) / 100).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              // Checkout Form
              <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                <form id="checkout-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">{t("checkout.name")}</label>
                    <input 
                      {...form.register("customerName")}
                      className="w-full p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="Jane Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">{t("checkout.email")}</label>
                    <input 
                      {...form.register("customerEmail")}
                      type="email"
                      className="w-full p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="jane@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">{t("checkout.phone")}</label>
                    <input 
                      {...form.register("customerPhone")}
                      type="tel"
                      className="w-full p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="+123456789"
                      required
                    />
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm sticky top-24">
              <h3 className="font-semibold mb-4 text-lg border-b border-border pb-2">{t("cart.total")}</h3>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${(cartTotal / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-bold text-xl text-foreground pt-4 border-t border-border">
                  <span>Total</span>
                  <span>${(cartTotal / 100).toFixed(2)}</span>
                </div>
              </div>

              {step === "cart" ? (
                <button
                  onClick={() => setStep("checkout")}
                  className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
                >
                  {t("cart.checkout")}
                  {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              ) : (
                <div className="space-y-3">
                  <button
                    form="checkout-form"
                    disabled={createOrder.isPending}
                    type="submit"
                    className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {createOrder.isPending ? t("loading") : t("checkout.submit")}
                  </button>
                  <button
                    onClick={() => setStep("cart")}
                    type="button"
                    className="w-full py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Back to Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
