import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { User, Package, Heart, Tag, Award, Settings, LogOut, ChevronLeft, Sparkles, Gift, Target } from "lucide-react";

export const Route = createFileRoute("/profile")({
  component: () => (
    <StoreShell>
      <div className="glass-strong rounded-3xl p-6 mb-4 relative overflow-hidden">
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-2xl font-black">أ</div>
          <div className="flex-1">
            <div className="font-extrabold text-lg">أحمد محمد</div>
            <div className="text-sm text-muted-foreground">+966 5X XXX XXXX</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-5">
          <div className="glass rounded-2xl p-3 text-center">
            <div className="text-xl font-black gradient-text">12</div>
            <div className="text-[10px] text-muted-foreground">طلبات</div>
          </div>
          <div className="glass rounded-2xl p-3 text-center">
            <div className="text-xl font-black gradient-text">٢٤٥٠</div>
            <div className="text-[10px] text-muted-foreground">نقطة ولاء</div>
          </div>
          <div className="glass rounded-2xl p-3 text-center">
            <div className="text-xl font-black gradient-text">VIP</div>
            <div className="text-[10px] text-muted-foreground">العضوية</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="glass rounded-3xl p-5 bg-gradient-to-br from-primary/20 to-accent/10">
          <div className="flex items-center gap-2"><Award className="h-5 w-5 text-primary" /><span className="font-extrabold">برنامج الولاء</span></div>
          <div className="mt-3 text-3xl font-black gradient-text">٢,٤٥٠ نقطة</div>
          <div className="text-xs text-muted-foreground mt-1">٥٥٠ نقطة للوصول لمستوى ذهبي</div>
          <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: "82%" }} />
          </div>
        </div>
        <div className="glass rounded-3xl p-5">
          <div className="flex items-center gap-2"><Target className="h-5 w-5 text-accent" /><span className="font-extrabold">مهام اليوم</span></div>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center justify-between"><span>سجل دخول يومي</span><span className="text-success font-bold">+10 ✓</span></li>
            <li className="flex items-center justify-between"><span>اطلب منتج</span><span className="text-primary font-bold">+50</span></li>
            <li className="flex items-center justify-between"><span>قيّم منتجاً اشتريته</span><span className="text-primary font-bold">+25</span></li>
          </ul>
        </div>
      </div>

      <div className="glass rounded-3xl mt-3 divide-y divide-white/5">
        {[
          { to: "/orders", icon: Package, label: "طلباتي" },
          { to: "/favorites", icon: Heart, label: "المنتجات المفضلة" },
          { to: "/coupons", icon: Tag, label: "كوبوناتي" },
          { to: "/profile", icon: Gift, label: "استبدال النقاط" },
          { to: "/profile", icon: Sparkles, label: "المكافآت اليومية" },
          { to: "/profile", icon: User, label: "بيانات الحساب" },
          { to: "/profile", icon: Settings, label: "الإعدادات" },
        ].map((i) => (
          <Link key={i.label} to={i.to as any} className="flex items-center gap-3 p-4 hover:bg-white/5 transition">
            <div className="h-9 w-9 rounded-xl bg-primary/10 grid place-items-center"><i.icon className="h-4 w-4 text-primary" /></div>
            <span className="flex-1 font-bold text-sm">{i.label}</span>
            <ChevronLeft className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
        <button className="w-full flex items-center gap-3 p-4 hover:bg-white/5 text-destructive">
          <div className="h-9 w-9 rounded-xl bg-destructive/10 grid place-items-center"><LogOut className="h-4 w-4" /></div>
          <span className="flex-1 font-bold text-sm text-right">تسجيل الخروج</span>
        </button>
      </div>
    </StoreShell>
  ),
});
