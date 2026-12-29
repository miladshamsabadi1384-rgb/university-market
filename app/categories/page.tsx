
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import BottomNavigation from "../components/BottomNavigation";
import { useRouter } from "next/navigation";

type Product = {
  id: number;
  icon: string | null;
  title: string;
  slug: string;
  category: string;
  price: number;
  old_price: number | null;
  discount: number;
  color: string | null;
  description: string | null;
  stock: number;
  store: string | null;
};

const categoryStyles = [
  { icon: "🎨", title: "هنر و صنایع دستی", color: "bg-orange-50" },
  { icon: "💻", title: "دیجیتال و فناوری", color: "bg-blue-50" },
  { icon: "📚", title: "کتاب و آموزش", color: "bg-violet-50" },
  { icon: "🧵", title: "محصولات دست‌ساز", color: "bg-pink-50" },
  { icon: "👕", title: "پوشاک و اکسسوری", color: "bg-cyan-50" },
  { icon: "🏠", title: "لوازم کاربردی", color: "bg-emerald-50" },
];

export default function CategoriesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("خطا در دریافت محصولات");
       const data = (await response.json()) as Product[];
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = useMemo(() => {
    const actualCategories = [...new Set(products.map((p) => p.category))];

    return actualCategories.map((name) => {
      const style = categoryStyles.find((item) =>
        name.includes(item.title.split(" ")[0])
      );

      return {
        title: name,
        icon: style?.icon || "🛍️",
        color: style?.color || "bg-slate-50",
      };
    });
  }, [products]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "همه" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.title.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price) + " تومان";
  const router = useRouter();

useEffect(() => {
  if (window.matchMedia("(min-width: 768px)").matches) {
    router.replace("/");
  }
}, [router]);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F4FAFC] pb-28 text-[#1B365D]"
    >
      


<header className="sticky top-0 z-50 border-b border-[#1B365D]/10 bg-[#F4FBFD]/95 px-4 py-3 backdrop-blur-xl md:hidden">
  <div className="mx-auto max-w-7xl">

    {/* ردیف اول: برند بازورا */}
    <div className="mb-3 flex items-center justify-start">
      <Link
        href="/"
        className="flex items-center transition hover:opacity-80"
      >
        <span className="text-3xl font-black tracking-tight text-[#005A9C]">
          بازورا
        </span>
      </Link>
    </div>

    {/* جست‌وجوی موبایل */}
    <div className="flex w-full items-center gap-3 rounded-full border border-[#A0E0EF] bg-white px-4 py-2 transition focus-within:border-[#005A9C] focus-within:shadow-md focus-within:shadow-[#60C1E5]/20">
      <span className="text-xl text-[#005A9C]">⌕</span>

      <input
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="جست‌وجوی محصولات بازارچه..."
        className="w-full min-w-0 bg-transparent text-sm text-[#1B365D] outline-none placeholder:text-[#1B365D]/40"
      />

      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="text-lg text-[#005A9C]/50 transition hover:text-[#005A9C]"
        >
          ×
        </button>
      )}
    </div>

  </div>
</header>




      <div className="mx-auto max-w-5xl px-4 py-5">

        <div className="mb-6">
          <h2 className="mb-3 text-base font-black">دسته‌بندی‌ها</h2>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {categories.map((category) => (
              <button
                key={category.title}
                onClick={() =>
                  setSelectedCategory(category.title)
                }
                className={`flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border p-3 transition ${
                  selectedCategory === category.title
                    ? "border-[#005A9C] bg-[#EAF7FB] shadow-md"
                    : "border-slate-100 bg-white hover:border-[#60C1E5]"
                }`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${category.color}`}
                >
                  {category.icon}
                </span>
                <span className="text-center text-[11px] font-bold leading-5">
                  {category.title}
                </span>
              </button>
            ))}
          </div>
        </div>


        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-black">
            {selectedCategory === "همه"
              ? "همه محصولات"
              : selectedCategory}
          </h2>

          <button
            onClick={() => setSelectedCategory("همه")}
            className="text-xs font-bold text-[#005A9C]"
          >
            مشاهده همه
          </button>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white py-12 text-center text-sm text-slate-500">
            در حال دریافت محصولات...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center">
            <div className="mb-3 text-4xl">🛍️</div>
            <p className="text-sm font-bold">
              محصولی در این دسته پیدا نشد.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              دسته دیگری را انتخاب کن یا جست‌وجو را تغییر بده.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 flex h-28 items-center justify-center rounded-xl bg-[#EAF7FB] text-5xl">
                  {product.icon || "🛍️"}
                </div>

                <h3 className="line-clamp-2 min-h-10 text-xs font-bold leading-5">
                  {product.title}
                </h3>

                <p className="mt-3 text-sm font-black text-[#005A9C]">
                  {formatPrice(product.price)}
                </p>

                <p
                  className={`mt-2 text-[10px] ${
                    product.stock > 0
                      ? "text-emerald-600"
                      : "text-red-500"
                  }`}
                >
                  {product.stock > 0
                    ? `${product.stock} عدد موجود`
                    : "ناموجود"}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>

      
<BottomNavigation />

    </main>
  );
}
