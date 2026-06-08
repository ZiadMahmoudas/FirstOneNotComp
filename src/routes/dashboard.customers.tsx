import { createFileRoute } from "@tanstack/react-router";
import { Search, Phone, Award, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/dashboard/customers")({
  component: CustomersPage,
});

const customers = [
  { name: "أحمد محمد", phone: "0501234567", orders: 12, spent: 3450, points: 245 },
  { name: "سارة عبدالله", phone: "0559876543", orders: 8, spent: 2180, points: 180 },
  { name: "خالد العتيبي", phone: "0533344455", orders: 24, spent: 7820, points: 520 },
  { name: "نورة الحربي", phone: "0567788991", orders: 5, spent: 980, points: 75 },
  { name: "محمد القحطاني", phone: "0512223334", orders: 15, spent: 4200, points: 310 },
  { name: "فاطمة الزهراني", phone: "0598765432", orders: 18, spent: 5340, points: 410 },
];

function CustomersPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">العملاء</h1>
          <p className="text-sm text-muted-foreground mt-1">{customers.length} عميل مسجل</p>
        </div>
      </div>

      <div className="glass rounded-2xl p-4">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input placeholder="ابحث برقم الهاتف أو الاسم..." className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pr-10 pl-4 outline-none focus:border-primary/50" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customers.map((c, i) => (
          <div key={c.phone} className="glass rounded-2xl p-5 hover:border-primary/40 transition animate-fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 rounded-2xl bg-primary/20 text-primary flex items-center justify-center text-xl font-bold">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold truncate">{c.name}</h3>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Phone className="h-3 w-3" /> {c.phone}
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/5 py-2.5">
                <ShoppingBag className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
                <div className="text-sm font-bold">{c.orders}</div>
                <div className="text-[10px] text-muted-foreground">طلب</div>
              </div>
              <div className="rounded-xl bg-primary/10 py-2.5">
                <div className="text-sm font-bold text-primary">{c.spent}</div>
                <div className="text-[10px] text-muted-foreground">ر.س إنفاق</div>
              </div>
              <div className="rounded-xl bg-accent/10 py-2.5">
                <Award className="h-4 w-4 mx-auto text-accent mb-1" />
                <div className="text-sm font-bold text-accent">{c.points}</div>
                <div className="text-[10px] text-muted-foreground">نقطة</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
