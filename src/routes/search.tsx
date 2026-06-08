import { createFileRoute } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/store-data";
import { Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/search")({
  component: () => {
    const [q, setQ] = useState("");
    const results = q.trim() ? products.filter((p) => p.name.includes(q) || p.description.includes(q)) : [];
    const popular = ["سماعات", "ساعة", "عطر", "حذاء", "كاميرا"];
    return (
      <StoreShell hideSearch>
        <div className="flex items-center glass-strong rounded-2xl px-4 py-3 mb-4">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن منتج..." className="flex-1 bg-transparent px-3 outline-none" />
        </div>
        {!q && (
          <>
            <div className="font-extrabold mb-2 text-sm text-muted-foreground">عمليات بحث شائعة</div>
            <div className="flex flex-wrap gap-2 mb-6">
              {popular.map((p) => <button key={p} onClick={() => setQ(p)} className="glass rounded-full px-4 py-2 text-sm font-bold">{p}</button>)}
            </div>
          </>
        )}
        {q && (
          <>
            <div className="text-sm text-muted-foreground mb-3">{results.length} نتيجة لـ "{q}"</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </StoreShell>
    );
  },
});
