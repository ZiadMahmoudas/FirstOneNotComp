import { createFileRoute } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { coupons } from "@/lib/store-data";
import { Copy, Tag } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/coupons")({
  component: () => {
    const [copied, setCopied] = useState("");
    const copy = (code: string) => {
      navigator.clipboard?.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied(""), 1500);
    };
    return (
      <StoreShell>
        <h1 className="text-2xl font-black mb-4">الكوبونات المتاحة</h1>
        <div className="space-y-3">
          {coupons.map((c) => (
            <div key={c.code} className="relative glass-strong rounded-3xl p-5 flex items-center gap-4 overflow-hidden">
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-accent grid place-items-center">
                <Tag className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex-1 relative">
                <div className="text-2xl font-black gradient-text">{c.type === "percent" ? `${c.discount}٪` : `${c.discount} ر.س`}</div>
                <div className="text-sm font-bold">{c.desc}</div>
              </div>
              <button onClick={() => copy(c.code)} className="relative px-4 py-2 rounded-2xl bg-primary text-primary-foreground font-extrabold text-sm flex items-center gap-2">
                {copied === c.code ? "تم النسخ ✓" : <>{c.code} <Copy className="h-3 w-3" /></>}
              </button>
            </div>
          ))}
        </div>
      </StoreShell>
    );
  },
});
