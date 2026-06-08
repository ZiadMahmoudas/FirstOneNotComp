import { createFileRoute } from "@tanstack/react-router";
import {
  TrendingUp, ShoppingCart, Package, Users, AlertTriangle, DollarSign,
  ArrowUpRight, ArrowDownRight,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardHome,
});

const widgets = [
  { label: "إجمالي المبيعات", value: "٤٨٬٢٥٠", suffix: "ر.س", icon: DollarSign, trend: "+١٢٪", up: true, color: "primary" },
  { label: "الأرباح", value: "١٧٬٤٣٠", suffix: "ر.س", icon: TrendingUp, trend: "+٨٪", up: true, color: "success" },
  { label: "عدد المنتجات", value: "٢٤٨", icon: Package, trend: "+٥", up: true, color: "accent" },
  { label: "عدد الطلبات", value: "٣٢٧", icon: ShoppingCart, trend: "+١٥٪", up: true, color: "primary" },
  { label: "العملاء", value: "١٬٢٤٠", icon: Users, trend: "+٢٢", up: true, color: "accent" },
  { label: "تنبيهات المخزون", value: "٧", icon: AlertTriangle, trend: "منخفض", up: false, color: "warning" },
];

const topProducts = [
  { name: "ساعة ذكية برو", sold: 142, revenue: "٢١٬٣٠٠" },
  { name: "سماعة لاسلكية", sold: 118, revenue: "١٧٬٧٠٠" },
  { name: "شاحن سريع ٦٥W", sold: 96, revenue: "٤٬٨٠٠" },
  { name: "كيبل USB-C", sold: 84, revenue: "٢٬٥٢٠" },
  { name: "حامل موبايل", sold: 67, revenue: "٢٬٠١٠" },
];

const recentActivity = [
  { type: "sale", text: "تم بيع منتج: ساعة ذكية برو", time: "قبل ٥ دقائق", color: "success" },
  { type: "return", text: "تم إرجاع منتج: سماعة لاسلكية", time: "قبل ١٢ دقيقة", color: "warning" },
  { type: "stock", text: "تمت إضافة ٥٠ وحدة من شاحن سريع", time: "قبل ٣٠ دقيقة", color: "primary" },
  { type: "order", text: "طلب جديد من أحمد محمد", time: "قبل ساعة", color: "accent" },
];

function DashboardHome() {
  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">مرحباً بك مجدداً 👋</h1>
          <p className="text-sm text-muted-foreground mt-1">إليك نظرة سريعة على أداء متجرك اليوم</p>
        </div>
      </div>

      {/* Widgets grid */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
        {widgets.map((w, i) => (
          <div key={w.label} className="glass rounded-2xl p-4 md:p-5 hover:border-primary/40 transition animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="flex items-start justify-between">
              <div className={`p-2.5 rounded-xl bg-${w.color}/15`} style={{ color: `var(--color-${w.color})` }}>
                <w.icon className="h-5 w-5" />
              </div>
              <div className={`flex items-center gap-0.5 text-xs font-bold ${w.up ? "text-success" : "text-warning"}`}>
                {w.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {w.trend}
              </div>
            </div>
            <div className="mt-3 text-2xl md:text-3xl font-black">
              {w.value}
              {w.suffix && <span className="text-sm font-semibold text-muted-foreground mr-1">{w.suffix}</span>}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{w.label}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">المبيعات اليومية</h3>
            <span className="text-xs text-muted-foreground">آخر ١٤ يوم</span>
          </div>
          <div className="flex items-end gap-1.5 h-40">
            {[40, 65, 50, 80, 55, 90, 70, 95, 60, 85, 75, 100, 88, 92].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-lg hover:opacity-100 transition"
                style={{ height: `${h}%`, background: "var(--gradient-primary)", opacity: 0.55 + (i / 30) }}
                title={`${h}٪`}
              />
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">الإيرادات الشهرية</h3>
            <span className="text-xs text-muted-foreground">٢٠٢٦</span>
          </div>
          <svg viewBox="0 0 300 160" className="w-full h-40">
            <defs>
              <linearGradient id="gline" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.72 0.22 350)" stopOpacity="0.45" />
                <stop offset="100%" stopColor="oklch(0.72 0.22 350)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,120 L25,100 L50,110 L75,80 L100,70 L125,90 L150,60 L175,75 L200,40 L225,55 L250,30 L275,45 L300,20 L300,160 L0,160 Z"
              fill="url(#gline)"
            />
            <path
              d="M0,120 L25,100 L50,110 L75,80 L100,70 L125,90 L150,60 L175,75 L200,40 L225,55 L250,30 L275,45 L300,20"
              fill="none"
              stroke="oklch(0.72 0.22 350)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

          </svg>
        </div>
      </div>

      {/* Top products + Activity */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-2xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">أفضل المنتجات مبيعاً</h3>
            <span className="text-xs text-muted-foreground">هذا الشهر</span>
          </div>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                <div className="h-9 w-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.sold} عملية بيع</div>
                </div>
                <div className="text-sm font-bold text-primary">{p.revenue} ر.س</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-bold mb-4">آخر العمليات</h3>
          <div className="space-y-4">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="relative">
                  <div className={`h-3 w-3 rounded-full mt-1.5`} style={{ background: `var(--color-${a.color})` }} />
                  {i < recentActivity.length - 1 && <div className="absolute top-5 right-1/2 translate-x-1/2 w-px h-12 bg-white/10" />}
                </div>
                <div className="flex-1 pb-2">
                  <div className="text-sm">{a.text}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
