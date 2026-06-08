import { createFileRoute } from "@tanstack/react-router";
import { Tag, Plus, Copy, Calendar } from "lucide-react";

export const Route = createFileRoute("/dashboard/coupons")({
  component: CouponsPage,
});

const coupons = [
  { code: "WELCOME10", type: "نسبة", value: "10٪", uses: 124, max: 1, expires: "2026-12-31", active: true },
  { code: "SAVE50", type: "ثابت", value: "50 ر.س", uses: 47, max: 1, expires: "2026-07-15", active: true },
  { code: "VIP25", type: "نسبة", value: "25٪", uses: 18, max: 3, expires: "2026-09-01", active: true },
  { code: "BLACKFRIDAY", type: "نسبة", value: "40٪", uses: 0, max: 1, expires: "2025-11-30", active: false },
];

function CouponsPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">الكوبونات</h1>
          <p className="text-sm text-muted-foreground mt-1">أنشئ وأدر كوبونات الخصم</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-2.5 font-bold glow">
          <Plus className="h-4 w-4" /> إنشاء كوبون
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coupons.map((c) => (
          <div key={c.code} className="glass rounded-2xl p-5 relative overflow-hidden">
            {c.active ? (
              <span className="absolute top-4 left-4 text-[10px] px-2 py-1 rounded-full bg-success/15 text-success font-bold">نشط</span>
            ) : (
              <span className="absolute top-4 left-4 text-[10px] px-2 py-1 rounded-full bg-muted text-muted-foreground font-bold">منتهي</span>
            )}
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-primary/15 text-primary flex items-center justify-center">
                <Tag className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">قيمة الخصم</div>
                <div className="text-2xl font-black gradient-text">{c.value}</div>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-white/5 border border-dashed border-white/20 p-3 flex items-center justify-between">
              <span className="font-mono font-bold tracking-wider">{c.code}</span>
              <button className="text-muted-foreground hover:text-primary"><Copy className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">الاستخدامات: <b className="text-foreground">{c.uses}</b></span>
              <span className="flex items-center gap-1 text-muted-foreground"><Calendar className="h-3 w-3" /> {c.expires}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
