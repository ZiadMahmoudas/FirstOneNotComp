import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Edit2, Trash2, Tag } from "lucide-react";

export const Route = createFileRoute("/dashboard/categories")({
  component: CategoriesPage,
});

type Cat = { id: string; name: string; emoji: string; count: number; color: string };

const initial: Cat[] = [
  { id: "C-01", name: "إلكترونيات", emoji: "📱", count: 42, color: "primary" },
  { id: "C-02", name: "إكسسوارات", emoji: "🎧", count: 86, color: "accent" },
  { id: "C-03", name: "حقائب", emoji: "💼", count: 18, color: "primary" },
  { id: "C-04", name: "ساعات", emoji: "⌚", count: 24, color: "accent" },
  { id: "C-05", name: "ملابس", emoji: "👕", count: 56, color: "primary" },
  { id: "C-06", name: "تجميل", emoji: "💄", count: 33, color: "accent" },
  { id: "C-07", name: "ألعاب", emoji: "🎮", count: 12, color: "primary" },
  { id: "C-08", name: "منزلية", emoji: "🏠", count: 27, color: "accent" },
];

function CategoriesPage() {
  const [cats] = useState<Cat[]>(initial);
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">إدارة الفئات</h1>
          <p className="text-sm text-muted-foreground mt-1">{cats.length} فئة • تنظيم منتجاتك</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-2.5 font-bold glow">
          <Plus className="h-4 w-4" /> إضافة فئة جديدة
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cats.map((c, i) => (
          <div key={c.id} className="glass rounded-2xl p-5 hover:border-primary/40 transition group animate-fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
            <div className="flex items-start justify-between">
              <div className={`h-14 w-14 rounded-2xl bg-${c.color}/15 flex items-center justify-center text-3xl`}>
                {c.emoji}
              </div>
              <span className="text-[10px] px-2 py-1 rounded-full bg-white/5 font-bold text-muted-foreground">{c.id}</span>
            </div>
            <h3 className="mt-4 font-bold text-lg">{c.name}</h3>
            <div className="text-xs text-muted-foreground mt-1">{c.count} منتج</div>
            <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition">
              <button className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-white/5 hover:bg-white/10 py-2 text-xs font-semibold">
                <Edit2 className="h-3 w-3" /> تعديل
              </button>
              <button className="inline-flex items-center justify-center rounded-lg bg-destructive/15 text-destructive hover:bg-destructive/25 px-3 py-2 text-xs">
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
