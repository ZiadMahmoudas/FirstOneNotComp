import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { products, formatPrice } from "@/lib/store-data";
import { useStore } from "@/lib/store-context";
import { Heart, ShoppingCart, Zap, MessageCircle, Star, Minus, Plus, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetails,
});

function ProductDetails() {
  const { id } = Route.useParams();
  const product = products.find((p) => p.id === id);
  const navigate = useNavigate();
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <StoreShell>
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold">المنتج غير موجود</h1>
          <Link to="/products" className="mt-4 inline-block text-primary font-bold">العودة للمنتجات</Link>
        </div>
      </StoreShell>
    );
  }

  const fav = isFavorite(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wa = `https://wa.me/?text=${encodeURIComponent(`مرحباً، أود الاستفسار عن: ${product.name} - ${formatPrice(product.price)}`)}`;

  return (
    <StoreShell>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="aspect-square rounded-3xl overflow-hidden glass">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden glass cursor-pointer hover:ring-2 ring-primary">
                <img src={`https://picsum.photos/seed/${product.id}-${i}/200/200`} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black">{product.name}</h1>
            <div className="flex items-center gap-3 mt-2 text-sm">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-warning text-warning" /> {product.rating}</span>
              <span className="text-muted-foreground">({product.reviews} تقييم)</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${product.stock > 0 ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"}`}>
                {product.stock > 0 ? `متوفر (${product.stock})` : "نفذ المخزون"}
              </span>
            </div>
          </div>
          <div className="flex items-end gap-3">
            <div className="text-3xl font-black gradient-text">{formatPrice(product.price)}</div>
            {product.oldPrice && <div className="text-lg text-muted-foreground line-through">{formatPrice(product.oldPrice)}</div>}
          </div>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-3">
            <div className="flex items-center glass rounded-2xl">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3"><Minus className="h-4 w-4" /></button>
              <span className="px-4 font-bold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-3"><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={() => toggleFavorite(product.id)} className={`p-3 rounded-2xl ${fav ? "bg-destructive text-white" : "glass"}`}>
              <Heart className={`h-5 w-5 ${fav ? "fill-current" : ""}`} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => addToCart(product.id, qty)} className="flex items-center justify-center gap-2 glass rounded-2xl py-3 font-bold">
              <ShoppingCart className="h-4 w-4" /> أضف للسلة
            </button>
            <button onClick={() => { addToCart(product.id, qty); navigate({ to: "/checkout" }); }} className="flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-2xl py-3 font-bold glow">
              <Zap className="h-4 w-4" /> اشتري الآن
            </button>
          </div>

          <a href={wa} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full rounded-2xl py-3 font-bold border border-success/40 text-success bg-success/10">
            <MessageCircle className="h-4 w-4" /> استفسار عبر واتساب
          </a>

          <div className="grid grid-cols-3 gap-2 pt-2">
            {[
              { i: Truck, t: "توصيل سريع" },
              { i: ShieldCheck, t: "ضمان أصلي" },
              { i: RefreshCw, t: "إرجاع ١٤ يوم" },
            ].map((x) => (
              <div key={x.t} className="glass rounded-2xl p-3 text-center">
                <x.i className="h-4 w-4 mx-auto text-primary" />
                <div className="text-[11px] mt-1 font-bold">{x.t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-extrabold mb-3">منتجات مشابهة</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </StoreShell>
  );
}
