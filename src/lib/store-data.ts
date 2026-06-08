export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: string;
  stock: number;
  rating: number;
  reviews: number;
  image: string;
  badges?: string[];
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
};

export const categories: Category[] = [
  { id: "electronics", name: "إلكترونيات", icon: "📱", color: "from-blue-500/30 to-cyan-500/20" },
  { id: "fashion", name: "أزياء", icon: "👗", color: "from-pink-500/30 to-rose-500/20" },
  { id: "beauty", name: "تجميل", icon: "💄", color: "from-fuchsia-500/30 to-pink-500/20" },
  { id: "home", name: "المنزل", icon: "🛋️", color: "from-amber-500/30 to-orange-500/20" },
  { id: "grocery", name: "بقالة", icon: "🛒", color: "from-green-500/30 to-emerald-500/20" },
  { id: "sports", name: "رياضة", icon: "⚽", color: "from-indigo-500/30 to-violet-500/20" },
  { id: "toys", name: "ألعاب", icon: "🎮", color: "from-purple-500/30 to-fuchsia-500/20" },
  { id: "books", name: "كتب", icon: "📚", color: "from-teal-500/30 to-cyan-500/20" },
];

const img = (seed: string) => `https://picsum.photos/seed/${seed}/600/600`;

export const products: Product[] = [
  {
    id: "p1",
    name: "سماعات لاسلكية برو ماكس",
    description: "سماعات بلوتوث بجودة صوت استوديو مع عزل ضوضاء نشط وبطارية ٤٠ ساعة.",
    price: 249,
    oldPrice: 399,
    category: "electronics",
    stock: 25,
    rating: 4.8,
    reviews: 1240,
    image: img("headphones1"),
    featured: true,
    bestSeller: true,
    badges: ["خصم ٣٧٪"],
  },
  {
    id: "p2",
    name: "ساعة ذكية كلاسيك",
    description: "ساعة ذكية بشاشة AMOLED ومتابعة صحية شاملة ومقاومة للماء.",
    price: 599,
    oldPrice: 799,
    category: "electronics",
    stock: 12,
    rating: 4.7,
    reviews: 860,
    image: img("watch1"),
    featured: true,
    newArrival: true,
  },
  {
    id: "p3",
    name: "هاتف ذكي إصدار خاص",
    description: "هاتف ذكي بكاميرا ١٠٨ ميجابكسل وشاشة ١٢٠ هرتز.",
    price: 1890,
    category: "electronics",
    stock: 7,
    rating: 4.9,
    reviews: 320,
    image: img("phone1"),
    bestSeller: true,
  },
  {
    id: "p4",
    name: "حذاء رياضي إيرفلو",
    description: "حذاء رياضي خفيف بنعل مرن للجري اليومي والتمارين.",
    price: 320,
    oldPrice: 450,
    category: "sports",
    stock: 40,
    rating: 4.6,
    reviews: 510,
    image: img("shoes1"),
    featured: true,
    badges: ["الأكثر مبيعاً"],
  },
  {
    id: "p5",
    name: "حقيبة جلدية فاخرة",
    description: "حقيبة يد جلد طبيعي بتصميم عصري وجيوب متعددة.",
    price: 480,
    category: "fashion",
    stock: 18,
    rating: 4.5,
    reviews: 230,
    image: img("bag1"),
    newArrival: true,
  },
  {
    id: "p6",
    name: "عطر ذهبي للرجال 100ml",
    description: "عطر شرقي فاخر بنفحات العود والمسك يدوم طويلاً.",
    price: 380,
    oldPrice: 520,
    category: "beauty",
    stock: 30,
    rating: 4.9,
    reviews: 720,
    image: img("perfume1"),
    bestSeller: true,
    featured: true,
  },
  {
    id: "p7",
    name: "كاميرا ميرورليس 4K",
    description: "كاميرا احترافية بدقة 4K مع عدسة قابلة للتبديل.",
    price: 2890,
    oldPrice: 3490,
    category: "electronics",
    stock: 5,
    rating: 4.8,
    reviews: 145,
    image: img("camera1"),
  },
  {
    id: "p8",
    name: "كرسي مكتب أرغونومي",
    description: "كرسي مكتب مريح بدعم قطني قابل للتعديل.",
    price: 850,
    category: "home",
    stock: 14,
    rating: 4.4,
    reviews: 98,
    image: img("chair1"),
  },
  {
    id: "p9",
    name: "مجموعة عناية بالبشرة",
    description: "روتين عناية بالبشرة من ٥ منتجات طبيعية.",
    price: 220,
    oldPrice: 320,
    category: "beauty",
    stock: 50,
    rating: 4.7,
    reviews: 410,
    image: img("skin1"),
    badges: ["عرض اليوم"],
  },
  {
    id: "p10",
    name: "كرة قدم احترافية",
    description: "كرة قدم بمواصفات المباريات الرسمية.",
    price: 145,
    category: "sports",
    stock: 60,
    rating: 4.5,
    reviews: 88,
    image: img("ball1"),
  },
  {
    id: "p11",
    name: "لعبة ذكاء للأطفال",
    description: "لعبة تعليمية تنمي مهارات الطفل بطريقة ممتعة.",
    price: 95,
    category: "toys",
    stock: 80,
    rating: 4.6,
    reviews: 210,
    image: img("toy1"),
    newArrival: true,
  },
  {
    id: "p12",
    name: "كتاب ريادة الأعمال",
    description: "دليل عملي لبناء مشروعك من الصفر.",
    price: 65,
    category: "books",
    stock: 100,
    rating: 4.8,
    reviews: 540,
    image: img("book1"),
  },
  {
    id: "p13",
    name: "آلة قهوة إيطالية",
    description: "آلة إسبريسو منزلية بضغط ١٥ بار.",
    price: 720,
    oldPrice: 950,
    category: "home",
    stock: 9,
    rating: 4.6,
    reviews: 175,
    image: img("coffee1"),
    featured: true,
  },
  {
    id: "p14",
    name: "نظارة شمسية بولاريزد",
    description: "نظارة شمسية بعدسات مستقطبة وحماية UV400.",
    price: 180,
    category: "fashion",
    stock: 35,
    rating: 4.4,
    reviews: 92,
    image: img("glasses1"),
  },
  {
    id: "p15",
    name: "بلاي ستيشن وحدة تحكم",
    description: "وحدة تحكم لاسلكية متوافقة مع جميع الأجهزة.",
    price: 290,
    category: "toys",
    stock: 22,
    rating: 4.7,
    reviews: 380,
    image: img("controller1"),
    bestSeller: true,
  },
  {
    id: "p16",
    name: "زيت زيتون بكر ممتاز 1L",
    description: "زيت زيتون عضوي بكر ممتاز عالي الجودة.",
    price: 55,
    category: "grocery",
    stock: 200,
    rating: 4.9,
    reviews: 1500,
    image: img("oil1"),
  },
];

export const coupons = [
  { code: "WELCOME10", discount: 10, type: "percent" as const, desc: "خصم ١٠٪ على أول طلب" },
  { code: "FREESHIP", discount: 25, type: "fixed" as const, desc: "خصم ٢٥ ر.س على التوصيل" },
  { code: "VIP20", discount: 20, type: "percent" as const, desc: "خصم ٢٠٪ لعملاء VIP" },
];

export const mockOrders = [
  { id: "ORD-1042", date: "2026-06-05", total: 629, status: "delivered", items: 3 },
  { id: "ORD-1051", date: "2026-06-06", total: 380, status: "shipped", items: 1 },
  { id: "ORD-1063", date: "2026-06-08", total: 1240, status: "pending", items: 4 },
];

export const formatPrice = (n: number) => `${n.toLocaleString("ar-EG")} ر.س`;