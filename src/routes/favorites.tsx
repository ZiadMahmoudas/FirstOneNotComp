import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/lib/store-context";
import { products } from "@/lib/store-data";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/favorites")({
  component: () => {
    const { favorites } = useStore();
    const list = products.filter((p) => favorites.includes(p.id));
    return (
      <StoreShell>
        <h1 className="text-2xl font-black mb-4">المفضلة</h1>
        {list.length === 0 ? (
          <div className="text-center py-20 glass rounded-3xl">
            <Heart className="h-16 w-16 mx-auto text-muted-foreground" />
            <h2 className="text-xl font-bold mt-4">لا توجد منتجات مفضلة</h2>
            <p className="text-muted-foreground mt-2">أضف منتجاتك المفضلة لتجدها هنا</p>
            <Link to="/products" className="inline-block mt-6 bg-primary text-primary-foreground rounded-2xl px-6 py-3 font-bold glow">تصفح المنتجات</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {list.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </StoreShell>
    );
  },
});
