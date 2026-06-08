import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import {
  ScanLine,
  ShoppingCart,
  RotateCcw,
  Upload,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  Package,
  Search,
  ArrowRight,
  Camera,
  CreditCard,
  Banknote,
  Wallet,
  Receipt,
  LogOut,
  AlertTriangle,
  Download,
  Printer,
  QrCode as QrCodeIcon,
} from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/seller")({
  head: () => ({
    meta: [
      { title: "لوحة البائع — مرشال" },
      { name: "description", content: "نقطة البيع: مسح QR، بيع، إرجاع، ورفع منتجات." },
    ],
  }),
  component: SellerDashboard,
});

type Product = {
  id: string;
  name: string;
  price: number;
  qty: number;
  emoji: string;
  category: string;
};

type CartLine = { product: Product; quantity: number };

const CATALOG: Product[] = [
  { id: "QR-A8F2K9", name: "ساعة ذكية برو", price: 150, qty: 42, emoji: "⌚", category: "إلكترونيات" },
  { id: "QR-B3X1M7", name: "سماعة لاسلكية", price: 130, qty: 18, emoji: "🎧", category: "إلكترونيات" },
  { id: "QR-C9P4Q2", name: "شاحن سريع ٦٥W", price: 50, qty: 96, emoji: "🔌", category: "إكسسوارات" },
  { id: "QR-D5Y8L1", name: "كيبل USB-C", price: 30, qty: 5, emoji: "🔗", category: "إكسسوارات" },
  { id: "QR-E1H7N3", name: "حقيبة لابتوب", price: 160, qty: 22, emoji: "💼", category: "حقائب" },
  { id: "QR-F4M2P8", name: "تيشيرت قطن", price: 95, qty: 60, emoji: "👕", category: "ملابس" },
  { id: "QR-G7K9R2", name: "مصباح LED", price: 75, qty: 12, emoji: "💡", category: "منزل" },
  { id: "QR-H0L5T6", name: "نظارة شمسية", price: 220, qty: 8, emoji: "🕶️", category: "إكسسوارات" },
];

type Tab = "sell" | "return" | "upload";

function SellerDashboard() {
  const [tab, setTab] = useState<Tab>("sell");
  const [toast, setToast] = useState<{ msg: string; type?: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2200);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 glass-strong border-b border-white/10">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Logo className="h-9 w-auto" />
            <div className="hidden sm:block">
              <div className="text-sm font-bold">نقطة البيع</div>
              <div className="text-[10px] text-muted-foreground">الفرع الرئيسي • أحمد البائع</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex glass rounded-xl px-3 py-1.5 text-xs">
              <span className="text-muted-foreground">مبيعات اليوم:</span>
              <span className="font-bold text-success mr-1">٢٤٨٠ ر.س</span>
            </div>
            <Link
              to="/dashboard"
              className="p-2 rounded-xl glass hover:bg-white/10"
              aria-label="لوحة الإدارة"
            >
              <LogOut className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-white/5">
          {[
            { k: "sell" as Tab, label: "بيع", icon: ShoppingCart },
            { k: "return" as Tab, label: "إرجاع", icon: RotateCcw },
            { k: "upload" as Tab, label: "رفع منتجات", icon: Upload },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold transition relative ${
                tab === t.k ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
              {tab === t.k && (
                <span className="absolute bottom-0 inset-x-4 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 p-4 md:p-6 pb-24">
        {tab === "sell" && <SellPanel onToast={showToast} />}
        {tab === "return" && <ReturnPanel onToast={showToast} />}
        {tab === "upload" && <UploadPanel onToast={showToast} />}
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-up">
          <div
            className={`glass-strong rounded-2xl px-5 py-3 flex items-center gap-2 border ${
              toast.type === "error" ? "border-destructive/40" : "border-success/30"
            }`}
          >
            {toast.type === "error" ? (
              <AlertTriangle className="h-5 w-5 text-destructive" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-success" />
            )}
            <span className="font-semibold text-sm">{toast.msg}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= SELL ================= */
function SellPanel({ onToast }: { onToast: (m: string, t?: "success" | "error") => void }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [scanOpen, setScanOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!search.trim()) return CATALOG;
    const s = search.trim().toLowerCase();
    return CATALOG.filter(
      (p) => p.name.toLowerCase().includes(s) || p.id.toLowerCase().includes(s),
    );
  }, [search]);

  const addToCart = (p: Product) => {
    setCart((prev) => {
      const i = prev.findIndex((c) => c.product.id === p.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], quantity: next[i].quantity + 1 };
        return next;
      }
      return [...prev, { product: p, quantity: 1 }];
    });
    onToast(`تمت إضافة ${p.name}`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.product.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    );
  };

  const removeLine = (id: string) => setCart((prev) => prev.filter((c) => c.product.id !== id));

  const handleScan = (code: string) => {
    const product = CATALOG.find((p) => p.id.toLowerCase() === code.toLowerCase());
    setScanOpen(false);
    if (!product) {
      onToast("الرمز غير موجود", "error");
      return;
    }
    addToCart(product);
  };

  const total = cart.reduce((s, c) => s + c.product.price * c.quantity, 0);
  const itemsCount = cart.reduce((s, c) => s + c.quantity, 0);

  return (
    <div className="grid lg:grid-cols-[1fr_380px] gap-4">
      {/* Left: scanner + products */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setScanOpen(true)}
            className="glass-strong rounded-2xl p-5 border border-primary/30 hover:border-primary transition group"
          >
            <div className="h-12 w-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mx-auto group-hover:scale-110 transition">
              <ScanLine className="h-6 w-6" />
            </div>
            <div className="mt-3 font-bold text-center">مسح QR</div>
            <div className="text-xs text-muted-foreground text-center mt-1">امسح رمز المنتج</div>
          </button>
          <div className="glass rounded-2xl p-5 flex flex-col justify-center">
            <div className="text-xs text-muted-foreground">مبيعات الجلسة</div>
            <div className="text-2xl font-black text-success mt-1">{total} ر.س</div>
            <div className="text-xs text-muted-foreground mt-1">{itemsCount} قطعة في السلة</div>
          </div>
        </div>

        <div className="glass rounded-2xl p-3">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن منتج للإضافة اليدوية..."
              className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pr-10 pl-4 outline-none focus:border-primary/50"
            />
          </div>
        </div>

        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              className="glass rounded-2xl p-3 text-right hover:border-primary/40 transition group"
            >
              <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center text-3xl mx-auto group-hover:scale-110 transition">
                {p.emoji}
              </div>
              <div className="mt-2 font-bold text-sm truncate">{p.name}</div>
              <div className="text-xs text-muted-foreground truncate">{p.category}</div>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="font-black text-primary text-sm">{p.price} ر.س</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    p.qty < 10 ? "bg-warning/15 text-warning" : "bg-success/15 text-success"
                  }`}
                >
                  {p.qty}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right: cart */}
      <aside className="lg:sticky lg:top-32 lg:h-fit glass-strong rounded-2xl p-4 border border-white/10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-black text-lg flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-primary" />
            السلة
          </h3>
          {cart.length > 0 && (
            <button
              onClick={() => setCart([])}
              className="text-xs text-destructive hover:underline"
            >
              إفراغ
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">
            <ShoppingCart className="h-10 w-10 mx-auto mb-2 opacity-40" />
            <div className="text-sm">السلة فارغة</div>
            <div className="text-xs mt-1">امسح QR أو اختر منتج</div>
          </div>
        ) : (
          <>
            <div className="space-y-2 max-h-[40vh] lg:max-h-[50vh] overflow-y-auto">
              {cart.map((c) => (
                <div key={c.product.id} className="flex items-center gap-2 p-2 rounded-xl bg-white/5">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 text-xl flex items-center justify-center">
                    {c.product.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold truncate">{c.product.name}</div>
                    <div className="text-xs text-primary font-bold">{c.product.price} ر.س</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQty(c.product.id, -1)}
                      className="h-7 w-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center font-bold text-sm">{c.quantity}</span>
                    <button
                      onClick={() => updateQty(c.product.id, 1)}
                      className="h-7 w-7 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 flex items-center justify-center"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeLine(c.product.id)}
                    className="p-1.5 rounded-lg text-destructive hover:bg-destructive/15"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 space-y-1.5 text-sm">
              <Row label="عدد القطع" value={String(itemsCount)} />
              <Row label="الإجمالي الفرعي" value={`${total} ر.س`} />
              <Row label="الضريبة (15%)" value={`${(total * 0.15).toFixed(0)} ر.س`} />
              <div className="flex justify-between pt-2 mt-2 border-t border-white/5">
                <span className="font-bold">الإجمالي</span>
                <span className="text-2xl font-black text-primary">
                  {(total * 1.15).toFixed(0)} ر.س
                </span>
              </div>
            </div>

            <button
              onClick={() => setCheckoutOpen(true)}
              className="mt-4 w-full py-3 rounded-2xl bg-primary text-primary-foreground font-black glow inline-flex items-center justify-center gap-2"
            >
              <Receipt className="h-5 w-5" /> إتمام البيع
            </button>
          </>
        )}
      </aside>

      {scanOpen && <ScanModal onClose={() => setScanOpen(false)} onScan={handleScan} />}
      {checkoutOpen && (
        <CheckoutModal
          total={total * 1.15}
          onClose={() => setCheckoutOpen(false)}
          onComplete={() => {
            setCheckoutOpen(false);
            setCart([]);
            onToast("تم إتمام البيع وطباعة الفاتورة");
          }}
        />
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}

/* ================= RETURN ================= */
function ReturnPanel({ onToast }: { onToast: (m: string, t?: "success" | "error") => void }) {
  const [step, setStep] = useState<"scan" | "form">("scan");
  const [scanOpen, setScanOpen] = useState(false);
  const [code, setCode] = useState("");
  const [product, setProduct] = useState<Product | null>(null);
  const [reason, setReason] = useState("");
  const [refund, setRefund] = useState<"cash" | "card" | "credit">("cash");

  const lookup = (c: string) => {
    const p = CATALOG.find((x) => x.id.toLowerCase() === c.toLowerCase());
    if (!p) {
      onToast("الرمز غير موجود", "error");
      return;
    }
    setProduct(p);
    setScanOpen(false);
    setStep("form");
  };

  const submit = () => {
    if (!reason.trim()) {
      onToast("اكتب سبب الإرجاع", "error");
      return;
    }
    onToast(`تم إرجاع ${product?.name} بنجاح`);
    setProduct(null);
    setReason("");
    setStep("scan");
  };

  if (step === "form" && product) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="glass-strong rounded-2xl p-5 border border-warning/30">
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-2xl bg-warning/15 text-3xl flex items-center justify-center">
              {product.emoji}
            </div>
            <div className="flex-1">
              <div className="font-black">{product.name}</div>
              <div className="text-xs text-muted-foreground">
                {product.id} • {product.category}
              </div>
              <div className="mt-1 font-bold text-warning">{product.price} ر.س</div>
            </div>
            <button
              onClick={() => {
                setProduct(null);
                setStep("scan");
              }}
              className="p-2 rounded-lg hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 space-y-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">سبب الإرجاع *</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
            >
              <option value="">— اختر السبب —</option>
              <option value="defective">منتج معيب</option>
              <option value="wrong">منتج خاطئ</option>
              <option value="not_satisfied">العميل غير راضٍ</option>
              <option value="size">المقاس غير مناسب</option>
              <option value="other">سبب آخر</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">طريقة استرداد المبلغ</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { k: "cash" as const, label: "نقدي", icon: Banknote },
                { k: "card" as const, label: "بطاقة", icon: CreditCard },
                { k: "credit" as const, label: "رصيد", icon: Wallet },
              ].map((m) => (
                <button
                  key={m.k}
                  onClick={() => setRefund(m.k)}
                  className={`py-3 rounded-xl font-semibold transition flex flex-col items-center gap-1 ${
                    refund === m.k
                      ? "bg-primary/20 text-primary ring-1 ring-primary"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <m.icon className="h-4 w-4" />
                  <span className="text-xs">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">ملاحظات (اختياري)</label>
            <textarea
              rows={3}
              placeholder="ملاحظات إضافية حول حالة المنتج..."
              className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50 resize-none"
            />
          </div>

          <div className="rounded-xl bg-warning/10 border border-warning/20 p-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">المبلغ المسترد</span>
            <span className="text-xl font-black text-warning">{product.price} ر.س</span>
          </div>

          <button
            onClick={submit}
            className="w-full py-3 rounded-2xl bg-warning text-warning-foreground font-black inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="h-5 w-5" /> تأكيد الإرجاع
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto text-center space-y-5 pt-6">
      <div className="h-24 w-24 rounded-3xl bg-warning/15 text-warning mx-auto flex items-center justify-center">
        <RotateCcw className="h-12 w-12" />
      </div>
      <div>
        <h2 className="text-2xl font-black">إرجاع منتج</h2>
        <p className="text-sm text-muted-foreground mt-2">
          امسح رمز QR المنتج المراد إرجاعه أو أدخله يدوياً
        </p>
      </div>

      <button
        onClick={() => setScanOpen(true)}
        className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold glow inline-flex items-center justify-center gap-2"
      >
        <ScanLine className="h-5 w-5" /> مسح رمز QR
      </button>

      <div className="glass rounded-2xl p-4">
        <label className="text-xs text-muted-foreground mb-1.5 block text-right">
          أو أدخل الرمز يدوياً
        </label>
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="QR-XXXXXX"
            className="flex-1 rounded-xl bg-white/5 border border-white/10 py-2.5 px-4 outline-none focus:border-primary/50 font-mono"
          />
          <button
            onClick={() => code.trim() && lookup(code.trim())}
            className="rounded-xl bg-primary text-primary-foreground px-5 font-bold"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
        </div>
      </div>

      {scanOpen && <ScanModal onClose={() => setScanOpen(false)} onScan={lookup} />}
    </div>
  );
}

/* ================= UPLOAD ================= */
type UploadedBatch = {
  productId: string;
  name: string;
  emoji: string;
  price: number;
  category: string;
  qrCodes: string[]; // unit codes
  createdAt: string;
};

function genUnitCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "QR-";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function UploadPanel({ onToast }: { onToast: (m: string) => void }) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("📦");
  const [category, setCategory] = useState("إلكترونيات");
  const [buy, setBuy] = useState<number>(0);
  const [sell, setSell] = useState<number>(0);
  const [qty, setQty] = useState<number>(1);
  const [generateQr, setGenerateQr] = useState(true);
  const [batch, setBatch] = useState<UploadedBatch[]>([]);
  const [viewing, setViewing] = useState<UploadedBatch | null>(null);

  const emojiChoices = ["📦", "⌚", "🎧", "🔌", "🔗", "📱", "💼", "👕", "💡", "🎮", "📷", "🕶️"];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || sell <= 0) {
      onToast("املأ الاسم والسعر");
      return;
    }
    const productId = `P-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const qrCodes = generateQr ? Array.from({ length: qty }, () => genUnitCode()) : [];
    const entry: UploadedBatch = {
      productId,
      name,
      emoji,
      price: sell,
      category,
      qrCodes,
      createdAt: new Date().toLocaleTimeString("ar-EG"),
    };
    setBatch((prev) => [entry, ...prev]);
    onToast(`تم رفع ${name}${generateQr ? ` + ${qty} رمز QR` : ""}`);
    if (generateQr) setViewing(entry);
    setName("");
    setBuy(0);
    setSell(0);
    setQty(1);
  };

  return (
    <div className="grid lg:grid-cols-[1fr_380px] gap-4">
      <form onSubmit={submit} className="glass-strong rounded-2xl p-5 space-y-4 border border-white/10">
        <h2 className="text-xl font-black flex items-center gap-2">
          <Upload className="h-5 w-5 text-primary" /> رفع منتج جديد
        </h2>

        <button
          type="button"
          className="w-full rounded-2xl border-2 border-dashed border-white/15 hover:border-primary/50 p-6 text-center transition"
        >
          <Camera className="h-8 w-8 mx-auto text-primary mb-2" />
          <div className="text-sm font-bold">التقاط صورة المنتج</div>
          <div className="text-xs text-muted-foreground mt-1">أو اسحب وأفلت الصورة هنا</div>
        </button>

        <div>
          <label className="text-xs text-muted-foreground mb-1.5 block">الأيقونة</label>
          <div className="flex flex-wrap gap-2">
            {emojiChoices.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                className={`h-11 w-11 rounded-xl text-2xl flex items-center justify-center transition ${
                  emoji === e ? "bg-primary/20 ring-2 ring-primary" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-1.5 block">اسم المنتج *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="مثال: سماعة لاسلكية"
            className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-4 outline-none focus:border-primary/50"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-1.5 block">الفئة</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
          >
            {["إلكترونيات", "إكسسوارات", "حقائب", "ملابس", "منزل"].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">سعر الشراء</label>
            <input
              type="number"
              min={0}
              value={buy}
              onChange={(e) => setBuy(Number(e.target.value))}
              className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">سعر البيع *</label>
            <input
              type="number"
              min={0}
              value={sell}
              onChange={(e) => setSell(Number(e.target.value))}
              required
              className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">الكمية</label>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
            />
          </div>
        </div>

        {sell > 0 && buy > 0 && (
          <div className="rounded-xl bg-success/10 border border-success/20 p-3 text-sm flex items-center justify-between">
            <span className="text-muted-foreground">هامش الربح</span>
            <span className="font-bold text-success">
              {(sell - buy).toFixed(2)} ر.س ({(((sell - buy) / buy) * 100).toFixed(0)}%)
            </span>
          </div>
        )}

        <label className="flex items-center gap-3 p-3 rounded-xl bg-white/5 cursor-pointer">
          <input
            type="checkbox"
            checked={generateQr}
            onChange={(e) => setGenerateQr(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          <div className="flex-1">
            <div className="text-sm font-bold">توليد رموز QR تلقائياً</div>
            <div className="text-xs text-muted-foreground">سيتم إنشاء رمز قابل للتحميل لكل وحدة</div>
          </div>
        </label>

        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-primary text-primary-foreground font-black glow inline-flex items-center justify-center gap-2"
        >
          <Plus className="h-5 w-5" /> رفع المنتج
        </button>
      </form>

      <aside className="space-y-3">
        <div className="glass rounded-2xl p-4">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Package className="h-4 w-4 text-primary" />
            المرفوع في هذه الجلسة
          </h3>
          {batch.length === 0 ? (
            <div className="text-center py-6 text-xs text-muted-foreground">
              لم يتم رفع أي منتج بعد
            </div>
          ) : (
            <div className="space-y-2">
              {batch.map((b) => (
                <div key={b.productId} className="p-3 rounded-xl bg-white/5">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 text-xl flex items-center justify-center">
                      {b.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold truncate">{b.name}</div>
                      <div className="text-[10px] text-muted-foreground">
                        {b.productId} • {b.qrCodes.length} رمز • {b.price} ر.س
                      </div>
                    </div>
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                  </div>
                  {b.qrCodes.length > 0 && (
                    <button
                      onClick={() => setViewing(b)}
                      className="mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary/15 text-primary hover:bg-primary/25 py-1.5 text-xs font-bold"
                    >
                      <QrCodeIcon className="h-3 w-3" /> عرض وتحميل الرموز
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass rounded-2xl p-4 text-xs text-muted-foreground space-y-2">
          <div className="font-bold text-foreground mb-1">نصائح سريعة</div>
          <div>• استخدم صوراً واضحة بإضاءة جيدة</div>
          <div>• حمّل الرموز كـ PNG منفصلة أو ورقة طباعة جاهزة</div>
          <div>• الصق الرمز على كل وحدة قبل عرضها للبيع</div>
        </div>
      </aside>

      {viewing && <QrSheetModal batch={viewing} onClose={() => setViewing(null)} onToast={onToast} />}
    </div>
  );
}

/* ---------- QR Sheet modal: preview, download single PNG, download all sheet, print ---------- */
function QrSheetModal({
  batch,
  onClose,
  onToast,
}: {
  batch: UploadedBatch;
  onClose: () => void;
  onToast: (m: string) => void;
}) {
  const [previews, setPreviews] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const out: Record<string, string> = {};
      for (const code of batch.qrCodes) {
        out[code] = await QRCode.toDataURL(code, {
          margin: 1,
          width: 220,
          color: { dark: "#000000", light: "#ffffff" },
        });
      }
      if (!cancelled) setPreviews(out);
    })();
    return () => {
      cancelled = true;
    };
  }, [batch]);

  const downloadOne = (code: string) => {
    const url = previews[code];
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `${code}.png`;
    a.click();
    onToast(`تم تحميل ${code}`);
  };

  const downloadSheet = async () => {
    // Compose all QR codes into one big PNG sheet via canvas
    const codes = batch.qrCodes;
    const cols = Math.min(4, codes.length);
    const cellW = 260;
    const cellH = 300;
    const rows = Math.ceil(codes.length / cols);
    const headerH = 80;
    const canvas = document.createElement("canvas");
    canvas.width = cols * cellW + 40;
    canvas.height = headerH + rows * cellH + 40;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0a0a0a";
    ctx.font = "bold 28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${batch.emoji} ${batch.name}`, canvas.width / 2, 38);
    ctx.font = "16px sans-serif";
    ctx.fillStyle = "#555";
    ctx.fillText(`${batch.productId} • ${batch.qrCodes.length} وحدة`, canvas.width / 2, 62);

    for (let i = 0; i < codes.length; i++) {
      const code = codes[i];
      const row = Math.floor(i / cols);
      const col = i % cols;
      const x = 20 + col * cellW;
      const y = headerH + row * cellH;
      const img = new Image();
      img.src = previews[code];
      await new Promise<void>((res) => {
        img.onload = () => res();
        img.onerror = () => res();
      });
      ctx.drawImage(img, x + 20, y + 10, cellW - 40, cellW - 40);
      ctx.fillStyle = "#0a0a0a";
      ctx.font = "bold 16px monospace";
      ctx.textAlign = "center";
      ctx.fillText(code, x + cellW / 2, y + cellW + 20);
      ctx.font = "13px sans-serif";
      ctx.fillStyle = "#666";
      ctx.fillText(batch.name, x + cellW / 2, y + cellW + 40);
    }

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${batch.productId}-qr-sheet.png`;
      a.click();
      URL.revokeObjectURL(url);
      onToast("تم تحميل ورقة الرموز");
    });
  };

  const printSheet = () => {
    const win = window.open("", "_blank", "width=900,height=900");
    if (!win) return;
    const cards = batch.qrCodes
      .map(
        (c) => `
        <div style="border:1px solid #ccc;border-radius:10px;padding:10px;text-align:center;break-inside:avoid;">
          <img src="${previews[c]}" style="width:100%;max-width:180px;aspect-ratio:1;" />
          <div style="font-family:monospace;font-weight:bold;font-size:12px;margin-top:6px;">${c}</div>
          <div style="font-size:11px;color:#555;">${batch.name}</div>
        </div>`,
      )
      .join("");
    win.document.write(`<!doctype html><html dir="rtl"><head><title>QR ${batch.name}</title>
      <style>
        body{font-family:system-ui,sans-serif;margin:20px;}
        h1{text-align:center;margin:0 0 4px;}
        .meta{text-align:center;color:#666;font-size:12px;margin-bottom:18px;}
        .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;}
        @media print{@page{margin:10mm;}}
      </style></head><body>
      <h1>${batch.emoji} ${batch.name}</h1>
      <div class="meta">${batch.productId} • ${batch.qrCodes.length} وحدة • ${batch.price} ر.س</div>
      <div class="grid">${cards}</div>
      <script>window.onload=()=>setTimeout(()=>window.print(),300)</script>
      </body></html>`);
    win.document.close();
  };

  const ready = Object.keys(previews).length === batch.qrCodes.length;

  return (
    <ModalShell title={`رموز QR — ${batch.name}`} onClose={onClose}>
      <div className="rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 border border-primary/20 p-4 flex items-center gap-3 mb-4">
        <div className="h-14 w-14 rounded-2xl bg-white/10 text-3xl flex items-center justify-center">
          {batch.emoji}
        </div>
        <div className="flex-1">
          <div className="font-black">{batch.name}</div>
          <div className="text-xs text-muted-foreground">
            {batch.productId} • {batch.qrCodes.length} وحدة • {batch.price} ر.س
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[45vh] overflow-y-auto">
        {batch.qrCodes.map((code) => (
          <div key={code} className="bg-white rounded-xl p-2 text-center">
            <div className="aspect-square bg-white">
              {previews[code] ? (
                <img src={previews[code]} alt={code} className="w-full h-full object-contain" />
              ) : (
                <div className="w-full h-full grid place-items-center text-black/40 text-xs">…</div>
              )}
            </div>
            <div className="font-mono text-[10px] font-bold text-black mt-1 truncate">{code}</div>
            <button
              onClick={() => downloadOne(code)}
              disabled={!previews[code]}
              className="mt-1 w-full inline-flex items-center justify-center gap-1 rounded-md bg-primary/15 text-primary hover:bg-primary/25 py-1 text-[10px] font-bold disabled:opacity-40"
            >
              <Download className="h-3 w-3" /> PNG
            </button>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button
          onClick={printSheet}
          disabled={!ready}
          className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Printer className="h-4 w-4" /> طباعة
        </button>
        <button
          onClick={downloadSheet}
          disabled={!ready}
          className="py-2.5 rounded-xl bg-primary text-primary-foreground font-bold glow inline-flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Download className="h-4 w-4" /> تحميل الكل (PNG)
        </button>
      </div>
    </ModalShell>
  );
}


/* ================= SHARED MODALS ================= */
function ScanModal({ onClose, onScan }: { onClose: () => void; onScan: (code: string) => void }) {
  const [code, setCode] = useState("");
  return (
    <ModalShell title="مسح رمز QR" onClose={onClose}>
      <div className="rounded-2xl overflow-hidden border border-white/10 bg-black aspect-square relative">
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative w-2/3 aspect-square">
            <div className="absolute inset-0 border-2 border-primary/60 rounded-2xl" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
            <ScanLine className="absolute inset-0 m-auto h-16 w-16 text-primary/60 animate-pulse" />
          </div>
        </div>
        <div className="absolute bottom-3 inset-x-3 text-center text-xs text-white/70">
          وجه الكاميرا نحو الرمز
        </div>
      </div>
      <div className="mt-4">
        <label className="text-xs text-muted-foreground mb-1.5 block">أو أدخل الرمز يدوياً</label>
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="QR-XXXXXX"
            className="flex-1 rounded-xl bg-white/5 border border-white/10 py-2.5 px-4 outline-none focus:border-primary/50 font-mono"
            autoFocus
          />
          <button
            onClick={() => code.trim() && onScan(code.trim())}
            className="rounded-xl bg-primary text-primary-foreground px-5 font-bold glow"
          >
            تأكيد
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="text-[10px] text-muted-foreground self-center">جرب:</span>
          {["QR-A8F2K9", "QR-B3X1M7", "QR-C9P4Q2"].map((c) => (
            <button
              key={c}
              onClick={() => onScan(c)}
              className="text-[10px] font-mono px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

function CheckoutModal({
  total,
  onClose,
  onComplete,
}: {
  total: number;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [method, setMethod] = useState<"cash" | "card" | "wallet">("cash");
  return (
    <ModalShell title="إتمام البيع" onClose={onClose}>
      <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 p-5 text-center">
        <div className="text-xs text-muted-foreground">المبلغ الإجمالي</div>
        <div className="text-4xl font-black text-primary mt-1">{total.toFixed(0)} ر.س</div>
      </div>

      <div className="mt-4">
        <label className="text-xs text-muted-foreground mb-2 block">طريقة الدفع</label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "cash" as const, label: "نقدي", icon: Banknote },
            { k: "card" as const, label: "بطاقة", icon: CreditCard },
            { k: "wallet" as const, label: "محفظة", icon: Wallet },
          ].map((m) => (
            <button
              key={m.k}
              onClick={() => setMethod(m.k)}
              className={`py-4 rounded-xl font-semibold transition flex flex-col items-center gap-1 ${
                method === m.k
                  ? "bg-primary/20 text-primary ring-1 ring-primary"
                  : "bg-white/5 hover:bg-white/10"
              }`}
            >
              <m.icon className="h-5 w-5" />
              <span className="text-xs">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="text-xs text-muted-foreground mb-1.5 block">رقم جوال العميل (اختياري)</label>
        <input
          placeholder="05XXXXXXXX"
          className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-4 outline-none focus:border-primary/50"
        />
      </div>

      <div className="mt-5 flex gap-2">
        <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 font-semibold">
          إلغاء
        </button>
        <button
          onClick={onComplete}
          className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold glow inline-flex items-center justify-center gap-2"
        >
          <Receipt className="h-4 w-4" /> تأكيد وطباعة
        </button>
      </div>
    </ModalShell>
  );
}

function ModalShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-up">
      <div className="glass-strong w-full md:max-w-md md:rounded-3xl rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto border border-white/10">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-black">{title}</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10" aria-label="إغلاق">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
