import ProductPurchaseOptions from "../ProductPurchaseOptions";


export const instant = false;

const products = [
  {
    slug: "wireless-headphone",
    title: "هدفون بی‌سیم",
    category: "دیجیتال",
    price: "۸۹۰,۰۰۰",
oldPrice: "۱,۰۹۰,۰۰۰",
discount: 18,
icon: "🎧",
    description:
      "هدفون بی‌سیم با طراحی زیبا و کیفیت صدای مناسب برای استفاده روزمره.",
    stock: 12,
    store: "فروشگاه نمونه دانشگاه",
  },
  {
    slug: "handmade-sketchbook",
    title: "دفتر طراحی دست‌ساز",
    category: "هنر و صنایع دستی",
   price: "۱۸۵,۰۰۰",
oldPrice: "۲۲۰,۰۰۰",
discount: 16,
icon: "📒",
    description:
      "دفتر طراحی دست‌ساز با کاغذ باکیفیت، مناسب طراحی و یادداشت‌برداری.",
    stock: 8,
    store: "هنرکده",
  },
  {
    slug: "decorative-pot",
    title: "گلدان دکوراتیو",
    category: "محصولات دست‌ساز",
    price: "۲۴۰,۰۰۰",
oldPrice: "۳۰۰,۰۰۰",
discount: 20,
icon: "🪴",
    description:
      "گلدانی زیبا و خاص برای جذاب‌تر کردن فضای خانه و محل کار.",
    stock: 5,
    store: "هنرکده",
  },
  {
    slug: "educational-books",
    title: "مجموعه کتاب آموزشی",
    category: "کتاب و آموزش",
    price: "۳۲۰,۰۰۰",
oldPrice: "۴۰۰,۰۰۰",
discount: 20,
icon: "📖",
    description:
      "مجموعه‌ای کاربردی از کتاب‌های آموزشی برای یادگیری و پیشرفت.",
    stock: 15,
    store: "کتاب‌دان",
  },
];

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#F4FBFD] p-6 text-center text-[#1B365D]"
      >
        <div>
          <div className="text-6xl">🔍</div>
          <h1 className="mt-5 text-2xl font-black">
            محصول پیدا نشد!
          </h1>
          <a
            href="/"
            className="mt-6 inline-block rounded-xl bg-[#1B365D] px-6 py-3 font-bold text-white"
          >
            بازگشت به بازارچه
          </a>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F4FBFD] pb-24 text-[#1B365D]"
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#A0E0EF]/60 bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="text-xl font-black text-[#1B365D]">
            بازورا
            <span className="mr-1 text-[#005A9C]">.</span>
          </a>

          <a
            href="/"
            className="rounded-full border border-[#A0E0EF] px-4 py-2 text-xs font-bold text-[#005A9C] transition hover:bg-[#A0E0EF]/30 sm:text-sm"
          >
            بازگشت به بازارچه
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs font-medium text-[#526B84] sm:text-sm">
          <a href="/" className="hover:text-[#005A9C]">
            بازارچه
          </a>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="font-bold text-[#1B365D]">
            {product.title}
          </span>
        </div>

        {/* Product */}
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Gallery */}
          <section className="min-w-0">
            <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden rounded-[28px] border border-[#A0E0EF]/60 bg-gradient-to-br from-white via-[#EAF8FC] to-[#A0E0EF]/50 shadow-sm sm:min-h-[480px]">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#60C1E5]/15 blur-3xl" />
              <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#005A9C]/10 blur-3xl" />

              <span className="absolute right-5 top-5 rounded-full border border-[#60C1E5]/40 bg-white/80 px-4 py-2 text-xs font-bold text-[#005A9C] backdrop-blur">
                محصول منتخب بازورا
              </span>

              <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/80 bg-white/60 shadow-[0_20px_70px_rgba(27,54,93,0.10)] sm:h-72 sm:w-72">
                <div className="absolute inset-4 rounded-full border border-dashed border-[#60C1E5]/50" />
                <span className="text-[110px] drop-shadow-lg sm:text-[150px]">
                  {product.icon}
                </span>
              </div>

              <span className="absolute bottom-5 left-5 rounded-full bg-[#1B365D] px-4 py-2 text-[10px] font-bold text-white sm:text-xs">
                تصویر نمایشی محصول
              </span>
            </div>

            {/* Gallery thumbnails */}
            <div className="mt-4 flex gap-3">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-[#005A9C] bg-white text-3xl shadow-sm">
                {product.icon}
              </div>
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#A0E0EF] bg-[#EAF8FC] text-xl text-[#005A9C]">
                ✨
              </div>
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#A0E0EF] bg-white text-xl text-[#005A9C]">
                ◈
              </div>
            </div>
          </section>

          {/* Product information */}
          <section className="flex min-w-0 flex-col">
            <div className="rounded-[24px] border border-[#A0E0EF]/70 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#EAF8FC] px-4 py-2 text-xs font-bold text-[#005A9C]">
                  {product.category}
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-[#526B84]">
                  <span className="text-amber-400">★</span>
                  محصول آزمایشی
                </span>
              </div>

              <h1 className="mt-2 text-xl font-black leading-snug text-[#1B365D] sm:text-2xl">
                {product.title}
              </h1>

              <p className="mt-2 text-sm leading-7 text-[#526B84] sm:text-base">
                {product.description}
              </p>

              <div className="my-4 h-px bg-[#A0E0EF]/60" />

             {/* Price */}
<div className="rounded-2xl bg-gradient-to-l from-[#EAF8FC] to-white p-3">
  <p className="text-xs font-medium text-[#526B84]">
    قیمت نهایی محصول
  </p>

  <div className="mt-2 flex items-center gap-2">
    <span className="rounded-lg bg-[#005A9C] px-3 py-1.5 text-sm font-black text-white">
      {product.discount}٪ تخفیف
    </span>

    <span className="text-sm font-medium text-[#526B84]/60 line-through">
      {product.oldPrice} تومان
    </span>
  </div>

  <div className="mt-2 flex items-baseline gap-2">
  <span className="text-2xl font-black text-[#005A9C] sm:text-3xl">
    {product.price}
  </span>

  <span className="text-sm font-bold text-[#526B84]">
    تومان
  </span>
</div>
</div>

              {/* Stock */}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#A0E0EF]/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF8FC] text-lg">
                    📦
                  </div>
                  <div>
                    <p className="text-sm font-bold">وضعیت موجودی</p>
                    <p className="mt-1 text-xs text-[#526B84]">
                      {product.stock} عدد موجود در انبار
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                  موجود
                </span>
              </div>

              {/* Store */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#F4FBFD] p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  🏪
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#526B84]">
                    عرضه‌شده توسط
                  </p>
                  <p className="mt-1 truncate text-sm font-black text-[#1B365D]">
                    {product.store}
                  </p>
                </div>
                <span className="mr-auto text-xs text-[#005A9C]">
                  فروشنده
                </span>
              </div>

              {/* Color selection and Add to cart */}
<div className="mt-6">
  <div className="mt-6">
  <div className="mt-6">
  <ProductPurchaseOptions productTitle={product.title} />
</div>
</div>
</div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="flex items-center justify-center gap-2 rounded-xl bg-[#F4FBFD] p-3 text-[11px] font-bold text-[#526B84] sm:text-xs">
                  <span>🔒</span>
                  خرید امن
                </div>
                <div className="flex items-center justify-center gap-2 rounded-xl bg-[#F4FBFD] p-3 text-[11px] font-bold text-[#526B84] sm:text-xs">
                  <span>💙</span>
                  حمایت از دانشجویان
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Description section */}
        <section className="mt-8 rounded-[28px] border border-[#A0E0EF]/70 bg-white p-5 shadow-sm sm:mt-10 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF8FC] text-xl">
              📋
            </div>
            <div>
              <h2 className="font-black text-[#1B365D]">
                درباره این محصول
              </h2>
              <p className="mt-1 text-xs text-[#526B84]">
                اطلاعات و توضیحات محصول
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-9 text-[#526B84]">
            {product.description}
          </p>
        </section>

        {/* Trust section */}
        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-[#A0E0EF]/60 bg-white p-4">
            <span className="text-2xl">🎓</span>
            <div>
              <p className="text-sm font-black">بازارچه دانشجویی</p>
              <p className="mt-1 text-[10px] text-[#526B84]">
                بستری برای عرضه محصولات
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#A0E0EF]/60 bg-white p-4">
            <span className="text-2xl">🤝</span>
            <div>
              <p className="text-sm font-black">حمایت از کسب‌وکارها</p>
              <p className="mt-1 text-[10px] text-[#526B84]">
                حمایت از فروشندگان دانشجو
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#A0E0EF]/60 bg-white p-4">
            <span className="text-2xl">💙</span>
            <div>
              <p className="text-sm font-black">تجربه خرید آسان</p>
              <p className="mt-1 text-[10px] text-[#526B84]">
                تجربه‌ای ساده و سریع
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
