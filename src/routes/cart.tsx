import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { useStore } from "@/lib/store-context";
import { formatPrice, coupons } from "@/lib/store-data";
import { Minus, Plus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const { cartProducts, updateQty, removeFromCart, cartTotal } = useStore();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<typeof coupons[number] | null>(null);
  const [err, setErr] = useState("");

  const apply = () => {
    const found = coupons.find((c) => c.code.toLowerCase() === code.trim().toLowerCase());
    if (!found) { setErr("كود غير صحيح"); setApplied(null); return; }
    setApplied(found); setErr("");
  };

  const discount = applied ? (applied.type === "percent" ? Math.round(cartTotal * applied.discount / 100) : applied.discount) : 0;
  const shipping = cartTotal > 0 ? 25 : 0;
  const total = Math.max(0, cartTotal - discount) + shipping;

  if (cartProducts.length === 0) {
    return (
      <StoreShell>
        <div className="text-center py-20 glass rounded-3xl">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground" />
          <h1 className="text-2xl font-black mt-4">سلتك فارغة</h1>
          <p className="text-muted-foreground mt-2">ابدأ التسوّق واكتشف عروضنا المميزة</p>
          <Link to="/products" className="inline-block mt-6 bg-primary text-primary-foreground rounded-2xl px-6 py-3 font-bold glow">
            تصفح المنتجات
          </Link>
        </div>
      </StoreShell>
    );
  }

  return (
    <StoreShell>
      <h1 className="text-2xl font-black mb-4">سلة المشتريات ({cartProducts.length})</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {cartProducts.map(({ product, qty }) => (
            <div key={product.id} className="glass rounded-3xl p-3 flex gap-3 items-center">
              <img src={product.image} alt="" className="h-20 w-20 rounded-2xl object-cover" />
              <div className="flex-1 min-w-0">
                <Link to="/product/$id" params={{ id: product.id }} className="font-bold line-clamp-1 hover:text-primary">{product.name}</Link>
                <div className="text-sm text-primary font-extrabold mt-1">{formatPrice(product.price)}</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center glass rounded-xl">
                    <button onClick={() => updateQty(product.id, qty - 1)} className="p-2"><Minus className="h-3 w-3" /></button>
                    <span className="px-3 text-sm font-bold">{qty}</span>
                    <button onClick={() => updateQty(product.id, qty + 1)} className="p-2"><Plus className="h-3 w-3" /></button>
                  </div>
                  <button onClick={() => removeFromCart(product.id)} className="p-2 rounded-xl glass text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="text-sm font-extrabold whitespace-nowrap">{formatPrice(product.price * qty)}</div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1 space-y-3">
          <div className="glass rounded-3xl p-4 space-y-3 lg:sticky lg:top-24">
            <div className="font-extrabold">كود الخصم</div>
            <div className="flex gap-2">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="WELCOME10" className="flex-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-sm outline-none focus:border-primary" />
              <button onClick={apply} className="px-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm">تطبيق</button>
            </div>
            {err && <div className="text-xs text-destructive">{err}</div>}
            {applied && <div className="text-xs text-success flex items-center gap-1"><Tag className="h-3 w-3" /> تم تطبيق {applied.code}</div>}

            <div className="border-t border-white/10 pt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">الإجمالي الفرعي</span><span className="font-bold">{formatPrice(cartTotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">التوصيل</span><span className="font-bold">{formatPrice(shipping)}</span></div>
              {discount > 0 && <div className="flex justify-between text-success"><span>الخصم</span><span className="font-bold">-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between border-t border-white/10 pt-2 text-base">
                <span className="font-bold">الإجمالي</span>
                <span className="font-black gradient-text">{formatPrice(total)}</span>
              </div>
            </div>
            <Link to="/checkout" className="block text-center bg-primary text-primary-foreground rounded-2xl py-3 font-bold glow">
              متابعة الدفع
            </Link>
          </div>
        </div>
      </div>
    </StoreShell>
  );
}
