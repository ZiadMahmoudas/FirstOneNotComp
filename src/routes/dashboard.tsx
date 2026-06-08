import { Link, Outlet, createFileRoute, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import {
  Home, Package, Boxes, QrCode, ShoppingCart, Users, Tag,
  TrendingUp, RotateCcw, UserCog, History, BarChart3, Settings,
  Menu, X, Bell, Search, Plus, Scan, MoreHorizontal, Store,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "لوحة التحكم — مرشال" },
      { name: "description", content: "لوحة التحكم الرئيسية لنظام مرشال." },
    ],
  }),
  component: DashboardLayout,
});

type NavItem = { to: string; label: string; icon: typeof Home; exact?: boolean; center?: boolean };

const navItems: NavItem[] = [
  { to: "/dashboard", label: "الرئيسية", icon: Home, exact: true },
  { to: "/dashboard/products", label: "المنتجات", icon: Package },
  { to: "/dashboard/categories", label: "الفئات", icon: Tag },
  { to: "/dashboard/inventory", label: "المخزون", icon: Boxes },
  { to: "/dashboard/qr", label: "QR Codes", icon: QrCode },
  { to: "/dashboard/orders", label: "الطلبات", icon: ShoppingCart },
  { to: "/dashboard/customers", label: "العملاء", icon: Users },
  { to: "/dashboard/coupons", label: "الكوبونات", icon: Tag },
  { to: "/dashboard/sales", label: "المبيعات", icon: TrendingUp },
  { to: "/dashboard/returns", label: "المرتجعات", icon: RotateCcw },
  { to: "/dashboard/users", label: "المستخدمون", icon: UserCog },
  { to: "/dashboard/logs", label: "سجل العمليات", icon: History },
  { to: "/dashboard/stats", label: "الإحصائيات", icon: BarChart3 },
  { to: "/dashboard/settings", label: "الإعدادات", icon: Settings },
];

const mobileNav: NavItem[] = [
  { to: "/dashboard", label: "الرئيسية", icon: Home, exact: true },
  { to: "/dashboard/products", label: "المنتجات", icon: Package },
  { to: "/dashboard/qr", label: "مسح", icon: Scan, center: true },
  { to: "/dashboard/orders", label: "الطلبات", icon: ShoppingCart },
  { to: "/dashboard/settings", label: "المزيد", icon: MoreHorizontal },
];

function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen">
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex fixed top-0 right-0 h-screen w-72 flex-col glass-strong border-l border-white/10 z-30">
        <div className="p-6 border-b border-white/10">
          <Logo className="h-12 w-auto" />
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to as any}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-primary text-primary-foreground glow"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="glass rounded-2xl p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">م</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold truncate">المدير العام</div>
              <div className="text-xs text-muted-foreground">admin@marshal.app</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile slide-over sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute top-0 right-0 h-full w-72 glass-strong border-l border-white/10 flex flex-col animate-fade-up">
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <Logo className="h-10 w-auto" />
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-xl hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {navItems.map((item) => {
                const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to as any}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-white/5"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="lg:mr-72">
        {/* Top bar */}
        <header className="sticky top-0 z-20 glass-strong border-b border-white/10">
          <div className="flex items-center gap-3 px-4 md:px-8 py-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-white/10">
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden"><Logo className="h-8 w-auto" /></div>
            <div className="hidden md:flex flex-1 max-w-md mr-auto">
              <div className="relative w-full">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  placeholder="بحث سريع..."
                  className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pr-10 pl-4 text-sm outline-none focus:border-primary/50"
                />
              </div>
            </div>
            <div className="flex-1 lg:flex-none" />
            <Link
              to="/seller"
              className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-3 py-2 text-xs font-bold glow"
            >
              <Store className="h-4 w-4" />
              <span className="hidden sm:inline">نقطة البيع</span>
            </Link>
            <button className="relative p-2.5 rounded-xl glass hover:bg-white/10">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 left-1.5 h-2 w-2 rounded-full bg-destructive" />
            </button>
          </div>
        </header>

        <main className="p-4 md:p-8 pb-32 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* FAB + quick actions (mobile) */}
      <div className="lg:hidden fixed bottom-24 left-4 z-40">
        {fabOpen && (
          <div className="absolute bottom-16 left-0 space-y-2 animate-fade-up">
            {[
              { icon: Plus, label: "إضافة منتج", to: "/dashboard/products" },
              { icon: ShoppingCart, label: "بيع منتج", to: "/dashboard/sales" },
              { icon: Scan, label: "مسح QR", to: "/dashboard/qr" },
              { icon: Boxes, label: "إضافة مخزون", to: "/dashboard/inventory" },
              { icon: Tag, label: "إنشاء كوبون", to: "/dashboard/coupons" },
            ].map((a) => (
              <Link
                key={a.label}
                to={a.to as any}
                onClick={() => setFabOpen(false)}
                className="flex items-center gap-2 glass-strong rounded-2xl pr-3 pl-4 py-2.5 text-sm font-semibold whitespace-nowrap"
              >
                <a.icon className="h-4 w-4 text-primary" />
                {a.label}
              </Link>
            ))}
          </div>
        )}
        <button
          onClick={() => setFabOpen(!fabOpen)}
          className="h-14 w-14 rounded-full bg-primary text-primary-foreground glow flex items-center justify-center animate-pulse-glow"
        >
          <Plus className={`h-6 w-6 transition-transform ${fabOpen ? "rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass-strong border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
        <div className="flex justify-around items-center px-2 pt-2 pb-2">
          {mobileNav.map((item) => {
            const active = (item as any).exact ? pathname === item.to : pathname === item.to;
            if ((item as any).center) {
              return (
                <Link key={item.to} to={item.to as any} className="flex flex-col items-center -mt-6">
                  <div className="h-14 w-14 rounded-full bg-primary text-primary-foreground glow flex items-center justify-center">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] mt-1 font-semibold">{item.label}</span>
                </Link>
              );
            }
            return (
              <Link key={item.to} to={item.to as any} className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl ${active ? "text-primary" : "text-muted-foreground"}`}>
                <item.icon className="h-5 w-5" />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
