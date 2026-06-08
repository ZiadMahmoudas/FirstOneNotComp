import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { mockOrders, formatPrice } from "@/lib/store-data";
import { Package } from "lucide-react";

const statusMap: Record<string, { label: string; color: string }> = {
  pending: { label: "قيد المراجعة", color: "bg-warning/20 text-warning" },
  shipped: { label: "قيد الشحن", color: "bg-accent/20 text-accent-foreground" },
  delivered: { label: "تم التسليم", color: "bg-success/20 text-success" },
  cancelled: { label: "ملغي", color: "bg-destructive/20 text-destructive" },
};

export const Route = createFileRoute("/orders")({
  component: () => (
    <StoreShell>
      <h1 className="text-2xl font-black mb-4">طلباتي</h1>
      <div className="space-y-3">
        {mockOrders.map((o) => {
          const s = statusMap[o.status];
          return (
            <div key={o.id} className="glass rounded-3xl p-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-primary/20 grid place-items-center">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-extrabold">{o.id}</div>
                <div className="text-xs text-muted-foreground">{o.date} • {o.items} منتجات</div>
              </div>
              <div className="text-left">
                <div className="font-extrabold gradient-text">{formatPrice(o.total)}</div>
                <span className={`text-[10px] font-bold rounded-full px-2 py-0.5 ${s.color}`}>{s.label}</span>
              </div>
            </div>
          );
        })}
      </div>
      <Link to="/" className="block text-center mt-6 text-primary font-bold">العودة للمتجر</Link>
    </StoreShell>
  ),
});
