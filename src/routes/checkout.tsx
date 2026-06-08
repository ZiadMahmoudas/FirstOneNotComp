import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { useStore } from "@/lib/store-context";
import { formatPrice } from "@/lib/store-data";
import { CheckCircle2, MapPin, Phone, User, MessageSquare, CreditCard } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/checkout")({ component: CheckoutPage });

function CheckoutPage() {
  const { cartProducts, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", notes: "" });

  const shipping = cartTotal > 0 ? 25 : 0;
  const total = cartTotal + shipping;

  if (done) {
    return (
      <StoreShell>
        <div className="max-w-md mx-auto text-center glass rounded-3xl p-8 my-10">
          <div className="h-20 w-20 mx-auto rounded-full bg-success/20 grid place-items-center">
            <CheckCircle2 className="h-12 w-12 text-success" />
          </div>
          <h1 className="text-2xl font-black mt-4">تم استلام طلبك! 🎉</h1>
          <p className="text-muted-foreground mt-2">سيتم التواصل معك قريباً عبر واتساب لتأكيد الطلب</p>
          <div className="glass rounded-2xl p-4 mt-6 text-right space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">رقم الطلب</span><span className="font-bold">ORD-{Math.floor(Math.random()*9000+1000)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">الإجمالي</span><span className="font-bold gradient-text">{formatPrice(total)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">الدفع</span><span className="font-bold">عند الاستلام</span></div>
          </div>
          <div className="flex gap-2 mt-6">
            <Link to="/orders" className="flex-1 glass rounded-2xl py-3 font-bold text-sm">طلباتي</Link>
            <Link to="/" className="flex-1 bg-primary text-primary-foreground rounded-2xl py-3 font-bold text-sm glow">المتجر</Link>
          </div>
        </div>
      </StoreShell>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <StoreShell>
        <div className="text-center py-20">السلة فارغة. <Link to="/products" className="text-primary font-bold">تسوّق الآن</Link></div>
      </StoreShell>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setDone(true);
    window.scrollTo({ top: 0 });
  };

  const Field = ({ icon: Icon, label, ...p }: any) => (
    <label className="block">
      <div className="text-xs font-bold mb-1.5 text-muted-foreground">{label}</div>
      <div className="flex items-center glass rounded-2xl px-3">
        <Icon className="h-4 w-4 text-muted-foreground" />
        <input {...p} className="flex-1 bg-transparent px-3 py-3 text-sm outline-none" />
      </div>
    </label>
  );

  return (
    <StoreShell>
      <h1 className="text-2xl font-black mb-4">إتمام الطلب</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="glass rounded-3xl p-5 space-y-3">
            <h2 className="font-extrabold">بيانات العميل</h2>
            <Field icon={User} label="الاسم الكامل" required value={form.name} onChange={(e: any) => setForm({ ...form, name: e.target.value })} />
            <Field icon={Phone} label="رقم الجوال" type="tel" required value={form.phone} onChange={(e: any) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="glass rounded-3xl p-5 space-y-3">
            <h2 className="font-extrabold">عنوان التوصيل</h2>
            <Field icon={MapPin} label="المدينة" required value={form.city} onChange={(e: any) => setForm({ ...form, city: e.target.value })} />
            <Field icon={MapPin} label="العنوان التفصيلي" required value={form.address} onChange={(e: any) => setForm({ ...form, address: e.target.value })} />
            <label className="block">
              <div className="text-xs font-bold mb-1.5 text-muted-foreground">ملاحظات (اختياري)</div>
              <div className="flex items-start glass rounded-2xl px-3">
                <MessageSquare className="h-4 w-4 text-muted-foreground mt-3" />
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className="flex-1 bg-transparent px-3 py-3 text-sm outline-none resize-none" />
              </div>
            </label>
          </div>
          <div className="glass rounded-3xl p-5">
            <h2 className="font-extrabold mb-3">طريقة الدفع</h2>
            <div className="flex items-center gap-3 p-3 rounded-2xl border-2 border-primary bg-primary/10">
              <CreditCard className="h-5 w-5 text-primary" />
              <div className="flex-1">
                <div className="font-bold">الدفع عند الاستلام</div>
                <div className="text-xs text-muted-foreground">ادفع نقداً عند استلام طلبك</div>
              </div>
              <div className="h-5 w-5 rounded-full bg-primary grid place-items-center"><div className="h-2 w-2 rounded-full bg-primary-foreground" /></div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="glass rounded-3xl p-5 space-y-3 lg:sticky lg:top-24">
            <h2 className="font-extrabold">ملخص الطلب</h2>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {cartProducts.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-2 items-center text-sm">
                  <img src={product.image} className="h-10 w-10 rounded-xl object-cover" alt="" />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate">{product.name}</div>
                    <div className="text-xs text-muted-foreground">×{qty}</div>
                  </div>
                  <div className="font-bold whitespace-nowrap">{formatPrice(product.price * qty)}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">الإجمالي الفرعي</span><span>{formatPrice(cartTotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">التوصيل</span><span>{formatPrice(shipping)}</span></div>
              <div className="flex justify-between border-t border-white/10 pt-2 text-base">
                <span className="font-bold">الإجمالي</span>
                <span className="font-black gradient-text">{formatPrice(total)}</span>
              </div>
            </div>
            <button type="submit" className="w-full bg-primary text-primary-foreground rounded-2xl py-3 font-bold glow">
              تأكيد الطلب
            </button>
          </div>
        </div>
      </form>
    </StoreShell>
  );
}
