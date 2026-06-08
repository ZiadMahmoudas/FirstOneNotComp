import { createFileRoute } from "@tanstack/react-router";
import { History, ShoppingCart, Package, RotateCcw, UserCog, LogIn, Settings as SettingsIcon, Filter } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/logs")({
  component: LogsPage,
});

type Log = { id: string; user: string; action: string; entity: string; type: string; time: string };

const logs: Log[] = [
  { id: "L-9821", user: "محمد العتيبي", action: "أضاف منتج جديد", entity: "ساعة ذكية برو", type: "product", time: "قبل ٣ دقائق" },
  { id: "L-9820", user: "أحمد السبيعي", action: "أكمل عملية بيع", entity: "S-10248 — 450 ر.س", type: "sale", time: "قبل ٧ دقائق" },
  { id: "L-9819", user: "سارة القحطاني", action: "وافقت على إرجاع", entity: "R-500 — 30 ر.س", type: "return", time: "قبل ١٥ دقيقة" },
  { id: "L-9818", user: "خالد المطيري", action: "حدّث المخزون", entity: "+50 وحدة ساعة ذكية", type: "inventory", time: "قبل ٢٠ دقيقة" },
  { id: "L-9817", user: "محمد العتيبي", action: "أنشأ مستخدم", entity: "نورا الشهري", type: "user", time: "قبل ساعة" },
  { id: "L-9816", user: "أحمد السبيعي", action: "سجّل دخول", entity: "iPhone — Safari", type: "auth", time: "قبل ساعة" },
  { id: "L-9815", user: "محمد العتيبي", action: "غيّر إعدادات الدفع", entity: "طرق الدفع", type: "settings", time: "قبل ٢ ساعة" },
];

const icons: Record<string, any> = {
  product: Package, sale: ShoppingCart, return: RotateCcw, inventory: Package,
  user: UserCog, auth: LogIn, settings: SettingsIcon,
};
const colors: Record<string, string> = {
  product: "primary", sale: "success", return: "warning", inventory: "accent",
  user: "primary", auth: "muted", settings: "accent",
};

function LogsPage() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = filter === "all" ? logs : logs.filter((l) => l.type === filter);

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">سجل العمليات</h1>
        <p className="text-sm text-muted-foreground mt-1">تتبع كل عملية تتم داخل النظام</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { k: "all", l: "الكل" },
          { k: "sale", l: "مبيعات" },
          { k: "product", l: "منتجات" },
          { k: "inventory", l: "مخزون" },
          { k: "return", l: "إرجاع" },
          { k: "user", l: "مستخدمون" },
          { k: "auth", l: "تسجيل دخول" },
        ].map((t) => (
          <button
            key={t.k}
            onClick={() => setFilter(t.k)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${
              filter === t.k ? "bg-primary text-primary-foreground" : "glass text-muted-foreground"
            }`}
          >
            {t.l}
          </button>
        ))}
        <button className="ml-auto inline-flex items-center gap-2 glass rounded-xl px-3 py-2 text-xs font-bold">
          <Filter className="h-3.5 w-3.5" /> تاريخ
        </button>
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="space-y-1">
          {filtered.map((l, i) => {
            const Icon = icons[l.type] ?? History;
            const color = colors[l.type] ?? "primary";
            return (
              <div key={l.id} className="flex gap-3 p-3 rounded-xl hover:bg-white/5 transition">
                <div className="relative">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center bg-${color}/15`} style={{ color: `var(--color-${color})` }}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {i < filtered.length - 1 && <div className="absolute top-12 right-1/2 translate-x-1/2 w-px h-6 bg-white/10" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm">
                    <span className="font-bold">{l.user}</span>
                    <span className="text-muted-foreground"> {l.action} — </span>
                    <span className="font-semibold">{l.entity}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{l.id} • {l.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
