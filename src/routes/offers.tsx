import { createFileRoute } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/store-data";
import { Flame } from "lucide-react";

export const Route = createFileRoute("/offers")({
  component: () => {
    const offers = products.filter((p) => p.oldPrice);
    return (
      <StoreShell>
        <div className="rounded-3xl glass-strong p-6 mb-6 relative overflow-hidden">
          <Flame className="absolute -left-4 -bottom-4 h-32 w-32 text-primary/20" />
          <h1 className="text-3xl font-black gradient-text">عروض حصرية 🔥</h1>
          <p className="text-muted-foreground mt-2">خصومات تصل إلى ٥٠٪ لفترة محدودة</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {offers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </StoreShell>
    );
  },
});
