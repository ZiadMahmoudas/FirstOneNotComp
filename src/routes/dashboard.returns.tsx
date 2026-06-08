import { createFileRoute } from "@tanstack/react-router";
import { RotateCcw, CheckCircle2, Clock, XCircle, Plus } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/returns")({
  component: ReturnsPage,
});

type Ret = { id: string; order: string; customer: string; product: string; reason: string; amount: number; status: "pending" | "approved" | "rejected" };

const all: Ret[] = [
  { id: "R-501", order: "O-10248", customer: "أحمد محمد", product: "سماعة لاسلكية", reason: "عيب في المنتج", amount: 130, status: "pending" },
  { id: "R-500", order: "O-10241", customer: "نورا سعد", product: "كيبل USB-C", reason: "غير مطابق", amount: 30, status: "approved" },
  { id: "R-499", order: "O-10235", customer: "محمد خالد", product: "حامل موبايل", reason: "تغيير رأي", amount: 35, status: "rejected" },
  { id: "R-498", order: "O-10230", customer: "سارة علي", product: "شاحن سريع", reason: "عيب", amount: 50, status: "approved" },
  { id: "R-497", order: "O-10225", customer: "خالد عمر", product: "ساعة ذكية", reason: "حجم خاطئ", amount: 150, status: "pending" },
];

const tabs = [
  { key: "all", label: "الكل", icon: RotateCcw },
  { key: "pending", label: "قيد المراجعة", icon: Clock },
  { key: "approved", label: "مقبولة", icon: CheckCircle2 },
  { key: "rejected", label: "مرفوضة", icon: XCircle },
];

function ReturnsPage() {
  const [tab, setTab] = useState("all");
  const filtered = tab === "all" ? all : all.filter((r) => r.status === tab);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">المرتجعات</h1>
          <p className="text-sm text-muted-foreground mt-1">إدارة طلبات الإرجاع والاسترداد</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 font-bold glow">
          <Plus className="h-4 w-4" /> إنشاء إرجاع
        </button>
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {[
          { label: "قيد المراجعة", count: 2, color: "warning" },
          { label: "مقبولة", count: 2, color: "success" },
          { label: "مرفوضة", count: 1, color: "destructive" },
          { label: "قيمة المرتجعات", count: "395 ر.س", color: "primary" },
        ].map((s) => (
          <div key={s.label} className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl font-black" style={{ color: `var(--color-${s.color})` }}>{s.count}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${
              tab === t.key ? "bg-primary text-primary-foreground" : "glass text-muted-foreground"
            }`}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="space-y-2">
          {filtered.map((r) => (
            <div key={r.id} className="flex flex-col md:flex-row md:items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
              <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold">{r.product}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{r.id} • طلب {r.order} • {r.customer}</div>
                <div className="text-xs text-muted-foreground mt-1">السبب: {r.reason}</div>
              </div>
              <div className="text-left">
                <div className="font-black text-primary">{r.amount} ر.س</div>
              </div>
              <span className={`text-[10px] px-3 py-1 rounded-full font-bold whitespace-nowrap ${
                r.status === "approved" ? "bg-success/15 text-success" :
                r.status === "rejected" ? "bg-destructive/15 text-destructive" :
                "bg-warning/15 text-warning"
              }`}>
                {r.status === "approved" ? "مقبول" : r.status === "rejected" ? "مرفوض" : "قيد المراجعة"}
              </span>
              {r.status === "pending" && (
                <div className="flex gap-2">
                  <button className="rounded-lg bg-success/15 text-success px-3 py-1.5 text-xs font-bold">قبول</button>
                  <button className="rounded-lg bg-destructive/15 text-destructive px-3 py-1.5 text-xs font-bold">رفض</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
