import { createFileRoute } from "@tanstack/react-router";
import { Search, Filter, Phone, MapPin, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/dashboard/orders")({
  component: OrdersPage,
});

type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";

const orders: { id: string; name: string; phone: string; location: string; total: number; items: number; status: OrderStatus; time: string }[] = [
  { id: "#1042", name: "أحمد محمد", phone: "0501234567", location: "الرياض - حي النخيل", total: 280, items: 2, status: "pending", time: "قبل ٥ د" },
  { id: "#1041", name: "سارة عبدالله", phone: "0559876543", location: "جدة - الروضة", total: 450, items: 3, status: "confirmed", time: "قبل ٢٠ د" },
  { id: "#1040", name: "خالد العتيبي", phone: "0533344455", location: "الدمام - الفيصلية", total: 130, items: 1, status: "shipped", time: "قبل ساعة" },
  { id: "#1039", name: "نورة الحربي", phone: "0567788991", location: "مكة - العزيزية", total: 720, items: 5, status: "delivered", time: "قبل ٣ ساعات" },
  { id: "#1038", name: "محمد القحطاني", phone: "0512223334", location: "الرياض - الملز", total: 95, items: 1, status: "cancelled", time: "أمس" },
];

const statusMap: Record<OrderStatus, { label: string; color: string }> = {
  pending: { label: "قيد الانتظار", color: "warning" },
  confirmed: { label: "مؤكد", color: "accent" },
  shipped: { label: "تم الشحن", color: "primary" },
  delivered: { label: "تم التسليم", color: "success" },
  cancelled: { label: "ملغي", color: "destructive" },
};

function OrdersPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">الطلبات</h1>
          <p className="text-sm text-muted-foreground mt-1">إدارة طلبات العملاء الواردة</p>
        </div>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {(["pending", "confirmed", "shipped", "delivered", "cancelled"] as OrderStatus[]).map((s) => {
          const count = orders.filter((o) => o.status === s).length;
          return (
            <button key={s} className="glass rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap hover:border-primary/40 transition">
              {statusMap[s].label}
              <span className="mr-2 text-xs px-1.5 py-0.5 rounded-full" style={{
                background: `color-mix(in oklab, var(--color-${statusMap[s].color}) 20%, transparent)`,
                color: `var(--color-${statusMap[s].color})`,
              }}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="glass rounded-2xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input placeholder="بحث برقم الطلب أو اسم العميل..." className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pr-10 pl-4 outline-none focus:border-primary/50" />
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl glass px-5 py-2.5 font-semibold">
          <Filter className="h-4 w-4" /> تصفية
        </button>
      </div>

      <div className="space-y-3">
        {orders.map((o, i) => {
          const s = statusMap[o.status];
          return (
            <div key={o.id} className="glass rounded-2xl p-5 hover:border-primary/30 transition animate-fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="h-12 w-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center font-bold">
                    {o.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold truncate">{o.name}</h3>
                      <span className="text-xs text-muted-foreground">{o.id}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {o.phone}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {o.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:gap-6">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">المنتجات</div>
                    <div className="font-bold">{o.items}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">الإجمالي</div>
                    <div className="font-bold text-primary">{o.total} ر.س</div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full font-bold whitespace-nowrap" style={{
                    background: `color-mix(in oklab, var(--color-${s.color}) 15%, transparent)`,
                    color: `var(--color-${s.color})`,
                  }}>
                    {s.label}
                  </span>
                  <button className="rounded-xl bg-success/15 text-success p-2.5 hover:bg-success/25 transition">
                    <MessageCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
