import { createFileRoute } from "@tanstack/react-router";
import { UserCog, Plus, Shield, Edit2, Trash2 } from "lucide-react";

export const Route = createFileRoute("/dashboard/users")({
  component: UsersPage,
});

const users = [
  { name: "محمد العتيبي", email: "admin@marshal.app", role: "مدير عام", initial: "م", color: "primary", online: true },
  { name: "أحمد السبيعي", email: "ahmed@marshal.app", role: "مشرف", initial: "أ", color: "accent", online: true },
  { name: "سارة القحطاني", email: "sara@marshal.app", role: "أمين صندوق", initial: "س", color: "primary", online: false },
  { name: "خالد المطيري", email: "khaled@marshal.app", role: "أمين مخزن", initial: "خ", color: "accent", online: true },
  { name: "نورا الشهري", email: "noura@marshal.app", role: "موظف مبيعات", initial: "ن", color: "primary", online: false },
];

const roles = [
  { name: "مدير عام", count: 1, perms: "صلاحيات كاملة" },
  { name: "مشرف", count: 1, perms: "إدارة وتقارير" },
  { name: "أمين صندوق", count: 1, perms: "مبيعات ومرتجعات" },
  { name: "أمين مخزن", count: 1, perms: "مخزون ومنتجات" },
  { name: "موظف مبيعات", count: 1, perms: "بيع فقط" },
];

function UsersPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">المستخدمون والصلاحيات</h1>
          <p className="text-sm text-muted-foreground mt-1">{users.length} مستخدم • {roles.length} دور</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 font-bold glow">
          <Plus className="h-4 w-4" /> إضافة مستخدم
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-2xl p-5 lg:col-span-2">
          <h3 className="font-bold mb-4">المستخدمون</h3>
          <div className="space-y-2">
            {users.map((u) => (
              <div key={u.email} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition group">
                <div className="relative">
                  <div className={`h-11 w-11 rounded-full bg-${u.color}/20 flex items-center justify-center font-bold text-lg`} style={{ color: `var(--color-${u.color})` }}>
                    {u.initial}
                  </div>
                  {u.online && <span className="absolute bottom-0 left-0 h-3 w-3 rounded-full bg-success border-2 border-background" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{u.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{u.email}</div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-full bg-primary/15 text-primary font-bold whitespace-nowrap">{u.role}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10"><Edit2 className="h-3.5 w-3.5" /></button>
                  <button className="p-2 rounded-lg bg-destructive/15 text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-bold mb-4">الأدوار</h3>
          <div className="space-y-2">
            {roles.map((r) => (
              <div key={r.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                <div className="h-9 w-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                  <Shield className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-[11px] text-muted-foreground">{r.perms}</div>
                </div>
                <span className="text-xs font-bold text-muted-foreground">{r.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
