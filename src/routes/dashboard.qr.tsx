import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  QrCode,
  Plus,
  Printer,
  ScanLine,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Search,
  Download,
  Copy,
  X,
  Filter,
  Link2,
  Package,
  RotateCcw,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/qr")({
  component: QrPage,
});

type QrStatus = "new" | "assigned" | "sold" | "returned" | "inactive";
type QrItem = {
  code: string;
  product: string | null;
  status: QrStatus;
  createdAt: string;
  batch?: string;
};

const statusColor: Record<QrStatus, string> = {
  new: "accent",
  assigned: "primary",
  sold: "success",
  returned: "warning",
  inactive: "muted",
};
const statusLabel: Record<QrStatus, string> = {
  new: "جديد",
  assigned: "مرتبط",
  sold: "مُباع",
  returned: "مُرجَع",
  inactive: "غير نشط",
};

const PRODUCTS = ["ساعة ذكية برو", "سماعة لاسلكية", "شاحن سريع ٦٥W", "كيبل USB-C", "حقيبة لابتوب"];

const seed: QrItem[] = [
  { code: "QR-A8F2K9", product: "ساعة ذكية برو", status: "sold", createdAt: "قبل ٥ دقائق", batch: "B-2024" },
  { code: "QR-B3X1M7", product: "سماعة لاسلكية", status: "assigned", createdAt: "قبل ١٢ دقيقة", batch: "B-2024" },
  { code: "QR-C9P4Q2", product: null, status: "new", createdAt: "قبل ٢٥ دقيقة", batch: "B-2025" },
  { code: "QR-D5Y8L1", product: "كيبل USB-C", status: "returned", createdAt: "قبل ساعة", batch: "B-2023" },
  { code: "QR-E1H7N3", product: "شاحن سريع ٦٥W", status: "sold", createdAt: "قبل ساعتين", batch: "B-2023" },
  { code: "QR-F4M2P8", product: null, status: "new", createdAt: "قبل ٣ ساعات", batch: "B-2025" },
  { code: "QR-G7K9R2", product: "حقيبة لابتوب", status: "assigned", createdAt: "أمس", batch: "B-2022" },
  { code: "QR-H0L5T6", product: "ساعة ذكية برو", status: "inactive", createdAt: "أمس", batch: "B-2022" },
];

const flow = [
  { label: "إنشاء QR", icon: Plus, color: "accent" },
  { label: "ربط المنتج", icon: Link2, color: "primary" },
  { label: "مسح المنتج", icon: ScanLine, color: "primary" },
  { label: "بيع المنتج", icon: CheckCircle2, color: "success" },
  { label: "إرجاع", icon: XCircle, color: "warning" },
  { label: "تحديث المخزون", icon: Package, color: "primary" },
];

function genCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "QR-";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function QrPage() {
  const [items, setItems] = useState<QrItem[]>(seed);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | QrStatus>("all");
  const [toast, setToast] = useState<string | null>(null);

  const [bulkOpen, setBulkOpen] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);
  const [assignFor, setAssignFor] = useState<QrItem | null>(null);

  const showToast = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2000);
  };

  const counts = useMemo(() => {
    const c: Record<QrStatus, number> = { new: 0, assigned: 0, sold: 0, returned: 0, inactive: 0 };
    items.forEach((i) => c[i.status]++);
    return c;
  }, [items]);

  const filtered = useMemo(() => {
    let list = items;
    if (filter !== "all") list = list.filter((i) => i.status === filter);
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      list = list.filter((i) => i.code.toLowerCase().includes(s) || (i.product ?? "").toLowerCase().includes(s));
    }
    return list;
  }, [items, q, filter]);

  const handleBulk = (count: number, batch: string) => {
    const next: QrItem[] = Array.from({ length: count }, () => ({
      code: genCode(),
      product: null,
      status: "new" as QrStatus,
      createdAt: "الآن",
      batch,
    }));
    setItems((p) => [...next, ...p]);
    setBulkOpen(false);
    showToast(`تم توليد ${count} رمز QR`);
  };

  const handleAssign = (product: string) => {
    if (!assignFor) return;
    setItems((p) => p.map((i) => (i.code === assignFor.code ? { ...i, product, status: "assigned" } : i)));
    setAssignFor(null);
    showToast("تم ربط المنتج بالـ QR");
  };

  const handleScan = (code: string) => {
    const it = items.find((i) => i.code.toLowerCase() === code.toLowerCase());
    setScanOpen(false);
    if (!it) {
      showToast("الرمز غير موجود");
      return;
    }
    showToast(`${it.code} • ${statusLabel[it.status]}`);
  };

  const cycleStatus = (code: string) => {
    setItems((p) =>
      p.map((i) => {
        if (i.code !== code) return i;
        const order: QrStatus[] = ["new", "assigned", "sold", "returned", "inactive"];
        const next = order[(order.indexOf(i.status) + 1) % order.length];
        return { ...i, status: next };
      }),
    );
  };

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    showToast("تم نسخ الرمز");
  };

  return (
    <div className="space-y-6 animate-fade-up pb-24 md:pb-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black">نظام QR Codes</h1>
          <p className="text-sm text-muted-foreground mt-1">كل QR يمثل وحدة واحدة من منتج</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setPrintOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 font-semibold"
          >
            <Printer className="h-4 w-4" /> طباعة ملصقات
          </button>
          <button
            onClick={() => setBulkOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 font-bold"
          >
            <Plus className="h-4 w-4" /> توليد بالجملة
          </button>
          <button
            onClick={() => setScanOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 font-bold glow"
          >
            <ScanLine className="h-4 w-4" /> مسح QR
          </button>
        </div>
      </div>

      {/* Status counts */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-5">
        {(Object.keys(counts) as QrStatus[]).map((k) => (
          <button
            key={k}
            onClick={() => setFilter(filter === k ? "all" : k)}
            className={`glass rounded-2xl p-4 text-center transition ${
              filter === k ? "ring-2 ring-primary" : "hover:border-primary/30"
            }`}
          >
            <div className="text-3xl font-black" style={{ color: `var(--color-${statusColor[k]})` }}>
              {counts[k]}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{statusLabel[k]}</div>
          </button>
        ))}
      </div>

      {/* Workflow */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-bold mb-5">مسار حياة QR</h3>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {flow.map((step, i) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-2">
                <div
                  className="h-14 w-14 rounded-2xl glass-strong flex items-center justify-center border"
                  style={{
                    color: `var(--color-${step.color})`,
                    borderColor: `color-mix(in oklab, var(--color-${step.color}) 35%, transparent)`,
                  }}
                >
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold">{step.label}</span>
              </div>
              {i < flow.length - 1 && <ArrowLeft className="h-4 w-4 text-muted-foreground hidden sm:block" />}
            </div>
          ))}
        </div>
      </div>

      {/* Search + Filter */}
      <div className="glass rounded-2xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث برمز QR أو اسم المنتج..."
            className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 pr-10 pl-4 outline-none focus:border-primary/50"
          />
        </div>
        <button
          onClick={() => setFilter("all")}
          className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 font-semibold text-sm"
        >
          <Filter className="h-4 w-4" />
          {filter === "all" ? "الكل" : statusLabel[filter]}
          {filter !== "all" && <X className="h-3 w-3" />}
        </button>
      </div>

      {/* QR Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((it, i) => (
          <div
            key={it.code}
            className="glass rounded-2xl p-4 hover:border-primary/40 transition animate-fade-up"
            style={{ animationDelay: `${i * 0.03}s` }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="h-20 w-20 rounded-xl bg-white p-2 flex items-center justify-center">
                <QrPreview code={it.code} />
              </div>
              <span
                className="text-[10px] px-2 py-1 rounded-full font-bold"
                style={{
                  background: `color-mix(in oklab, var(--color-${statusColor[it.status]}) 15%, transparent)`,
                  color: `var(--color-${statusColor[it.status]})`,
                }}
              >
                {statusLabel[it.status]}
              </span>
            </div>
            <div className="mt-3">
              <div className="font-mono text-sm font-bold flex items-center gap-1">
                {it.code}
                <button onClick={() => copyCode(it.code)} className="opacity-50 hover:opacity-100" aria-label="نسخ">
                  <Copy className="h-3 w-3" />
                </button>
              </div>
              <div className="text-xs text-muted-foreground mt-0.5 truncate">
                {it.product ?? "— غير مرتبط —"}
              </div>
              <div className="text-[10px] text-muted-foreground mt-0.5">
                {it.batch} • {it.createdAt}
              </div>
            </div>
            <div className="mt-3 flex gap-1.5">
              {it.status === "new" ? (
                <button
                  onClick={() => setAssignFor(it)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-primary/15 text-primary hover:bg-primary/25 py-1.5 text-xs font-bold"
                >
                  <Link2 className="h-3 w-3" /> ربط
                </button>
              ) : (
                <button
                  onClick={() => cycleStatus(it.code)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-white/5 hover:bg-white/10 py-1.5 text-xs font-semibold"
                >
                  <RotateCcw className="h-3 w-3" /> تغيير الحالة
                </button>
              )}
              <button
                onClick={() => setPrintOpen(true)}
                className="inline-flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 px-2 py-1.5"
                aria-label="طباعة"
              >
                <Printer className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
          <QrCode className="h-12 w-12 mx-auto mb-3 opacity-50" />
          لا توجد رموز مطابقة
        </div>
      )}

      {/* Modals */}
      {bulkOpen && <BulkModal onClose={() => setBulkOpen(false)} onGenerate={handleBulk} />}
      {scanOpen && <ScanModal onClose={() => setScanOpen(false)} onScan={handleScan} />}
      {printOpen && <PrintModal items={filtered.slice(0, 12)} onClose={() => setPrintOpen(false)} />}
      {assignFor && <AssignModal item={assignFor} onClose={() => setAssignFor(null)} onAssign={handleAssign} />}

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

/* ---------- QR visual placeholder ---------- */
function QrPreview({ code }: { code: string }) {
  // Deterministic dot grid based on code
  const size = 7;
  const cells = [];
  let h = 0;
  for (let i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) >>> 0;
  for (let i = 0; i < size * size; i++) {
    const on = ((h >> (i % 31)) ^ (i * 2654435761)) & 1;
    cells.push(on);
  }
  return (
    <div className="grid w-full h-full gap-px" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
      {cells.map((c, i) => (
        <div key={i} className={c ? "bg-black" : "bg-white"} />
      ))}
    </div>
  );
}

/* ---------- Bulk Generate ---------- */
function BulkModal({ onClose, onGenerate }: { onClose: () => void; onGenerate: (n: number, batch: string) => void }) {
  const [count, setCount] = useState(50);
  const [batch, setBatch] = useState(`B-${new Date().getFullYear()}`);
  return (
    <Modal title="توليد رموز QR بالجملة" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-muted-foreground mb-1.5 block">عدد الرموز</label>
          <div className="grid grid-cols-4 gap-2 mb-2">
            {[10, 50, 100, 500].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                className={`py-2 rounded-xl font-bold text-sm transition ${
                  count === n ? "bg-primary text-primary-foreground" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <input
            type="number"
            min={1}
            max={1000}
            value={count}
            onChange={(e) => setCount(Math.min(1000, Math.max(1, Number(e.target.value))))}
            className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-4 outline-none focus:border-primary/50"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1.5 block">رقم الدفعة</label>
          <input
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 py-2.5 px-4 outline-none focus:border-primary/50"
          />
        </div>
        <div className="rounded-xl bg-accent/10 border border-accent/20 p-3 text-xs text-muted-foreground">
          سيتم إنشاء {count} رمز جديد بحالة "جديد" وتجهيزها للربط لاحقاً بالمنتجات.
        </div>
      </div>
      <div className="mt-6 flex gap-2">
        <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 font-semibold">
          إلغاء
        </button>
        <button
          onClick={() => onGenerate(count, batch)}
          className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold glow"
        >
          توليد {count} رمز
        </button>
      </div>
    </Modal>
  );
}

/* ---------- Scan ---------- */
function ScanModal({ onClose, onScan }: { onClose: () => void; onScan: (code: string) => void }) {
  const [code, setCode] = useState("");
  return (
    <Modal title="مسح رمز QR" onClose={onClose}>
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
          />
          <button
            onClick={() => code.trim() && onScan(code.trim())}
            className="rounded-xl bg-primary text-primary-foreground px-5 font-bold glow"
          >
            بحث
          </button>
        </div>
      </div>
    </Modal>
  );
}

/* ---------- Print ---------- */
function PrintModal({ items, onClose }: { items: QrItem[]; onClose: () => void }) {
  return (
    <Modal title="معاينة الطباعة" onClose={onClose} wide>
      <div className="bg-white text-black rounded-2xl p-4 max-h-[60vh] overflow-y-auto">
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {items.map((it) => (
            <div key={it.code} className="border border-black/20 rounded-lg p-2 text-center">
              <div className="aspect-square mb-1.5">
                <QrPreview code={it.code} />
              </div>
              <div className="font-mono text-[10px] font-bold">{it.code}</div>
              {it.product && <div className="text-[9px] text-gray-600 truncate">{it.product}</div>}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 font-semibold">
          إلغاء
        </button>
        <button
          onClick={() => window.print()}
          className="flex-1 py-2.5 rounded-xl bg-accent text-accent-foreground font-bold inline-flex items-center justify-center gap-2"
        >
          <Download className="h-4 w-4" /> طباعة
        </button>
      </div>
    </Modal>
  );
}

/* ---------- Assign ---------- */
function AssignModal({
  item,
  onClose,
  onAssign,
}: {
  item: QrItem;
  onClose: () => void;
  onAssign: (product: string) => void;
}) {
  const [pick, setPick] = useState<string>("");
  return (
    <Modal title={`ربط ${item.code} بمنتج`} onClose={onClose}>
      <div className="space-y-2 max-h-[50vh] overflow-y-auto">
        {PRODUCTS.map((p) => (
          <button
            key={p}
            onClick={() => setPick(p)}
            className={`w-full text-right p-3 rounded-xl transition flex items-center justify-between ${
              pick === p ? "bg-primary/20 ring-1 ring-primary" : "bg-white/5 hover:bg-white/10"
            }`}
          >
            <span className="font-semibold text-sm">{p}</span>
            {pick === p && <CheckCircle2 className="h-4 w-4 text-primary" />}
          </button>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 font-semibold">
          إلغاء
        </button>
        <button
          disabled={!pick}
          onClick={() => pick && onAssign(pick)}
          className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold glow disabled:opacity-50"
        >
          ربط المنتج
        </button>
      </div>
    </Modal>
  );
}

/* ---------- Modal shell ---------- */
function Modal({
  title,
  onClose,
  children,
  wide,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-up">
      <div
        className={`glass-strong w-full ${
          wide ? "md:max-w-2xl" : "md:max-w-lg"
        } md:rounded-3xl rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto border border-white/10`}
      >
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
