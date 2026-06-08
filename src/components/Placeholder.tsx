import { Link } from "@tanstack/react-router";
import { Construction } from "lucide-react";

export function Placeholder({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl md:text-3xl font-black">{title}</h1>
        <p className="text-sm text-muted-foreground mt-1">{desc}</p>
      </div>
      <div className="glass rounded-3xl p-12 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary mb-4 animate-float">
          <Construction className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold mb-2">قيد التطوير</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          هذه الميزة قيد البناء وستكون متاحة قريباً. الواجهة جاهزة وستُربط بالخادم في المرحلة التالية.
        </p>
        <Link to="/dashboard" className="inline-flex mt-6 rounded-xl bg-primary text-primary-foreground px-5 py-2.5 font-bold">
          العودة للوحة التحكم
        </Link>
      </div>
    </div>
  );
}
