import { createFileRoute } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/store-data";
import { useState } from "react";

type Search = { cat?: string };

export const Route = createFileRoute("/products")({
  validateSearch: (s: Record<string, unknown>): Search => ({ cat: typeof s.cat === "string" ? s.cat : undefined }),
  component: ProductsPage,
});

function ProductsPage() {
  const { cat } = Route.useSearch();
  const [active, setActive] = useState<string | undefined>(cat);
  const list = active ? products.filter((p) => p.category === active) : products;

  return (
    <StoreShell>
      <h1 className="text-2xl font-black mb-4">كل المنتجات</h1>
      <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 mb-4">
        <button onClick={() => setActive(undefined)} className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold ${!active ? "bg-primary text-primary-foreground" : "glass"}`}>الكل</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setActive(c.id)} className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 ${active === c.id ? "bg-primary text-primary-foreground" : "glass"}`}>
            <span>{c.icon}</span> {c.name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {list.length === 0 && <div className="text-center text-muted-foreground py-12">لا توجد منتجات</div>}
    </StoreShell>
  );
}
