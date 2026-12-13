import AddToCartButton from "../AddToCartButton";
export const instant = false;
const products = [
  {
    slug: "wireless-headphone",
    title: "هدفون بی‌سیم",
    category: "دیجیتال",
    price: "۸۹۰,۰۰۰",
    icon: "🎧",
    description: "هدفون بی‌سیم با طراحی زیبا و کیفیت صدای مناسب برای استفاده روزمره.",
    stock: 12,
    store: "فروشگاه نمونه دانشگاه",
  },
  {
    slug: "handmade-sketchbook",
    title: "دفتر طراحی دست‌ساز",
    category: "هنر و صنایع دستی",
    price: "۱۸۵,۰۰۰",
    icon: "📒",
    description: "دفتر طراحی دست‌ساز با کاغذ باکیفیت، مناسب طراحی و یادداشت‌برداری.",
    stock: 8,
    store: "هنرکده",
  },
  {
    slug: "decorative-pot",
    title: "گلدان دکوراتیو",
    category: "محصولات دست‌ساز",
    price: "۲۴۰,۰۰۰",
    icon: "🪴",
    description: "گلدانی زیبا و خاص برای جذاب‌تر کردن فضای خانه و محل کار.",
    stock: 5,
    store: "هنرکده",
  },
  {
    slug: "educational-books",
    title: "مجموعه کتاب آموزشی",
    category: "کتاب و آموزش",
    price: "۳۲۰,۰۰۰",
    icon: "📖",
    description: "مجموعه‌ای کاربردی از کتاب‌های آموزشی برای یادگیری و پیشرفت.",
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
      <main dir="rtl" className="p-10 text-center">
        <h1 className="text-2xl font-black">محصول پیدا نشد!</h1>
        <a href="/" className="mt-5 inline-block text-[#B38B48]">
          بازگشت به بازارچه
        </a>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-white text-[#171717]">
      <header className="border-b border-[#EAEAEA] px-6 py-5">
        <div className="mx-auto max-w-7xl">
          <a href="/" className="text-xl font-black">
            بازارچه <span className="text-[#B38B48]">دانشگاه</span>
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <a href="/" className="text-sm text-gray-500 hover:text-[#B38B48]">
          ← بازگشت به بازارچه
        </a>

        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <div className="flex min-h-[400px] items-center justify-center rounded-3xl bg-[#F7F5F1]">
            <span className="text-9xl">{product.icon}</span>
          </div>

          <div className="py-5">
            <p className="text-sm font-bold text-[#B38B48]">
              دسته‌بندی: {product.category}
            </p>

            <h1 className="mt-5 text-3xl font-black">
              {product.title}
            </h1>

            <p className="mt-6 leading-9 text-gray-500">
              {product.description}
            </p>

            <div className="mt-8 rounded-2xl bg-[#F7F5F1] p-6">
              <p className="text-sm text-gray-500">قیمت محصول</p>
              <p className="mt-3 text-2xl font-black text-[#B38B48]">
                {product.price} تومان
              </p>
            </div>

            <div className="mt-6">
              <p className="text-sm font-bold">
                موجودی: {product.stock} عدد
              </p>
              <p className="mt-3 text-sm text-gray-500">
                فروشگاه: {product.store}
              </p>
            </div>
<AddToCartButton productTitle={product.title} />
          </div>
        </div>
      </div>
    </main>
  );
}