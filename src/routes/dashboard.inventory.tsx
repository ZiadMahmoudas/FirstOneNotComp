import { createFileRoute } from "@tanstack/react-router";
import { Boxes, Plus, ArrowUpRight, ArrowDownLeft, AlertTriangle, Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/inventory")({
  component: InventoryPage,
});

type Move = { id: string; product: string; type: "in" | "out" | "adjust"; qty: number; reason: string; time: string };

const stats = [
  { label: "إجمالي الوحدات", value: "٣٬٢٤٨", icon: Boxes, color: "primary" },
  { label: "وارد اليوم", value: "+١٢٠", icon: ArrowDownLeft, color: "success" },
  { label: "صادر اليوم", value: "-٧٤", icon: ArrowUpRight, color: "accent" },
  { label: "تنبيهات", value: "٧", icon: AlertTriangle, color: "warning" },
];

const lowStock = [
  { name: "كيبل USB-C", qty: 5, min: 20, emoji: "🔗" },
  { name: "حامل موبايل", qty: 0, min: 15, emoji: "📱" },
  { name: "بطارية محمولة", qty: 3, min: 10, emoji: "🔋" },
  { name: "غطاء واقي", qty: 8, min: 30, emoji: "🛡️" },
];

const moves: Move[] = [
  { id: "M-2041", product: "ساعة ذكية برو", type: "in", qty: 50, reason: "استلام مورد", time: "قبل ١٠ دقائق" },
  { id: "M-2040", product: "سماعة لاسلكية", type: "out", qty: 3, reason: "بيع طلب #1248", time: "قبل ٢٠ دقيقة" },
  { id: "M-2039", product: "شاحن سريع", type: "adjust", qty: -2, reason: "تالف", time: "قبل ساعة" },
  { id: "M-2038", product: "كيبل USB-C", type: "out", qty: 12, reason: "بيع مباشر", time: "قبل ٢ ساعة" },
  { id: "M-2037", product: "حقيبة لابتوب", type: "in", qty: 25, reason: "استلام مورد", time: "قبل ٣ ساعات" },
];

function InventoryPage() {
  const [tab, setTab] = useState<"moves" | "low">("moves");
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">إدارة المخزون</h1>
          <p className="text-sm text-muted-foreground mt-1">تتبع حركات المخزون والتنبيهات</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 font-semibold">
            <ArrowDownLeft className="h-4 w-4" /> إضافة وارد
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 font-bold glow">
            <Plus className="h-4 w-4" /> حركة جديدة
          </button>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-4">
            <div className={`p-2.5 rounded-xl inline-flex bg-${s.color}/15`} style={{ color: `var(--color-${s.color})` }}>
              <s.icon className="h-5 w-5" />
            </div>
            <div className="mt-3 text-2xl md:text-3xl font-black">{s.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {[
          { key: "moves", label: "حركات المخزون" },
          { key: "low", label: "مخزون منخفض" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as any)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
              tab === t.key ? "bg-primary text-primary-foreground" : "glass text-muted-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "moves" ? (
        <div className="glass rounded-2xl p-5">
          <div className="relative mb-4">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input placeholder="ابحث برقم الحركة أو المنتج..." className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pr-10 pl-4 outline-none focus:border-primary/50" />
          </div>
          <div className="space-y-2">
            {moves.map((m) => (
              <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                  m.type === "in" ? "bg-success/15 text-success" : m.type === "out" ? "bg-accent/15 text-accent" : "bg-warning/15 text-warning"
                }`}>
                  {m.type === "in" ? <ArrowDownLeft className="h-5 w-5" /> : m.type === "out" ? <ArrowUpRight className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{m.product}</div>
                  <div className="text-xs text-muted-foreground">{m.id} • {m.reason}</div>
                </div>
                <div className={`text-lg font-black ${m.qty >= 0 ? "text-success" : "text-warning"}`}>
                  {m.qty >= 0 ? "+" : ""}{m.qty}
                </div>
                <div className="text-xs text-muted-foreground hidden md:block whitespace-nowrap">{m.time}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="glass rounded-2xl p-5">
          <div className="space-y-2">
            {lowStock.map((p) => (
              <div key={p.name} className="flex items-center gap-3 p-3 rounded-xl bg-warning/5 border border-warning/20">
                <div className="h-12 w-12 rounded-xl bg-warning/15 flex items-center justify-center text-2xl">{p.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-xs text-muted-foreground">الحد الأدنى: {p.min} وحدة</div>
                </div>
                <div className="text-left">
                  <div className={`text-xl font-black ${p.qty === 0 ? "text-destructive" : "text-warning"}`}>{p.qty}</div>
                  <div className="text-[10px] text-muted-foreground">متبقي</div>
                </div>
                <button className="rounded-xl bg-primary text-primary-foreground px-3 py-2 text-xs font-bold">إعادة طلب</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
