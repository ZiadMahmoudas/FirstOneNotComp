import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, DollarSign, ShoppingBag, CreditCard, Receipt, Download } from "lucide-react";

export const Route = createFileRoute("/dashboard/sales")({
  component: SalesPage,
});

const kpis = [
  { label: "مبيعات اليوم", value: "٤٬٢٥٠", suffix: "ر.س", icon: DollarSign, color: "primary" },
  { label: "عمليات بيع", value: "٤٢", icon: ShoppingBag, color: "accent" },
  { label: "متوسط الفاتورة", value: "١٠١", suffix: "ر.س", icon: Receipt, color: "primary" },
  { label: "نمو الأسبوع", value: "+١٨٪", icon: TrendingUp, color: "success" },
];

const sales = [
  { id: "S-10248", customer: "أحمد محمد", items: 3, total: 450, method: "نقدي", time: "قبل ٥ د", status: "completed" },
  { id: "S-10247", customer: "سارة علي", items: 1, total: 130, method: "بطاقة", time: "قبل ١٢ د", status: "completed" },
  { id: "S-10246", customer: "زائر", items: 2, total: 80, method: "نقدي", time: "قبل ٢٥ د", status: "completed" },
  { id: "S-10245", customer: "محمد خالد", items: 5, total: 820, method: "تحويل", time: "قبل ساعة", status: "completed" },
  { id: "S-10244", customer: "نورا سعد", items: 1, total: 35, method: "نقدي", time: "قبل ساعة", status: "refunded" },
  { id: "S-10243", customer: "خالد عمر", items: 4, total: 560, method: "بطاقة", time: "قبل ٢ س", status: "completed" },
];

function SalesPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">المبيعات</h1>
          <p className="text-sm text-muted-foreground mt-1">سجل وتقارير المبيعات اليومية</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 font-semibold">
          <Download className="h-4 w-4" /> تصدير التقرير
        </button>
      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="glass rounded-2xl p-4">
            <div className={`p-2.5 rounded-xl inline-flex bg-${k.color}/15`} style={{ color: `var(--color-${k.color})` }}>
              <k.icon className="h-5 w-5" />
            </div>
            <div className="mt-3 text-2xl md:text-3xl font-black">
              {k.value}{k.suffix && <span className="text-sm font-semibold text-muted-foreground mr-1">{k.suffix}</span>}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">مبيعات اليوم بالساعة</h3>
          <span className="text-xs text-muted-foreground">آخر ٢٤ ساعة</span>
        </div>
        <div className="flex items-end gap-1 h-32">
          {[30, 45, 25, 60, 40, 75, 55, 85, 70, 95, 80, 100, 90, 110, 95, 120, 105, 88, 70, 60, 45, 35, 25, 20].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, background: "var(--gradient-primary)", opacity: 0.5 + (h / 240) }} />
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <h3 className="font-bold mb-4">آخر عمليات البيع</h3>
        <div className="space-y-2">
          {sales.map((s) => (
            <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
              <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                <CreditCard className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{s.customer}</div>
                <div className="text-xs text-muted-foreground">{s.id} • {s.items} منتج • {s.method}</div>
              </div>
              <div className="text-left">
                <div className="font-black text-primary">{s.total} ر.س</div>
                <div className="text-[10px] text-muted-foreground">{s.time}</div>
              </div>
              <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${
                s.status === "completed" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
              }`}>
                {s.status === "completed" ? "مكتمل" : "مرتجع"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
