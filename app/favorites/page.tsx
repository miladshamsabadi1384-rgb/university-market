"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BottomNavigation from "../components/BottomNavigation";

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

export default function FavoritesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("university-market-favorites");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setFavorites(parsed.filter((item) => typeof item === "string"));
        }
      }
    } catch (error) {
      console.error("خطا در دریافت علاقه‌مندی‌ها:", error);
    }

    async function loadProducts() {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("خطا در دریافت محصولات");
        }

        const data = (await response.json()) as Product[];
        setProducts(data);
      } catch (error) {
        console.error("خطا در دریافت محصولات:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const removeFavorite = (title: string) => {
    setFavorites((previous) => {
      const updated = previous.filter((item) => item !== title);

      localStorage.setItem(
        "university-market-favorites",
        JSON.stringify(updated)
      );

      return updated;
    });

    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  const favoriteProducts = favorites
    .map((title) => products.find((product) => product.title === title))
    .filter((product) => product !== undefined);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F4FBFD] pb-28 text-[#1B365D]"
    >
      <div className="mx-auto max-w-6xl px-4 py-7 md:px-6">
        {/* عنوان صفحه */}
        <div className="mb-7 border-b border-[#A0E0EF]/60 pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7FB] text-[#005A9C]">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>

            <div>
              <h1 className="text-2xl font-black md:text-3xl">
                علاقه‌مندی‌های من
              </h1>
              <p className="mt-1 text-xs text-[#1B365D]/50">
                محصولاتی که برای بعد ذخیره کرده‌اید
              </p>
            </div>
          </div>
        </div>

        {/* وضعیت بارگذاری */}
        {loading ? (
          <div className="rounded-2xl bg-white py-16 text-center text-sm text-slate-500">
            در حال دریافت علاقه‌مندی‌ها...
          </div>
        ) : favoriteProducts.length === 0 ? (
          /* حالت خالی */
          <div className="rounded-2xl border border-[#A0E0EF]/60 bg-white px-5 py-16 text-center">
            <div className="mb-5 flex justify-center text-[#60C1E5]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-14 w-14"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>

            <h2 className="text-lg font-black">
              هنوز محصولی ذخیره نکرده‌ای!
            </h2>

            <p className="mt-3 text-sm text-[#1B365D]/50">
              با انتخاب قلب روی محصولات، آن‌ها را اینجا نگه دار.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex rounded-xl bg-[#1B365D] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#005A9C]"
            >
              مشاهده محصولات
            </Link>
          </div>
        ) : (
          /* فهرست علاقه‌مندی‌ها */
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-bold text-[#1B365D]/60">
                {formatPrice(favoriteProducts.length)} محصول ذخیره‌شده
              </p>

              <button
                type="button"
                onClick={() => {
                  setFavorites([]);
                  localStorage.setItem(
                    "university-market-favorites",
                    JSON.stringify([])
                  );
                  window.dispatchEvent(new Event("favoritesUpdated"));
                }}
                className="text-xs font-bold text-red-500 transition hover:text-red-700"
              >
                پاک کردن همه
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-5">
              {favoriteProducts.map((product) => (
                <article
                  key={product.id}
                  className="relative overflow-hidden rounded-2xl border border-[#A0E0EF]/60 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${
                      product.color || "from-[#EAF7FB] to-[#A0E0EF]"
                    } md:h-48`}
                  >
                    <button
                      type="button"
                      onClick={() => removeFavorite(product.title)}
                      aria-label="حذف از علاقه‌مندی‌ها"
                      style={{ top: "10px", left: "10px" }}
                      className="absolute z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#005A9C] shadow-sm ring-1 ring-[#A0E0EF]/60 transition hover:scale-110 hover:bg-red-50 hover:text-red-500"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>

                    <span className="select-none text-6xl md:text-7xl">
                      {product.icon || "🛍️"}
                    </span>
                  </div>

                  <div className="p-3 md:p-4">
                    <p className="text-[10px] font-bold text-[#005A9C]">
                      {product.category}
                    </p>

                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-2 block line-clamp-2 min-h-10 text-sm font-black leading-6 text-[#1B365D] transition hover:text-[#005A9C]"
                    >
                      {product.title}
                    </Link>

                    <p className="mt-3 text-sm font-black text-[#005A9C]">
                      {formatPrice(product.price)}
                      <span className="mr-1 text-[10px] font-medium">
                        تومان
                      </span>
                    </p>

                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-4 block rounded-xl bg-[#1B365D] py-2.5 text-center text-xs font-bold text-white transition hover:bg-[#005A9C]"
                    >
                      مشاهده محصول
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      <BottomNavigation />
    </main>
  );
}