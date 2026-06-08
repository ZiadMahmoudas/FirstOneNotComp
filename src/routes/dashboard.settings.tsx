import { createFileRoute } from "@tanstack/react-router";
import { Store, Bell, CreditCard, Globe, Shield, Palette, ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/dashboard/settings")({
  component: SettingsPage,
});

const groups = [
  {
    title: "المتجر",
    items: [
      { icon: Store, label: "بيانات المتجر", desc: "الاسم، الشعار، العنوان" },
      { icon: Globe, label: "اللغة والعملة", desc: "العربية • ر.س" },
    ],
  },
  {
    title: "المدفوعات والشحن",
    items: [
      { icon: CreditCard, label: "طرق الدفع", desc: "نقدي، بطاقة، تحويل" },
      { icon: Globe, label: "خيارات الشحن", desc: "محافظات، رسوم، توصيل مجاني" },
    ],
  },
  {
    title: "الإشعارات والأمان",
    items: [
      { icon: Bell, label: "الإشعارات", desc: "تنبيهات الطلبات والمخزون" },
      { icon: Shield, label: "الأمان والصلاحيات", desc: "كلمة المرور، 2FA" },
    ],
  },
  {
    title: "المظهر",
    items: [
      { icon: Palette, label: "الثيم والألوان", desc: "داكن • وردي" },
    ],
  },
];

function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-up max-w-3xl">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">الإعدادات</h1>
        <p className="text-sm text-muted-foreground mt-1">تخصيص النظام والحساب</p>
      </div>

      {groups.map((g) => (
        <div key={g.title} className="space-y-2">
          <h2 className="text-xs font-bold text-muted-foreground px-2">{g.title}</h2>
          <div className="glass rounded-2xl overflow-hidden">
            {g.items.map((it, i) => (
              <button
                key={it.label}
                className={`w-full flex items-center gap-3 p-4 hover:bg-white/5 transition text-right ${
                  i < g.items.length - 1 ? "border-b border-white/5" : ""
                }`}
              >
                <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                  <it.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold">{it.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{it.desc}</div>
                </div>
                <ChevronLeft className="h-4 w-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="glass rounded-2xl p-5 border border-destructive/30">
        <h3 className="font-bold text-destructive mb-2">منطقة الخطر</h3>
        <p className="text-xs text-muted-foreground mb-4">إجراءات حساسة لا يمكن التراجع عنها.</p>
        <button className="rounded-xl bg-destructive/15 text-destructive px-4 py-2 text-sm font-bold">تسجيل الخروج من جميع الأجهزة</button>
      </div>
    </div>
  );
}
