import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreShell } from "@/components/StoreShell";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/lib/store-data";
import { Sparkles, Truck, ShieldCheck, RefreshCw, ChevronLeft, Flame, Gift } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مرشال — متجرك العصري للتسوق الذكي" },
      { name: "description", content: "تسوق آلاف المنتجات الإلكترونية والأزياء والتجميل بأفضل الأسعار وتوصيل سريع." },
    ],
  }),
  component: Home,
});

function Section({ title, link, children, icon: Icon }: any) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-extrabold flex items-center gap-2">
          {Icon && <Icon className="h-5 w-5 text-primary" />} {title}
        </h2>
        {link && (
          <Link to={link} className="text-xs font-bold text-primary flex items-center gap-1">
            عرض الكل <ChevronLeft className="h-4 w-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Home() {
  const featured = products.filter((p) => p.featured);
  const newArrivals = products.filter((p) => p.newArrival);
  const bestSellers = products.filter((p) => p.bestSeller);
  const offers = products.filter((p) => p.oldPrice);

  return (
    <StoreShell>
      <div className="space-y-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-3xl glass-strong p-6 md:p-10">
          <div className="absolute -top-10 -left-10 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> عروض الموسم
              </div>
              <h1 className="mt-3 text-3xl md:text-5xl font-black leading-tight">
                تسوّق <span className="gradient-text">الأفضل</span><br /> بأسعار تصدمك
              </h1>
              <p className="mt-3 text-sm md:text-base text-muted-foreground">
                خصومات تصل إلى ٥٠٪ على آلاف المنتجات، توصيل سريع، ودفع عند الاستلام.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link to="/offers" className="rounded-2xl bg-primary text-primary-foreground px-5 py-3 text-sm font-bold glow">
                  تسوّق العروض
                </Link>
                <Link to="/categories" className="rounded-2xl glass px-5 py-3 text-sm font-bold">
                  تصفح الأقسام
                </Link>
              </div>
            </div>
            <div className="relative hidden md:block">
              <img src="https://picsum.photos/seed/heroshop/500/400" alt="hero" className="rounded-3xl shadow-2xl animate-float" />
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { i: Truck, t: "توصيل سريع", d: "خلال ٢٤ ساعة" },
            { i: ShieldCheck, t: "دفع آمن", d: "تشفير كامل" },
            { i: RefreshCw, t: "إرجاع مجاني", d: "خلال ١٤ يوم" },
            { i: Gift, t: "نقاط ولاء", d: "هدايا حصرية" },
          ].map((b) => (
            <div key={b.t} className="glass rounded-2xl p-3 text-center">
              <b.i className="h-5 w-5 mx-auto text-primary" />
              <div className="mt-1.5 text-xs font-bold">{b.t}</div>
              <div className="text-[10px] text-muted-foreground">{b.d}</div>
            </div>
          ))}
        </div>

        {/* Categories slider */}
        <Section title="تسوّق حسب القسم" link="/categories">
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
            {categories.map((c) => (
              <Link key={c.id} to="/products" search={{ cat: c.id } as any} className="snap-start shrink-0 w-24 md:w-28 text-center">
                <div className={`aspect-square rounded-3xl bg-gradient-to-br ${c.color} border border-white/10 grid place-items-center text-3xl md:text-4xl transition hover:scale-105`}>
                  {c.icon}
                </div>
                <div className="mt-2 text-xs font-bold">{c.name}</div>
              </Link>
            ))}
          </div>
        </Section>

        {/* Promo banners */}
        <div className="grid md:grid-cols-2 gap-3">
          <Link to="/offers" className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-primary/30 to-primary/5 border border-primary/30">
            <div className="text-xs font-bold text-primary">عرض اليوم</div>
            <div className="text-2xl font-black mt-1">خصم ٥٠٪ على الإلكترونيات</div>
            <div className="text-xs text-muted-foreground mt-1">العرض ينتهي اليوم</div>
            <Flame className="absolute -bottom-4 -left-4 h-24 w-24 text-primary/30" />
          </Link>
          <Link to="/coupons" className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-accent/30 to-accent/5 border border-accent/30">
            <div className="text-xs font-bold text-accent-foreground">كوبون حصري</div>
            <div className="text-2xl font-black mt-1">WELCOME10 — ١٠٪ خصم</div>
            <div className="text-xs text-muted-foreground mt-1">لأول طلب فقط</div>
            <Gift className="absolute -bottom-4 -left-4 h-24 w-24 text-accent/30" />
          </Link>
        </div>

        <Section title="المنتجات المميزة" link="/products" icon={Sparkles}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {featured.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Section>

        <Section title="عروض حصرية" link="/offers" icon={Flame}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {offers.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Section>

        <Section title="وصل حديثاً" link="/products" icon={Sparkles}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Section>

        <Section title="الأكثر مبيعاً" link="/products" icon={Flame}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Section>
      </div>
    </StoreShell>
  );
}
