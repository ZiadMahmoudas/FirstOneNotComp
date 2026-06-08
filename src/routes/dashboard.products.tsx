import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  Package,
  X,
  LayoutGrid,
  List as ListIcon,
  ArrowUpDown,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/products")({
  component: ProductsPage,
});

type Product = {
  id: string;
  name: string;
  category: string;
  buyPrice: number;
  sellPrice: number;
  qty: number;
  status: "active" | "inactive";
  emoji: string;
};

const CATEGORIES = ["إلكترونيات", "إكسسوارات", "حقائب", "ملابس", "منزل"];

const initial: Product[] = [
  { id: "P-001", name: "ساعة ذكية برو", category: "إلكترونيات", buyPrice: 100, sellPrice: 150, qty: 42, status: "active", emoji: "⌚" },
  { id: "P-002", name: "سماعة لاسلكية", category: "إلكترونيات", buyPrice: 80, sellPrice: 130, qty: 18, status: "active", emoji: "🎧" },
  { id: "P-003", name: "شاحن سريع ٦٥W", category: "إكسسوارات", buyPrice: 25, sellPrice: 50, qty: 96, status: "active", emoji: "🔌" },
  { id: "P-004", name: "كيبل USB-C", category: "إكسسوارات", buyPrice: 10, sellPrice: 30, qty: 5, status: "active", emoji: "🔗" },
  { id: "P-005", name: "حامل موبايل معدني", category: "إكسسوارات", buyPrice: 15, sellPrice: 35, qty: 0, status: "inactive", emoji: "📱" },
  { id: "P-006", name: "حقيبة لابتوب", category: "حقائب", buyPrice: 90, sellPrice: 160, qty: 22, status: "active", emoji: "💼" },
  { id: "P-007", name: "تيشيرت قطن بريميوم", category: "ملابس", buyPrice: 40, sellPrice: 95, qty: 60, status: "active", emoji: "👕" },
  { id: "P-008", name: "مصباح LED ذكي", category: "منزل", buyPrice: 35, sellPrice: 75, qty: 12, status: "active", emoji: "💡" },
];

type SortKey = "name" | "price-asc" | "price-desc" | "qty-asc" | "qty-desc";

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initial);
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [category, setCategory] = useState<string>("الكل");
  const [status, setStatus] = useState<"all" | "active" | "inactive" | "low">("all");
  const [sort, setSort] = useState<SortKey>("name");
  const [showFilters, setShowFilters] = useState(false);

  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(s) || p.id.toLowerCase().includes(s));
    }
    if (category !== "الكل") list = list.filter((p) => p.category === category);
    if (status === "active") list = list.filter((p) => p.status === "active");
    if (status === "inactive") list = list.filter((p) => p.status === "inactive");
    if (status === "low") list = list.filter((p) => p.qty > 0 && p.qty < 10);

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.sellPrice - b.sellPrice); break;
      case "price-desc": list.sort((a, b) => b.sellPrice - a.sellPrice); break;
      case "qty-asc": list.sort((a, b) => a.qty - b.qty); break;
      case "qty-desc": list.sort((a, b) => b.qty - a.qty); break;
      default: list.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    }
    return list;
  }, [products, q, category, status, sort]);

  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter((p) => p.status === "active").length;
    const low = products.filter((p) => p.qty > 0 && p.qty < 10).length;
    const out = products.filter((p) => p.qty === 0).length;
    return { total, active, low, out };
  }, [products]);

  const openAdd = () => { setEditing(null); setOpen(true); };
  const openEdit = (p: Product) => { setEditing(p); setOpen(true); };

  const handleSave = (data: Omit<Product, "id"> & { id?: string }) => {
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...editing, ...data } : p)));
      showToast("تم تحديث المنتج بنجاح");
    } else {
      const id = `P-${String(products.length + 1).padStart(3, "0")}`;
      setProducts((prev) => [{ id, ...data } as Product, ...prev]);
      showToast("تم إضافة المنتج بنجاح");
    }
    setOpen(false);
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    setProducts((prev) => prev.filter((p) => p.id !== confirmDelete.id));
    showToast("تم حذف المنتج");
    setConfirmDelete(null);
  };

  return (
    <div className="space-y-6 animate-fade-up pb-24 md:pb-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">إدارة المنتجات</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {filtered.length} من أصل {products.length} منتج
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-2.5 font-bold glow hover:opacity-90 transition"
        >
          <Plus className="h-4 w-4" />
          إضافة منتج جديد
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "إجمالي المنتجات", value: stats.total, color: "text-primary" },
          { label: "منتجات نشطة", value: stats.active, color: "text-success" },
          { label: "مخزون منخفض", value: stats.low, color: "text-warning" },
          { label: "نفد المخزون", value: stats.out, color: "text-destructive" },
        ].map((s) => (
          <div key={s.label} className="glass rounded-2xl p-4">
            <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="glass rounded-2xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث باسم المنتج أو الكود..."
              className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pr-10 pl-4 outline-none focus:border-primary/50"
            />
          </div>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-semibold transition ${
              showFilters ? "bg-primary/15 text-primary border border-primary/30" : "glass"
            }`}
          >
            <Filter className="h-4 w-4" />
            تصفية
          </button>
          <div className="flex gap-1 rounded-xl glass p-1">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg transition ${view === "grid" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}
              aria-label="عرض شبكي"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-lg transition ${view === "list" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}
              aria-label="عرض قائمة"
            >
              <ListIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="grid gap-3 md:grid-cols-3 pt-2 border-t border-white/5">
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">الفئة</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
              >
                <option value="الكل">كل الفئات</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">الحالة</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as typeof status)}
                className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
              >
                <option value="all">الكل</option>
                <option value="active">نشط</option>
                <option value="inactive">متوقف</option>
                <option value="low">مخزون منخفض</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block flex items-center gap-1">
                <ArrowUpDown className="h-3 w-3" /> الترتيب
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
              >
                <option value="name">الاسم (أ-ي)</option>
                <option value="price-asc">السعر (الأقل)</option>
                <option value="price-desc">السعر (الأعلى)</option>
                <option value="qty-asc">الكمية (الأقل)</option>
                <option value="qty-desc">الكمية (الأكثر)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Products */}
      {view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className="glass rounded-2xl p-5 hover:border-primary/40 transition group animate-fade-up"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div className="flex items-start justify-between">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
                  {p.emoji}
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${
                  p.status === "active" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
                }`}>
                  {p.status === "active" ? "نشط" : "متوقف"}
                </span>
              </div>
              <h3 className="mt-4 font-bold text-lg">{p.name}</h3>
              <div className="text-xs text-muted-foreground mt-0.5">{p.category} • {p.id}</div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white/5 py-2">
                  <div className="text-xs text-muted-foreground">شراء</div>
                  <div className="text-sm font-bold">{p.buyPrice}</div>
                </div>
                <div className="rounded-xl bg-primary/10 py-2">
                  <div className="text-xs text-muted-foreground">بيع</div>
                  <div className="text-sm font-bold text-primary">{p.sellPrice}</div>
                </div>
                <div className={`rounded-xl py-2 ${p.qty < 10 ? "bg-warning/10" : "bg-white/5"}`}>
                  <div className="text-xs text-muted-foreground">الكمية</div>
                  <div className={`text-sm font-bold ${p.qty < 10 ? "text-warning" : ""}`}>{p.qty}</div>
                </div>
              </div>
              <div className="mt-4 flex gap-2 md:opacity-0 md:group-hover:opacity-100 transition">
                <button
                  onClick={() => openEdit(p)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-white/5 hover:bg-white/10 py-2 text-xs font-semibold"
                >
                  <Edit2 className="h-3 w-3" /> تعديل
                </button>
                <button
                  onClick={() => setConfirmDelete(p)}
                  className="inline-flex items-center justify-center rounded-lg bg-destructive/15 text-destructive hover:bg-destructive/25 px-3 py-2 text-xs"
                  aria-label="حذف"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-xs text-muted-foreground">
                <tr>
                  <th className="text-right p-3 font-semibold">المنتج</th>
                  <th className="text-right p-3 font-semibold hidden md:table-cell">الفئة</th>
                  <th className="text-right p-3 font-semibold">السعر</th>
                  <th className="text-right p-3 font-semibold">الكمية</th>
                  <th className="text-right p-3 font-semibold hidden md:table-cell">الحالة</th>
                  <th className="text-right p-3 font-semibold">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t border-white/5 hover:bg-white/5 transition">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-xl">{p.emoji}</div>
                        <div>
                          <div className="font-bold">{p.name}</div>
                          <div className="text-xs text-muted-foreground">{p.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 hidden md:table-cell text-muted-foreground">{p.category}</td>
                    <td className="p-3 font-bold text-primary">{p.sellPrice}</td>
                    <td className="p-3">
                      <span className={`font-bold ${p.qty === 0 ? "text-destructive" : p.qty < 10 ? "text-warning" : ""}`}>
                        {p.qty}
                      </span>
                    </td>
                    <td className="p-3 hidden md:table-cell">
                      <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${
                        p.status === "active" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
                      }`}>
                        {p.status === "active" ? "نشط" : "متوقف"}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(p)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10" aria-label="تعديل">
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button onClick={() => setConfirmDelete(p)} className="p-2 rounded-lg bg-destructive/15 text-destructive hover:bg-destructive/25" aria-label="حذف">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
          <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
          لا توجد منتجات مطابقة
        </div>
      )}

      {/* Mobile FAB */}
      <button
        onClick={openAdd}
        className="md:hidden fixed bottom-24 left-4 h-14 w-14 rounded-2xl bg-primary text-primary-foreground shadow-2xl glow flex items-center justify-center z-30"
        aria-label="إضافة منتج"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Modal */}
      {open && (
        <ProductModal
          product={editing}
          onClose={() => setOpen(false)}
          onSave={handleSave}
        />
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-up">
          <div className="glass-strong rounded-3xl p-6 max-w-sm w-full border border-destructive/30">
            <div className="h-14 w-14 rounded-2xl bg-destructive/15 text-destructive flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-black text-center">تأكيد الحذف</h3>
            <p className="text-sm text-muted-foreground text-center mt-2">
              هل تريد حذف <span className="font-bold text-foreground">{confirmDelete.name}</span>؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 font-semibold"
              >
                إلغاء
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 rounded-xl bg-destructive text-destructive-foreground font-bold"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-28 md:bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-up">
          <div className="glass-strong rounded-2xl px-5 py-3 flex items-center gap-2 border border-success/30">
            <CheckCircle2 className="h-5 w-5 text-success" />
            <span className="font-semibold text-sm">{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductModal({
  product,
  onClose,
  onSave,
}: {
  product: Product | null;
  onClose: () => void;
  onSave: (data: Omit<Product, "id">) => void;
}) {
  const [name, setName] = useState(product?.name ?? "");
  const [emoji, setEmoji] = useState(product?.emoji ?? "📦");
  const [category, setCategory] = useState(product?.category ?? CATEGORIES[0]);
  const [buyPrice, setBuyPrice] = useState(product?.buyPrice ?? 0);
  const [sellPrice, setSellPrice] = useState(product?.sellPrice ?? 0);
  const [qty, setQty] = useState(product?.qty ?? 0);
  const [status, setStatus] = useState<"active" | "inactive">(product?.status ?? "active");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name: name.trim(), emoji, category, buyPrice: Number(buyPrice), sellPrice: Number(sellPrice), qty: Number(qty), status });
  };

  const emojiChoices = ["📦","⌚","🎧","🔌","🔗","📱","💼","👕","💡","🎮","📷","⌨️","🖱️","🕶️","👟","🎒"];

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-up">
      <form
        onSubmit={submit}
        className="glass-strong w-full md:max-w-lg md:rounded-3xl rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto border border-white/10"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-black">{product ? "تعديل منتج" : "إضافة منتج جديد"}</h3>
          <button type="button" onClick={onClose} className="p-2 rounded-lg hover:bg-white/10" aria-label="إغلاق">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4">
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
              placeholder="مثال: ساعة ذكية برو"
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
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">سعر الشراء</label>
              <input
                type="number"
                min={0}
                value={buyPrice}
                onChange={(e) => setBuyPrice(Number(e.target.value))}
                className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">سعر البيع</label>
              <input
                type="number"
                min={0}
                value={sellPrice}
                onChange={(e) => setSellPrice(Number(e.target.value))}
                className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">الكمية</label>
              <input
                type="number"
                min={0}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-3 outline-none focus:border-primary/50"
              />
            </div>
          </div>

          {sellPrice > 0 && buyPrice > 0 && (
            <div className="rounded-xl bg-success/10 border border-success/20 p-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">هامش الربح</span>
                <span className="font-bold text-success">
                  {(sellPrice - buyPrice).toFixed(2)} ({(((sellPrice - buyPrice) / buyPrice) * 100).toFixed(0)}%)
                </span>
              </div>
            </div>
          )}

          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">الحالة</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setStatus("active")}
                className={`py-2.5 rounded-xl font-semibold transition ${
                  status === "active" ? "bg-success/20 text-success ring-1 ring-success/40" : "bg-white/5"
                }`}
              >
                نشط
              </button>
              <button
                type="button"
                onClick={() => setStatus("inactive")}
                className={`py-2.5 rounded-xl font-semibold transition ${
                  status === "inactive" ? "bg-muted/40 ring-1 ring-white/20" : "bg-white/5"
                }`}
              >
                متوقف
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-2 sticky bottom-0 bg-transparent pt-3">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 font-semibold">
            إلغاء
          </button>
          <button type="submit" className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold glow">
            {product ? "حفظ التعديلات" : "إضافة المنتج"}
          </button>
        </div>
      </form>
    </div>
  );
}
