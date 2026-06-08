import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useStore } from "../lib/store-context";
import { formatPrice, type Product } from "../lib/store-data";

export function ProductCard({ product, compact }: { product: Product; compact?: boolean }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const fav = isFavorite(product.id);
  return (
    <div className="group glass rounded-3xl overflow-hidden flex flex-col transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
      <div className="relative aspect-square overflow-hidden bg-white/5">
        <Link to="/product/$id" params={{ id: product.id }}>
          <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        </Link>
        {product.oldPrice && (
          <span className="absolute top-2 right-2 bg-destructive text-white text-[10px] font-bold rounded-full px-2 py-1">
            {Math.round((1 - product.price / product.oldPrice) * 100)}٪-
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggleFavorite(product.id); }}
          className={`absolute top-2 left-2 h-9 w-9 rounded-full grid place-items-center transition ${fav ? "bg-destructive text-white" : "glass-strong text-foreground"}`}
        >
          <Heart className={`h-4 w-4 ${fav ? "fill-current" : ""}`} />
        </button>
        {product.stock < 10 && product.stock > 0 && (
          <span className="absolute bottom-2 right-2 bg-warning/90 text-black text-[10px] font-bold rounded-full px-2 py-1">
            متبقي {product.stock}
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col gap-2 flex-1">
        <Link to="/product/$id" params={{ id: product.id }} className="text-sm font-bold line-clamp-2 hover:text-primary transition">
          {product.name}
        </Link>
        {!compact && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-warning text-warning" />
            {product.rating} <span>({product.reviews})</span>
          </div>
        )}
        <div className="flex items-end justify-between mt-auto gap-2">
          <div>
            <div className="text-base font-extrabold gradient-text">{formatPrice(product.price)}</div>
            {product.oldPrice && (
              <div className="text-[11px] text-muted-foreground line-through">{formatPrice(product.oldPrice)}</div>
            )}
          </div>
          <button
            onClick={() => addToCart(product.id)}
            className="h-10 w-10 rounded-2xl bg-primary text-primary-foreground grid place-items-center hover:scale-110 transition glow"
            aria-label="إضافة للسلة"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
