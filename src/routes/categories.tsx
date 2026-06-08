import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { categories, products } from "@/lib/store-data";

export const Route = createFileRoute("/categories")({
  component: () => (
    <StoreShell>
      <h1 className="text-2xl font-black mb-4">جميع الأقسام</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {categories.map((c) => {
          const count = products.filter((p) => p.category === c.id).length;
          return (
            <Link key={c.id} to="/products" search={{ cat: c.id } as any} className={`glass rounded-3xl p-5 text-center bg-gradient-to-br ${c.color} hover:scale-105 transition`}>
              <div className="text-5xl">{c.icon}</div>
              <div className="mt-3 font-extrabold">{c.name}</div>
              <div className="text-xs text-muted-foreground">{count} منتج</div>
            </Link>
          );
        })}
      </div>
    </StoreShell>
  ),
});
