import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, TrendingUp, Users, Package } from "lucide-react";

export const Route = createFileRoute("/dashboard/stats")({
  component: StatsPage,
});

const periods = ["اليوم", "الأسبوع", "الشهر", "السنة"];

function StatsPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">الإحصائيات والتقارير</h1>
          <p className="text-sm text-muted-foreground mt-1">رؤى تفصيلية عن أداء متجرك</p>
        </div>
        <div className="flex gap-2">
          {periods.map((p, i) => (
            <button key={p} className={`px-3 py-2 rounded-xl text-xs font-bold ${i === 2 ? "bg-primary text-primary-foreground" : "glass text-muted-foreground"}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { label: "إيرادات الشهر", value: "١٢٤٬٥٠٠", suffix: "ر.س", trend: "+١٥٪", icon: TrendingUp, color: "primary" },
          { label: "عملاء جدد", value: "٢٤٨", trend: "+٢٢٪", icon: Users, color: "accent" },
          { label: "منتجات مباعة", value: "١٬٤٢٧", trend: "+٨٪", icon: Package, color: "success" },
        ].map((k) => (
          <div key={k.label} className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-xl bg-${k.color}/15`} style={{ color: `var(--color-${k.color})` }}>
                <k.icon className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold text-success">{k.trend}</span>
            </div>
            <div className="mt-4 text-3xl font-black">
              {k.value}{k.suffix && <span className="text-sm font-semibold text-muted-foreground mr-1">{k.suffix}</span>}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-bold mb-4">مقارنة شهرية</h3>
          <div className="flex items-end gap-2 h-48">
            {["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"].map((m, i) => {
              const h = [50, 70, 60, 85, 75, 95][i];
              return (
                <div key={m} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full rounded-t-lg" style={{ height: `${h}%`, background: "var(--gradient-primary)" }} />
                  <span className="text-[10px] text-muted-foreground">{m}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-bold mb-4">توزيع الفئات</h3>
          <div className="space-y-3">
            {[
              { name: "إلكترونيات", pct: 42 },
              { name: "إكسسوارات", pct: 28 },
              { name: "حقائب", pct: 15 },
              { name: "ساعات", pct: 10 },
              { name: "أخرى", pct: 5 },
            ].map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-muted-foreground">{c.pct}٪</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: "var(--gradient-primary)" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">طرق الدفع</h3>
          <BarChart3 className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { name: "نقدي", count: 248, pct: 52 },
            { name: "بطاقة", count: 142, pct: 30 },
            { name: "تحويل", count: 84, pct: 18 },
          ].map((p) => (
            <div key={p.name} className="rounded-xl bg-white/5 p-4">
              <div className="text-sm text-muted-foreground">{p.name}</div>
              <div className="mt-2 text-2xl font-black">{p.count}</div>
              <div className="mt-1 text-xs text-primary font-bold">{p.pct}٪ من المعاملات</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
