
import AddToCartButton from "../AddToCartButton";

export const instant = false;

const products = [
  {
    slug: "wireless-headphone",
    title: "هدفون بی‌سیم",
    category: "دیجیتال",
    price: "۸۹۰,۰۰۰",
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
            className="mt-6 inline-block rounded-xl bg-[#1B365D] px-6 py-3 font-bold text-white transition hover:bg-[#005A9C]"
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
      className="min-h-screen bg-[#F4FBFD] text-[#1B365D]"
    >
      <header className="border-b border-[#A0E0EF] bg-white px-6 py-5">
        <div className="mx-auto max-w-7xl">
          <a
            href="/"
            className="text-xl font-black text-[#1B365D] transition hover:text-[#005A9C]"
          >
            بازارچه{" "}
            <span className="text-[#005A9C]">دانشگاه</span>
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <a
          href="/"
          className="text-sm font-bold text-[#005A9C] transition hover:text-[#1B365D]"
        >
          ← بازگشت به بازارچه
        </a>

        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <div className="flex min-h-[400px] items-center justify-center rounded-3xl border border-[#A0E0EF] bg-white shadow-sm">
            <div className="flex h-64 w-64 items-center justify-center rounded-full bg-[#A0E0EF]/30">
              <span className="text-9xl">{product.icon}</span>
            </div>
          </div>

          <div className="py-5">
            <p className="inline-flex rounded-full bg-[#A0E0EF]/40 px-4 py-2 text-sm font-bold text-[#005A9C]">
              دسته‌بندی: {product.category}
            </p>

            <h1 className="mt-5 text-3xl font-black text-[#1B365D]">
              {product.title}
            </h1>

            <p className="mt-6 leading-9 text-[#526B84]">
              {product.description}
            </p>

            <div className="mt-8 rounded-2xl border border-[#A0E0EF] bg-white p-6">
              <p className="text-sm font-medium text-[#526B84]">
                قیمت محصول
              </p>
              <p className="mt-3 text-2xl font-black text-[#005A9C]">
                {product.price} تومان
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#A0E0EF] bg-white p-5">
              <p className="text-sm font-bold text-[#1B365D]">
                موجودی: {product.stock} عدد
              </p>
              <p className="mt-3 text-sm text-[#526B84]">
                فروشگاه: {product.store}
              </p>
            </div>

            <div className="mt-6">
              <AddToCartButton productTitle={product.title} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
