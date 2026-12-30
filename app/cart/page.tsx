
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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
type CartEntry = {
  title: string;
  color: string;
};
export default function CartPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [recentViews, setRecentViews] = useState<string[]>([]);

useEffect(() => {
  try {
    const savedViews = localStorage.getItem("university-market-recent-views");

    if (savedViews) {
      const parsed = JSON.parse(savedViews);

      if (Array.isArray(parsed)) {
        setRecentViews(
          parsed.filter((item) => typeof item === "string")
        );
      }
    }
  } catch (error) {
    console.error("خطا در دریافت بازدیدهای اخیر:", error);
  }
}, []);
  const [loading, setLoading] = useState(true);
  const [cartLoaded, setCartLoaded] = useState(false);

  // دریافت سبد خرید ذخیره‌شده
useEffect(() => {
  try {
    const savedCart = localStorage.getItem("university-market-cart");

    if (savedCart) {
      const parsed = JSON.parse(savedCart);

      if (Array.isArray(parsed)) {
        const normalizedCart: CartEntry[] = parsed
          .map((item) => {
            if (typeof item === "string") {
              return { title: item, color: "سرمه‌ای" };
            }

            if (
              item &&
              typeof item.title === "string" &&
              typeof item.color === "string"
            ) {
              return {
                title: item.title,
                color: item.color,
              };
            }

            return null;
          })
          .filter((item): item is CartEntry => item !== null);

        setCart(normalizedCart);
      }
    }
  } catch (error) {
    console.error("خطا در دریافت سبد خرید:", error);
  } finally {
    setCartLoaded(true);
  }
}, []);

  // دریافت محصولات
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("خطا در دریافت محصولات");
        }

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

  // ذخیره تغییرات سبد خرید
  useEffect(() => {
    if (!cartLoaded) return;

    localStorage.setItem(
      "university-market-cart",
      JSON.stringify(cart)
    );

    window.dispatchEvent(new Event("cartUpdated"));
  }, [cart, cartLoaded]);

  // محاسبه محصولات و تعداد بر اساس رنگ
const cartItems = useMemo(() => {
  return cart.reduce<
    (Product & { quantity: number; selectedColor: string })[]
  >((items, entry) => {
    const product = products.find(
      (item) => item.title === entry.title
    );

    if (!product) return items;

    const existing = items.find(
      (item) =>
        item.id === product.id &&
        item.selectedColor === entry.color
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({
        ...product,
        quantity: 1,
        selectedColor: entry.color,
      });
    }

    return items;
  }, []);
}, [products, cart]);

  const totalPrice = cartItems.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fa-IR").format(price);

  const increaseQuantity = (title: string, color: string) => {
  setCart((previous) => [...previous, { title, color }]);
};

const decreaseQuantity = (title: string, color: string) => {
  setCart((previous) => {
    const index = previous.findIndex(
      (item) => item.title === title && item.color === color
    );

    if (index === -1) return previous;

    return previous.filter((_, i) => i !== index);
  });
};

const removeProduct = (title: string, color: string) => {
  setCart((previous) =>
    previous.filter(
      (item) => item.title !== title || item.color !== color
    )
  );
};

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F4FBFD] pb-28 text-[#1B365D]"
    >
      <div className="mx-auto max-w-6xl px-4 py-7 md:px-6">

        {/* عنوان صفحه */}
        <div className="mb-7 border-b border-[#A0E0EF]/60 pb-5">
          <h1 className="text-2xl font-black md:text-3xl">
            سبد خرید
          </h1>
          <p className="mt-2 text-sm text-[#1B365D]/50">
            محصولات انتخاب‌شده شما
          </p>
        </div>

        {loading || !cartLoaded ? (
          <div className="rounded-2xl bg-white py-16 text-center text-sm text-slate-500">
            در حال دریافت سبد خرید...
          </div>
        ) : cartItems.length === 0 ? (
          <div className="rounded-2xl border border-[#A0E0EF]/60 bg-white px-5 py-16 text-center">
            <div className="mb-5 text-6xl">🛒</div>

            <h2 className="text-lg font-black">
              سبد خریدت خالیه!
            </h2>

            <p className="mt-3 text-sm text-[#1B365D]/50">
              هنوز محصولی به سبد خرید اضافه نکردی.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex rounded-xl bg-[#1B365D] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#005A9C]"
            >
              مشاهده محصولات
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

            {/* فهرست محصولات */}
            <div className="space-y-4">
              {cartItems.map((product) => (
                <div
                  key={`${product.id}-${product.selectedColor}`}
                  className="rounded-2xl border border-[#A0E0EF]/60 bg-white p-4 md:p-5"
                >
                  <div className="flex gap-4">

                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FB] text-4xl md:h-28 md:w-28 md:text-5xl">
                      {product.icon || "🛍️"}
                    </div>

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-black leading-7 transition hover:text-[#005A9C]"
                      >
                        {product.title}
                      </Link>

                      <p className="mt-2 text-xs text-[#1B365D]/50">
                        {product.category}
                      </p>
                      <p className="mt-2 text-xs font-bold text-[#005A9C]">
  رنگ انتخاب‌شده: {product.selectedColor}
</p>

                      <p className="mt-3 font-black text-[#005A9C]">
                        {formatPrice(product.price)} تومان
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
  increaseQuantity(product.title, product.selectedColor)
}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B365D] text-lg text-white hover:bg-[#005A9C]"
                          >
                            +
                          </button>

                          <span className="min-w-5 text-center font-black">
                            {formatPrice(product.quantity)}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
  decreaseQuantity(product.title, product.selectedColor)
}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A0E0EF] text-lg hover:bg-[#EAF7FB]"
                          >
                            −
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
  removeProduct(product.title, product.selectedColor)
}
                          className="text-xs font-bold text-red-500 hover:text-red-700"
                        >
                          حذف محصول
                        </button>

                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
           
            {/* خلاصه سفارش */}
            <aside className="h-fit rounded-2xl border border-[#A0E0EF]/60 bg-white p-5 lg:sticky lg:top-6">
              <h2 className="border-b border-[#A0E0EF]/50 pb-4 font-black">
                خلاصه سبد خرید
              </h2>

              <div className="mt-5 flex justify-between text-sm">
                <span className="text-[#1B365D]/60">
                  تعداد محصولات
                </span>
                <span className="font-bold">
                  {formatPrice(cart.length)} عدد
                </span>
              </div>

              <div className="mt-5 flex justify-between gap-3">
                <span className="font-bold">
                  مبلغ قابل پرداخت
                </span>
                <span className="text-lg font-black text-[#005A9C]">
                  {formatPrice(totalPrice)} تومان
                </span>
              </div>

              <button
                type="button"
                disabled
                className="mt-7 w-full cursor-not-allowed rounded-xl bg-[#1B365D]/50 py-4 text-sm font-bold text-white"
              >
                ادامه فرایند خرید
              </button>

              <p className="mt-3 text-center text-[11px] text-[#1B365D]/40">
                امکان پرداخت آنلاین در مراحل بعدی اضافه می‌شود.
              </p>
            </aside>

          </div>
        )}
              {/* بازدیدهای اخیر - فقط موبایل */}
      <section className="mt-8 border-t border-[#A0E0EF]/60 pt-6 md:hidden">
        <h2 className="text-base font-black text-[#1B365D]">
          بازدیدهای اخیر شما
        </h2>
        <p className="mt-1 text-[11px] text-[#1B365D]/50">
          محصولاتی که اخیراً مشاهده کرده‌اید
        </p>

        {recentViews.length > 0 ? (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-3">
            {recentViews
              .map((title) =>
                products.find((product) => product.title === title)
              )
              .filter((product) => product !== undefined)
              .map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="w-28 shrink-0 overflow-hidden rounded-xl border border-[#A0E0EF]/60 bg-white"
                >
                  <div className="flex h-24 items-center justify-center bg-[#EAF7FB] text-4xl">
                    {product.icon || "🛍️"}
                  </div>

                  <div className="p-2.5">
                    <p className="line-clamp-2 min-h-8 text-[11px] font-bold text-[#1B365D]">
                      {product.title}
                    </p>
                    <p className="mt-2 text-[10px] font-black text-[#005A9C]">
                      {formatPrice(product.price)} تومان
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        ) : (
          <p className="mt-4 rounded-xl bg-[#EAF7FB] px-3 py-5 text-center text-xs text-[#1B365D]/50">
            هنوز محصولی را مشاهده نکرده‌اید.
          </p>
        )}
      </section>
      </div>

      <BottomNavigation />
    </main>
  );
}
