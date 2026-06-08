import { Link, useRouterState } from "@tanstack/react-router";
import {
  Home,
  Grid3x3,
  Heart,
  User,
  Search,
  Bell,
  ShoppingCart,
} from "lucide-react";
import { useStore } from "../lib/store-context";
import { Logo } from "../components/Logo";
import type { ReactNode } from "react";

const tabs = [
  { to: "/", label: "الرئيسية", icon: Home, exact: true },
  { to: "/categories", label: "الأقسام", icon: Grid3x3 },
  { to: "/cart", label: "السلة", icon: ShoppingCart, center: true },
  { to: "/favorites", label: "المفضلة", icon: Heart },
  { to: "/profile", label: "حسابي", icon: User },
];

export function StoreShell({
  children,
  hideSearch,
}: {
  children: ReactNode;
  hideSearch?: boolean;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { cartCount } = useStore();

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <header className="sticky top-0 z-30 glass-strong border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center gap-3">
          <Link to="/" className="shrink-0">
            <Logo className="h-9 w-auto" />
          </Link>

          {!hideSearch && (
            <Link
              to="/search"
              className="flex-1 flex items-center gap-2 glass rounded-2xl px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground transition"
            >
              <Search className="h-4 w-4" />
              <span>ابحث عن منتج، فئة، علامة...</span>
            </Link>
          )}

          <Link
            to="/orders"
            className="relative p-2.5 rounded-2xl glass hover:bg-white/10"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 left-1.5 h-2 w-2 rounded-full bg-destructive" />
          </Link>

          <Link
            to="/cart"
            className="relative p-2.5 rounded-2xl glass hover:bg-white/10 hidden md:inline-flex"
          >
            <ShoppingCart className="h-5 w-5" />

            {cartCount > 0 && (
              <span className="absolute -top-1 -left-1 h-5 min-w-5 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold grid place-items-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        <nav className="hidden md:flex max-w-6xl mx-auto px-6 pb-3 gap-1">
          {[
            { to: "/", label: "الرئيسية", exact: true },
            { to: "/categories", label: "الأقسام" },
            { to: "/products", label: "كل المنتجات" },
            { to: "/offers", label: "العروض" },
            { to: "/coupons", label: "كوبونات" },
            { to: "/orders", label: "طلباتي" },
            { to: "/favorites", label: "المفضلة" },
          ].map((l) => {
            const active = l.exact
              ? pathname === l.to
              : pathname.startsWith(l.to);

            return (
              <Link
                key={l.to}
                to={l.to as never}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}

          <Link
            to="/dashboard"
            className="mr-auto px-4 py-2 rounded-xl text-sm font-semibold glass hover:bg-white/10"
          >
            لوحة الإدارة ←
          </Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-4 md:py-8 animate-fade-up">
        {children}
      </main>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 glass-strong border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
        <div className="flex justify-around items-center px-2 pt-2 pb-2">
          {tabs.map((t) => {
            const active = t.exact ? pathname === t.to : pathname === t.to;

            if (t.center) {
              return (
                <Link
                  key={t.to}
                  to={t.to as never}
                  className="flex flex-col items-center -mt-6"
                >
                  <div className="relative h-14 w-14 rounded-full bg-primary text-primary-foreground grid place-items-center glow animate-pulse-glow">
                    <t.icon className="h-6 w-6" />

                    {cartCount > 0 && (
                      <span className="absolute -top-1 -left-1 h-5 min-w-5 px-1 rounded-full bg-destructive text-white text-[10px] font-bold grid place-items-center border-2 border-background">
                        {cartCount}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] mt-1 font-semibold">
                    {t.label}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={t.to}
                to={t.to as never}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <t.icon className="h-5 w-5" />
                <span className="text-[10px] font-semibold">{t.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}