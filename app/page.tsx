"use client";
import Link from "next/link";
import AuthStatus from "./components/AuthStatus";
import { useState, useEffect, useRef } from "react";
const categories = [
  { icon: "🎨", title: "هنر و صنایع دستی", count: "محصولات هنری" },
  { icon: "💻", title: "دیجیتال و فناوری", count: "ابزار و لوازم" },
  { icon: "📚", title: "کتاب و آموزش", count: "دانش و یادگیری" },
  { icon: "🧵", title: "محصولات دست‌ساز", count: "ساخته‌های خاص" },
  { icon: "👕", title: "پوشاک و اکسسوری", count: "استایل متفاوت" },
  { icon: "🏠", title: "لوازم کاربردی", count: "زندگی آسان‌تر" },
];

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
const stores = [
  { icon: "🎨", name: "هنرکده", description: "محصولات هنری و دست‌ساز", color: "bg-amber-50" },
  { icon: "💡", name: "تک‌استودیو", description: "خلاقیت و فناوری", color: "bg-blue-50" },
  { icon: "📚", name: "کتاب‌دان", description: "کتاب و محصولات آموزشی", color: "bg-emerald-50" },
];

export default function Home() {
const [products, setProducts] = useState<Product[]>([]);
const [isProductsLoading, setIsProductsLoading] = useState(true);
const [productsError, setProductsError] = useState(false);
useEffect(() => {
  async function loadProducts() {
    try {
      const response = await fetch("/api/products");

     const responseText = await response.text();

if (!response.ok) {
  console.error("API Status:", response.status);
  console.error("API Response:", responseText);

  throw new Error(
    `خطای دریافت محصولات: ${response.status} - ${responseText}`
  );
}

const data = JSON.parse(responseText) as Product[];
      setProducts(data);
    } catch (error) {
      console.error("Products Error:", error);
    } finally {
      setIsProductsLoading(false);
    }
  }

  loadProducts();
}, []);
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const desktopSearchRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const handleOutsideClick = (event: PointerEvent) => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    if (
      desktopSearchRef.current &&
      !desktopSearchRef.current.contains(event.target as Node)
    ) {
      setIsSearchOpen(false);
    }
  };

  document.addEventListener("pointerdown", handleOutsideClick);

  return () => {
    document.removeEventListener("pointerdown", handleOutsideClick);
  };
}, []);
const [recentSearches, setRecentSearches] = useState<string[]>([]);

const popularSearches = [
  "لوازم دیجیتال",
  "صنایع دستی",
  "کتاب و جزوه",
  "پوشاک و اکسسوری",
  "محصولات دست‌ساز",
];

const submitSearch = (value: string) => {
  const query = value.trim();
  if (!query) return;

  const updatedSearches = [
    query,
    ...recentSearches.filter((item) => item !== query),
  ].slice(0, 8);

  setSearchTerm(query);
  setRecentSearches(updatedSearches);

  localStorage.setItem(
    "university-market-searches",
    JSON.stringify(updatedSearches)
  );

  setIsSearchOpen(false);
};
useEffect(() => {
  const savedSearches = localStorage.getItem(
    "university-market-searches"
  );

  if (savedSearches) {
    try {
      setRecentSearches(JSON.parse(savedSearches));
    } catch {
      setRecentSearches([]);
    }
  }
}, []);
 const [selectedCategory, setSelectedCategory] = useState("همه");
 const [sortOrder, setSortOrder] = useState("default");
 const [quickViewProduct, setQuickViewProduct] = useState<
  (typeof products)[number] | null
>(null);
 const [cart, setCart] = useState<string[]>([]);
 const [isCartOpen, setIsCartOpen] = useState(false);
 const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
const [isDataLoaded, setIsDataLoaded] = useState(false);
const [addedProduct, setAddedProduct] = useState("");
const addToCart = (title: string) => {
  setCart((previous) => [...previous, title]);
  setAddedProduct(title);
};
useEffect(() => {
  if (!addedProduct) return;

  const timer = setTimeout(() => {
    setAddedProduct("");
  }, 2500);

  return () => clearTimeout(timer);
}, [addedProduct]);
  const filteredProducts = products.filter((product) => {
  const matchesSearch = `${product.title} ${product.category}`
    .toLowerCase()
    .includes(searchTerm.trim().toLowerCase());

  const matchesCategory =
    selectedCategory === "همه" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === "cheap") {
    return a.price - b.price;
  }

  if (sortOrder === "expensive") {
    return b.price - a.price;
  }

  if (sortOrder === "discount") {
    return b.discount - a.discount;
  }

  return 0;
});
  const [favorites, setFavorites] = useState<string[]>([]);

const toggleFavorite = (title: string) => {
  setFavorites((previous) =>
    previous.includes(title)
      ? previous.filter((item) => item !== title)
      : [...previous, title]
  );
};
const cartProducts = cart.map((title) =>
  products.find((product) => product.title === title)
);
const cartItems = products
  .filter((product) => cart.includes(product.title))
  .map((product) => ({
    ...product,
    quantity: cart.filter((title) => title === product.title).length,
  }));
const totalPrice = cartItems.reduce((total, product) => {
  return total + product.price * product.quantity;
}, 0);
const favoriteItems = products.filter((product) =>
  favorites.includes(product.title)
);
useEffect(() => {
  try {
    const savedCart = localStorage.getItem("university-market-cart");
    const savedFavorites = localStorage.getItem("university-market-favorites");

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      if (Array.isArray(parsedCart)) {
        setCart(parsedCart.filter((item) => typeof item === "string"));
      }
    }

    if (savedFavorites) {
      const parsedFavorites = JSON.parse(savedFavorites);
      if (Array.isArray(parsedFavorites)) {
        setFavorites(
          parsedFavorites.filter((item) => typeof item === "string")
        );
      }
    }
    
  } catch (error) {
    console.error("خطا در بازیابی اطلاعات:", error);
  } finally {
    setIsDataLoaded(true);
  }
}, []);
useEffect(() => {
  if (!isDataLoaded) return;

  const params = new URLSearchParams(window.location.search);

  if (params.get("openCart") === "1") {
    setIsCartOpen(true);
    window.history.replaceState({}, "", "/");
  }
}, [isDataLoaded]);
useEffect(() => {
  if (!isDataLoaded) return;


   localStorage.setItem(
     "university-market-cart",
     JSON.stringify(cart)
   );

  localStorage.setItem(
    "university-market-favorites",
    JSON.stringify(favorites)
  );
}, [cart, favorites, isDataLoaded]);
useEffect(() => {
  const syncCartFromStorage = () => {
    try {
      const savedCart = localStorage.getItem("university-market-cart");
      if (!savedCart) {
        setCart([]);
        return;
      }

      const parsedCart = JSON.parse(savedCart);
      if (Array.isArray(parsedCart)) {
        setCart(parsedCart.filter((item) => typeof item === "string"));
      }
    } catch (error) {
  console.error("خطا در همگام‌سازی سبد خرید:", error);
}
  };

  // همگام‌سازی در لحظه بازگشت با دکمه Back مرورگر
  window.addEventListener("popstate", syncCartFromStorage);
  window.addEventListener("pageshow", syncCartFromStorage);
  window.addEventListener("focus", syncCartFromStorage);
  window.addEventListener("cartUpdated", syncCartFromStorage);
  window.addEventListener("storage", syncCartFromStorage);

  const handleVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      syncCartFromStorage();
    }
  };
  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    window.removeEventListener("popstate", syncCartFromStorage);
    window.removeEventListener("pageshow", syncCartFromStorage);
    window.removeEventListener("focus", syncCartFromStorage);
    window.removeEventListener("cartUpdated", syncCartFromStorage);
    window.removeEventListener("storage", syncCartFromStorage);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}, []);
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#F4FBFD] text-[#1B365D]">

      
{/* Header */}

{/* Header */}
<header className="sticky top-0 z-50 border-b border-[#1B365D]/10 bg-[#F4FBFD]/95 backdrop-blur-xl">
  <div className="mx-auto max-w-7xl px-4 py-3 md:px-5 md:py-4">

    {/* ردیف اول: لوگو، جست‌وجو و امکانات کاربری */}
    <div className="flex flex-wrap items-center justify-between gap-2 md:flex-nowrap md:gap-5">

      {/* لوگوی بازورا */}
<div className="order-1 flex w-full items-center justify-start bg-transparent md:order-none md:w-auto">
  <a href="#" className="flex shrink-0 items-center transition hover:opacity-85">
    <img
      src="/logo.svg"
      alt="بازورا"
      className="h-12 w-auto object-contain md:h-16"
    />
  </a>
</div>
<img
  src="/logo.svg"
  alt="بازورا"
  className="h-12 w-auto object-contain md:h-16"
/>

      {/* جست‌وجوی دسکتاپ */}
      <div
        ref={desktopSearchRef}
        className="relative hidden min-w-0 max-w-xl flex-1 md:block"
      >
        <div className="flex items-center gap-3 rounded-full border border-[#A0E0EF] bg-white px-4 py-3 transition focus-within:border-[#005A9C] focus-within:shadow-md focus-within:shadow-[#60C1E5]/20">
          <span className="text-xl text-[#005A9C]">⌕</span>
          <input
            type="text"
            value={searchTerm}
            onFocus={() => setIsSearchOpen(true)}
            onChange={(event) => setSearchTerm(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") submitSearch(searchTerm);
              if (event.key === "Escape") setIsSearchOpen(false);
            }}
            placeholder="جست‌وجوی محصولات بازارچه..."
            className="w-full bg-transparent text-sm text-[#1B365D] outline-none placeholder:text-[#1B365D]/40"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-xl text-[#005A9C]/50 transition hover:text-[#005A9C]"
            >
              ×
            </button>
          )}
        </div>

        {isSearchOpen && (
          <div className="absolute right-0 top-full z-[200] mt-2 w-full min-w-[360px] rounded-2xl border border-[#A0E0EF] bg-white p-5 shadow-xl">
            <div className="mb-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#1B365D]">
                  جست‌وجوهای اخیر
                </h3>
                {recentSearches.length > 0 && (
                  <button
                    onClick={() => {
                      setRecentSearches([]);
                      localStorage.removeItem("university-market-searches");
                    }}
                    className="text-xs text-[#005A9C] hover:underline"
                  >
                    پاک کردن تاریخچه
                  </button>
                )}
              </div>

              {recentSearches.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => submitSearch(item)}
                      className="rounded-full bg-[#A0E0EF]/30 px-3 py-2 text-xs text-[#1B365D] transition hover:bg-[#60C1E5]/30"
                    >
                      ↶ {item}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#1B365D]/40">
                  هنوز جست‌وجویی انجام نداده‌اید.
                </p>
              )}
            </div>

            <div className="border-t border-[#A0E0EF]/50 pt-4">
              <h3 className="mb-3 text-sm font-bold text-[#1B365D]">
                جست‌وجوهای پرطرفدار
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => submitSearch(item)}
                    className="rounded-full border border-[#60C1E5]/40 px-3 py-2 text-xs text-[#005A9C] transition hover:border-[#005A9C] hover:bg-[#A0E0EF]/20"
                  >
                    🔥 {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* جست‌وجوی موبایل */}
      <div className="order-3 flex w-full min-w-full flex-1 items-center gap-3 rounded-full border border-[#A0E0EF] bg-white px-4 py-2 md:hidden">
        <span className="text-xl text-[#005A9C]">⌕</span>
        <input
          type="text"
          value={searchTerm}
          onFocus={() => setIsSearchOpen(true)}
          onChange={(event) => setSearchTerm(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") submitSearch(searchTerm);
            if (event.key === "Escape") setIsSearchOpen(false);
          }}
          placeholder="جست‌وجوی محصولات بازارچه..."
          className="w-full min-w-0 bg-transparent text-sm text-[#1B365D] outline-none placeholder:text-[#1B365D]/40"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="text-lg text-[#005A9C]/50 hover:text-[#005A9C]"
          >
            ×
          </button>
        )}
      </div>

      {/* امکانات کاربری دسکتاپ */}
      <div className="hidden items-center gap-3 md:flex">
        <button
          type="button"
          onClick={() => setIsFavoritesOpen(true)}
          className="rounded-xl border border-[#60C1E5]/40 bg-white px-4 py-3 text-sm transition hover:border-[#005A9C] hover:bg-[#A0E0EF]/20"
        >
          <span className="text-[#005A9C]">♥</span>
          <span className="mr-2 font-bold text-[#1B365D]">{favorites.length}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            const savedCart = localStorage.getItem("university-market-cart");
            if (savedCart) {
              const parsedCart = JSON.parse(savedCart);
              if (Array.isArray(parsedCart)) {
                setCart(parsedCart);
              }
            }
            setIsCartOpen(true);
          }}
          className="rounded-xl border border-[#60C1E5]/40 bg-white px-4 py-3 text-sm transition hover:border-[#005A9C] hover:bg-[#A0E0EF]/20"
        >
          <span>🛒</span>
          <span className="mr-2 font-bold text-[#1B365D]">{cart.length}</span>
        </button>

        <div className="hidden md:block">
          <AuthStatus />
        </div>
      </div>
    </div>

    {/* ردیف دوم: منوی دسکتاپ */}
    <nav className="mt-4 hidden items-center gap-8 border-t border-[#1B365D]/10 pt-4 text-sm font-medium text-[#1B365D]/75 lg:flex">
      <a href="#" className="font-black text-[#005A9C] transition hover:text-[#60C1E5]">
        صفحه اصلی
      </a>

      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-2 transition hover:text-[#005A9C]"
        >
          دسته‌بندی‌ها
          <span className="text-xs transition group-hover:rotate-180">⌄</span>
        </button>

        <div className="invisible absolute right-0 top-full z-50 w-[620px] translate-y-3 rounded-2xl border border-[#A0E0EF] bg-white p-5 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          <div className="mb-4 flex items-center justify-between border-b border-[#A0E0EF]/50 pb-4">
            <div>
              <h3 className="font-black text-[#1B365D]">دسته‌بندی محصولات</h3>
              <p className="mt-1 text-xs text-[#1B365D]/50">
                محصول مورد علاقه‌ات رو پیدا کن
              </p>
            </div>
            <span className="text-2xl text-[#60C1E5]">✦</span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <button
                key={category.title}
                type="button"
                onClick={() => {
                  setSelectedCategory(
                    category.title === "دیجیتال و فناوری"
                      ? "دیجیتال"
                      : category.title
                  );
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="rounded-xl border border-transparent p-4 text-right transition hover:border-[#60C1E5]/50 hover:bg-[#A0E0EF]/20"
              >
                <span className="text-2xl">{category.icon}</span>
                <p className="mt-3 text-xs font-black text-[#1B365D]">
                  {category.title}
                </p>
                <p className="mt-1 text-[10px] text-[#1B365D]/45">
                  {category.count}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <a href="#products" className="transition hover:text-[#005A9C]">
        محصولات
      </a>
      <a href="#stores" className="transition hover:text-[#005A9C]">
        فروشگاه‌ها
      </a>
      <a href="#about" className="transition hover:text-[#005A9C]">
        درباره ما
      </a>
    </nav>

  </div>
</header>

 {isSearchOpen && (
  <div className="fixed inset-0 z-[200] flex flex-col bg-[#F4FBFD] md:hidden">

    {/* نوار جست‌وجو */}
    <div className="flex items-center gap-3 border-b border-[#A0E0EF] bg-white px-4 py-4">
      <button
        type="button"
        onClick={() => setIsSearchOpen(false)}
        className="shrink-0 text-2xl text-[#1B365D]/70 transition hover:text-[#005A9C]"
      >
        ←
      </button>

      <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#A0E0EF] bg-[#F4FBFD] px-3 py-3 focus-within:border-[#005A9C]">
        <span className="text-xl text-[#005A9C]">⌕</span>

        <input
          autoFocus
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") submitSearch(searchTerm);
            if (event.key === "Escape") setIsSearchOpen(false);
          }}
          placeholder="جست‌وجوی محصولات بازارچه..."
          className="w-full bg-transparent text-sm text-[#1B365D] outline-none placeholder:text-[#1B365D]/40"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="text-xl text-[#1B365D]/40 transition hover:text-[#005A9C]"
          >
            ×
          </button>
        )}
      </div>
    </div>

    {/* محتوای جست‌وجو */}
    <div className="flex-1 overflow-y-auto p-5">

      <div className="mb-7">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-bold text-[#1B365D]">
            جست‌وجوهای اخیر
          </h3>

          {recentSearches.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setRecentSearches([]);
                localStorage.removeItem("university-market-searches");
              }}
              className="text-xs font-bold text-[#005A9C] transition hover:text-red-500"
            >
              پاک کردن تاریخچه
            </button>
          )}
        </div>

        {recentSearches.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => submitSearch(item)}
                className="rounded-full border border-[#A0E0EF] bg-white px-4 py-2.5 text-sm text-[#1B365D] transition hover:border-[#005A9C] hover:bg-[#A0E0EF]/30"
              >
                ↶ {item}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#1B365D]/45">
            هنوز جست‌وجویی انجام نداده‌اید.
          </p>
        )}
      </div>

      <div className="border-t border-[#A0E0EF]/60 pt-5">
        <h3 className="mb-4 font-bold text-[#1B365D]">
          جست‌وجوهای پرطرفدار
        </h3>

        <div className="flex flex-wrap gap-2">
          {popularSearches.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => submitSearch(item)}
              className="rounded-full border border-[#60C1E5]/50 bg-white px-4 py-2.5 text-sm text-[#005A9C] transition hover:border-[#005A9C] hover:bg-[#A0E0EF]/20"
            >
              🔥 {item}
            </button>
          ))}
        </div>
      </div>

    </div>
  </div>
)}

{/* Mobile Bottom Navigation */}

{/* Mobile Bottom Navigation */}
<nav className="fixed bottom-3 left-3 right-3 z-[100] rounded-[24px] border border-[#A0E0EF] bg-white/95 px-2 pt-2 text-[#1B365D] shadow-[0_8px_35px_rgba(27,54,93,0.15)] backdrop-blur-xl md:hidden">
  <div className="mx-auto grid max-w-lg grid-cols-5">

    <a
      href="#"
      className="mx-1 flex flex-col items-center gap-1 rounded-2xl bg-[#A0E0EF]/40 py-2 text-[#005A9C]"
    >
      <span className="text-xl">⌂</span>
      <span className="text-[10px] font-black">خانه</span>
    </a>

    <button
      type="button"
      onClick={() =>
        document.getElementById("categories")?.scrollIntoView({
          behavior: "smooth",
        })
      }
      className="mx-1 flex flex-col items-center gap-1 rounded-2xl py-2 transition-colors hover:bg-[#A0E0EF]/30"
    >
      <span className="text-xl">▦</span>
      <span className="text-[10px]">دسته‌بندی‌ها</span>
    </button>

    <button
      type="button"
      onClick={() => setIsCartOpen(true)}
      className="mx-1 flex flex-col items-center gap-1 rounded-2xl py-2 transition-colors hover:bg-[#A0E0EF]/30"
    >
      <span className="text-xl">🛒</span>
      <span className="text-[10px]">سبد خرید</span>
    </button>

    <button
      type="button"
      onClick={() => setIsFavoritesOpen(true)}
      className="mx-1 flex flex-col items-center gap-1 rounded-2xl py-2 transition-colors hover:bg-[#A0E0EF]/30"
    >
      <span className="text-xl">♥</span>
      <span className="text-[10px]">علاقه‌مندی</span>
    </button>

    <a
      href="/login"
      className="mx-1 flex flex-col items-center gap-1 rounded-2xl py-2 text-[#1B365D]/65 transition-colors hover:bg-[#A0E0EF]/30 hover:text-[#005A9C]"
    >
      <span className="text-xl">♙</span>
      <span className="text-[10px]">حساب من</span>
    </a>

  </div>
  <div className="h-[env(safe-area-inset-bottom)]" />
</nav>

{isCartOpen && (
  <div className="fixed inset-0 z-[100] flex justify-end bg-[#1B365D]/50">
    <div className="h-full w-full max-w-md overflow-y-auto bg-[#F4FBFD] p-6 shadow-2xl">

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-black text-[#1B365D]">سبد خرید من 🛒</h2>
        <button
          type="button"
          onClick={() => setIsCartOpen(false)}
          className="text-2xl text-[#1B365D]/50 transition hover:text-[#005A9C]"
        >
          ×
        </button>
      </div>

      {cartItems.length === 0 ? (
        <p className="py-16 text-center text-[#1B365D]/50">
          سبد خریدت هنوز خالیه!
        </p>
      ) : (
        <div className="space-y-4">

          {cartItems.map((product) => (
            <div
              key={product.title}
              className="rounded-xl border border-[#A0E0EF] bg-white p-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[#1B365D]">{product.title}</h3>
                  <p className="mt-2 text-sm font-bold text-[#005A9C]">
                    {product.price} تومان
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCart((previous) =>
                      previous.filter((title) => title !== product.title)
                    )
                  }
                  className="text-xs font-bold text-red-500 transition hover:text-red-700"
                >
                  حذف
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm text-[#1B365D]/60">تعداد:</span>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setCart((previous) => [...previous, product.title])}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B365D] text-white transition hover:bg-[#005A9C]"
                  >
                    +
                  </button>

                  <span className="font-black text-[#1B365D]">{product.quantity}</span>

                  <button
                    type="button"
                    onClick={() =>
                      setCart((previous) => {
                        const index = previous.indexOf(product.title);
                        if (index === -1) return previous;

                        return previous.filter((_, i) => i !== index);
                      })
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A0E0EF] bg-white text-[#1B365D] transition hover:bg-[#A0E0EF]/30"
                  >
                    −
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-8 border-t border-[#A0E0EF] pt-6">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#1B365D]">مبلغ کل:</span>
              <span className="text-lg font-black text-[#005A9C]">
                {totalPrice.toLocaleString("en-US")} تومان
              </span>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-[#1B365D] py-4 font-bold text-white transition hover:bg-[#005A9C]"
            >
              ادامه فرایند خرید
            </button>
          </div>

        </div>
      )}
    </div>
  </div>
)}

{isFavoritesOpen && (
  <div className="fixed inset-0 z-[100] flex justify-end bg-[#1B365D]/50">
    <div className="h-full w-full max-w-md overflow-y-auto bg-[#F4FBFD] p-6 shadow-2xl">

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-black text-[#1B365D]">علاقه‌مندی‌های من ❤️</h2>

        <button
          type="button"
          onClick={() => setIsFavoritesOpen(false)}
          className="text-2xl text-[#1B365D]/50 transition hover:text-[#005A9C]"
        >
          ×
        </button>
      </div>

      {favoriteItems.length === 0 ? (
        <p className="py-16 text-center text-[#1B365D]/50">
          هنوز محصولی به علاقه‌مندی‌ها اضافه نکردی!
        </p>
      ) : (
        <div className="space-y-4">
          {favoriteItems.map((product) => (
            <div
              key={product.title}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#A0E0EF] bg-white p-4"
            >
              <div>
                <h3 className="font-bold text-[#1B365D]">{product.title}</h3>
                <p className="mt-2 text-sm font-bold text-[#005A9C]">
                  {product.price} تومان
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCart((previous) => [...previous, product.title]);
                  setIsFavoritesOpen(false);
                  setIsCartOpen(true);
                }}
                className="text-sm font-bold text-[#005A9C] transition hover:text-[#60C1E5]"
              >
                افزودن به سبد 🛒
              </button>

              <button
                type="button"
                onClick={() =>
                  setFavorites((previous) =>
                    previous.filter((title) => title !== product.title)
                  )
                }
                className="text-sm font-bold text-red-500 transition hover:text-red-700"
              >
                حذف ♥
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)}

{isFavoritesOpen && (
  <div className="fixed inset-0 z-[100] flex justify-end bg-black/40">
    <div className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl">

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-black">علاقه‌مندی‌های من ❤️</h2>

        <button
          type="button"
          onClick={() => setIsFavoritesOpen(false)}
          className="text-2xl text-gray-500 hover:text-black"
        >
          ×
        </button>
      </div>

     {favoriteItems.length === 0 ? (
  <p className="py-16 text-center text-gray-500">
    هنوز محصولی به علاقه‌مندی‌ها اضافه نکردی!
  </p>
) : (
  <div className="space-y-4">
    {favoriteItems.map((product) => (
      <div
        key={product.title}
        className="flex items-center justify-between gap-4 rounded-xl border border-[#EAEAEA] p-4"
      >
        <div>
          <h3 className="font-bold">{product.title}</h3>
          <p className="mt-2 text-sm text-[#B38B48]">
            {product.price} تومان
          </p>
        </div>
<button
  type="button"
  onClick={() => {
    setCart((previous) => [...previous, product.title]);
    setIsFavoritesOpen(false);
    setIsCartOpen(true);
  }}
  className="text-sm font-bold text-[#B38B48]"
>
  افزودن به سبد 🛒
</button>
        <button
          type="button"
          onClick={() =>
            setFavorites((previous) =>
              previous.filter((title) => title !== product.title)
            )
          }
          className="text-sm font-bold text-red-500"
        >
          حذف ♥
        </button>
      </div>
    ))}
  </div>
)}
    </div>
  </div>
)}
      {/* Hero */}
      
{/* Hero */}

<section className="relative overflow-hidden bg-[#1B365D] text-white">
  <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#60C1E5]/20 blur-3xl" />
  <div className="absolute -bottom-40 right-1/3 h-96 w-96 rounded-full bg-[#005A9C]/40 blur-3xl" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

    <div>
      <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#A0E0EF]/30 bg-white/10 px-4 py-2 text-xs font-bold text-white">
        <span className="text-[#60C1E5]">✦</span>
        بازارچه اختصاصی دانشگاه صنعتی بیرجند
      </div>

      <h1 className="text-4xl font-black leading-[1.8] md:text-6xl">
        استعدادها را
        <br />
        به <span className="text-[#60C1E5]">کسب‌وکار</span> تبدیل کن
      </h1>

      <p className="mt-6 max-w-xl text-sm leading-9 text-white/85 md:text-base">
        اینجا محصولات و ایده‌های دانشجویان و اعضای هیئت علمی جان می‌گیرند.
        خرید کن، بفروش و از کسب‌وکارهای دانشگاهی حمایت کن.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="#products"
          className="rounded-xl bg-[#A0E0EF] px-7 py-4 text-sm font-black text-[#1B365D] shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-white"
        >
          کشف محصولات ←
        </a>
        <a
          href="#seller"
          className="rounded-xl border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:border-[#60C1E5] hover:bg-white/10 hover:text-[#A0E0EF]"
        >
          شروع فروشندگی
        </a>
      </div>

      <div className="mt-12 flex flex-wrap gap-9 border-t border-white/20 pt-8">
        <div>
          <p className="text-2xl font-black text-[#60C1E5]">۱۰۰٪</p>
          <p className="mt-2 text-xs text-white/70">ویژه جامعه دانشگاهی</p>
        </div>
        <div>
          <p className="text-2xl font-black text-white">متنوع</p>
          <p className="mt-2 text-xs text-white/70">محصولات و خدمات</p>
        </div>
        <div>
          <p className="text-2xl font-black text-[#A0E0EF]">خلاقیت</p>
          <p className="mt-2 text-xs text-white/70">حمایت از ایده‌ها</p>
        </div>
      </div>
    </div>

    <div className="relative flex min-h-80 items-center justify-center">
      <div className="absolute h-72 w-72 rounded-full border border-[#A0E0EF]/30 md:h-96 md:w-96" />
      <div className="absolute h-60 w-60 rounded-full border border-[#60C1E5]/50 md:h-80 md:w-80" />

      <div className="relative flex h-64 w-64 rotate-3 items-center justify-center rounded-[45px] border border-white/30 bg-white/10 shadow-2xl backdrop-blur-md md:h-80 md:w-80">
        <div className="text-center">
          <div className="text-8xl md:text-9xl">🛍️</div>
          <p className="mt-6 text-xl font-black text-[#A0E0EF]">بازار استعدادها</p>
          <p className="mt-3 text-sm text-white/80">اینجا ایده‌ها ارزشمندند.</p>
        </div>
      </div>

      <div className="absolute right-0 top-12 rounded-2xl border border-[#A0E0EF]/40 bg-white px-5 py-4 text-[#1B365D] shadow-xl">
        <span className="text-2xl">✨</span>
        <p className="mt-2 text-xs font-bold">خلاقیت دانشجویی</p>
      </div>

      <div className="absolute bottom-8 left-0 rounded-2xl border border-[#60C1E5]/30 bg-[#005A9C] px-5 py-4 text-white shadow-xl">
        <span className="text-2xl">🚀</span>
        <p className="mt-2 text-xs font-bold">شروع یک کسب‌وکار</p>
      </div>
    </div>

  </div>
</section>


      {/* Search */}
     

      {/* Categories */}
     
{/* Categories */}

<section id="categories" className="mx-auto max-w-7xl px-6 py-24">
  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="mb-3 text-sm font-bold text-[#005A9C]">
        دنیایی از انتخاب‌ها
      </p>
      <h2 className="text-3xl font-black text-[#1B365D]">
        دسته‌بندی محصولات
      </h2>
      <p className="mt-3 text-sm text-[#1B365D]/60">
        محصول مورد علاقه‌ات را راحت‌تر پیدا کن.
      </p>
    </div>

    <a
      href="#products"
      className="text-sm font-bold text-[#005A9C] transition hover:text-[#60C1E5]"
    >
      مشاهده محصولات ←
    </a>
  </div>

  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
    {categories.map((category) => (
      <button
        key={category.title}
        type="button"
        onClick={() => {
          setSelectedCategory(
            category.title === "دیجیتال و فناوری"
              ? "دیجیتال"
              : category.title
          );
          document.getElementById("products")?.scrollIntoView({
            behavior: "smooth",
          });
        }}
        className="group w-full rounded-2xl border border-[#A0E0EF] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#005A9C] hover:shadow-lg hover:shadow-[#005A9C]/10"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A0E0EF]/40 text-3xl transition group-hover:bg-[#60C1E5]/40">
          {category.icon}
        </div>

        <h3 className="mt-5 text-sm font-black text-[#1B365D]">
          {category.title}
        </h3>

        <p className="mt-2 text-xs text-[#1B365D]/50">
          {category.count}
        </p>
      </button>
    ))}
  </div>
</section>

      {/* Products */}
      

{/* Products */}
<section id="products" className="bg-[#A0E0EF]/20 px-6 py-20">
  <div className="mx-auto max-w-7xl">
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-3 text-sm font-bold text-[#005A9C]">انتخاب‌های جذاب</p>
        <h2 className="text-3xl font-black text-[#1B365D]">
          {selectedCategory === "همه"
            ? "محصولات منتخب"
            : `محصولات ${selectedCategory}`}
        </h2>
        <p className="mt-3 text-sm text-[#1B365D]/60">نگاهی به محصولات بازارچه دانشگاه</p>
      </div>
      <a href="#products" className="text-sm font-bold text-[#005A9C] transition hover:text-[#60C1E5]">
        همه محصولات ←
      </a>
    </div>

    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm font-bold text-[#1B365D]/75">مرتب‌سازی محصولات</p>

      <select
        value={sortOrder}
        onChange={(event) => setSortOrder(event.target.value)}
        className="rounded-xl border border-[#A0E0EF] bg-white px-4 py-3 text-sm font-bold text-[#1B365D] outline-none transition focus:border-[#005A9C]"
      >
        <option value="default">پیش‌فرض</option>
        <option value="cheap">ارزان‌ترین</option>
        <option value="expensive">گران‌ترین</option>
        <option value="discount">بیشترین تخفیف</option>
      </select>
    </div>

    <div className="mb-8 flex flex-wrap gap-3">
      {["همه", ...Array.from(new Set(products.map((p) => p.category)))].map(
        (category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-xl px-5 py-3 text-sm font-bold transition ${
              selectedCategory === category
                ? "bg-[#1B365D] text-white shadow-md shadow-[#1B365D]/20"
                : "border border-[#A0E0EF] bg-white text-[#1B365D]/75 hover:border-[#005A9C] hover:text-[#005A9C]"
            }`}
          >
            {category}
          </button>
        )
      )}
    </div>

    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {productsError ? (
        <p className="col-span-full py-10 text-center text-red-500">
          دریافت محصولات با خطا مواجه شد. لطفاً صفحه را دوباره بارگذاری کن.
        </p>
      ) : isProductsLoading ? (
        <p className="col-span-full py-10 text-center text-[#1B365D]/60">
          در حال دریافت محصولات...
        </p>
      ) : filteredProducts.length === 0 ? (
        <p className="col-span-full py-10 text-center text-[#1B365D]/60">
          محصولی با این مشخصات پیدا نشد!
        </p>
      ) : null}

      {sortedProducts.map((product) => (
        <article
          key={product.title}
          className="group overflow-hidden rounded-2xl border border-[#A0E0EF] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#60C1E5] hover:shadow-xl hover:shadow-[#005A9C]/10"
        >
          <div className={`relative flex h-56 items-center justify-center bg-gradient-to-br ${product.color}`}>
            {product.discount > 0 && (
              <span className="absolute right-4 top-4 rounded-lg bg-[#005A9C] px-3 py-1.5 text-xs font-black text-white">
                {new Intl.NumberFormat("fa-IR").format(product.discount)}٪ تخفیف
              </span>
            )}

            <span className="text-8xl transition duration-300 group-hover:scale-110">
              {product.icon}
            </span>

            <button
              type="button"
              onClick={() => toggleFavorite(product.title)}
              aria-label="افزودن به علاقه‌مندی‌ها"
              className={`absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-sm transition hover:scale-110 ${
                favorites.includes(product.title)
                  ? "text-[#005A9C]"
                  : "text-[#1B365D]/50 hover:text-[#005A9C]"
              }`}
            >
              {favorites.includes(product.title) ? "♥" : "♡"}
            </button>
          </div>

          <div className="p-5">
            <p className="text-xs font-bold text-[#005A9C]">{product.category}</p>
            <h3 className="mt-3 text-base font-black text-[#1B365D]">
              {product.title}
            </h3>

            <div className="mt-6 flex items-end justify-between gap-2">
              <div className="mt-6 flex flex-col gap-3">
                {product.old_price && (
                  <p className="mb-1 text-xs text-[#1B365D]/40 line-through">
                    {new Intl.NumberFormat("fa-IR").format(product.old_price)} تومان
                  </p>
                )}

                <p className="text-base font-black text-[#1B365D]">
                  {new Intl.NumberFormat("fa-IR").format(product.price)}
                  <span className="text-xs font-medium text-[#1B365D]/60"> تومان</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(product)}
                  className="rounded-xl border border-[#005A9C] px-3 py-3 text-center text-xs font-bold text-[#005A9C] transition hover:bg-[#005A9C] hover:text-white"
                >
                  مشاهده سریع
                </button>

                <Link
                  href={`/products/${product.slug}`}
                  className="rounded-xl border border-[#60C1E5] px-3 py-3 text-center text-xs font-bold text-[#005A9C] transition hover:bg-[#60C1E5] hover:text-[#1B365D]"
                >
                  مشاهده محصول
                </Link>

                <button
                  type="button"
                  onClick={() => addToCart(product.title)}
                  className="col-span-2 rounded-xl bg-[#1B365D] px-3 py-3 text-xs font-bold text-white transition hover:bg-[#005A9C]"
                >
                  افزودن به سبد
                </button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>

    <p className="mt-6 text-center text-xs text-[#1B365D]/50">
      محصولات ثبت‌شده در بازارچه دانشجویی
    </p>
  </div>
</section>



      {/* Seller CTA */}
      
{/* Seller CTA */}

{/* Seller CTA */}
<section id="seller" className="px-6 pb-24">
  <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#1B365D] px-8 py-16 text-center text-white md:px-16">
    <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#60C1E5]/25 blur-3xl" />
    <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#005A9C]/40 blur-3xl" />

    <div className="relative">
      <span className="text-5xl">🚀</span>

      <p className="mt-6 text-sm font-bold text-[#60C1E5]">
        فرصت تو همین‌جاست
      </p>

      <h2 className="mt-4 text-3xl font-black leading-relaxed md:text-4xl">
        محصولی برای عرضه داری؟
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/85">
        فروشگاه خودت را در بازارچه دانشگاه راه‌اندازی کن و محصولاتت را به جامعه دانشگاهی معرفی کن.
      </p>

      <button
        type="button"
        className="mt-8 rounded-xl bg-[#A0E0EF] px-8 py-4 text-sm font-black text-[#1B365D] shadow-lg transition hover:-translate-y-1 hover:bg-white"
      >
        درخواست عضویت به‌عنوان فروشنده
      </button>
    </div>
  </div>
</section>



      {/* Footer */}
      

{/* Footer */}
<footer id="about" className="bg-[#1B365D] px-6 pb-8 pt-14 text-white">
  <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
    <div>
      <h2 className="text-2xl font-black">
        بازارچه <span className="text-[#60C1E5]">دانشگاه</span>
      </h2>
      <p className="mt-5 max-w-sm text-sm leading-8 text-white/75">
        بستری برای معرفی استعدادها، حمایت از ایده‌ها و توسعه کسب‌وکارهای دانشجویی در دانشگاه صنعتی بیرجند.
      </p>
    </div>

    <div>
      <h3 className="font-black text-[#60C1E5]">دسترسی سریع</h3>
      <div className="mt-5 flex flex-col gap-4 text-sm text-white/75">
        <a href="#categories" className="transition hover:text-[#A0E0EF]">دسته‌بندی محصولات</a>
        <a href="#products" className="transition hover:text-[#A0E0EF]">محصولات منتخب</a>
        <a href="#stores" className="transition hover:text-[#A0E0EF]">فروشگاه‌ها</a>
        <a href="#seller" className="transition hover:text-[#A0E0EF]">ثبت‌نام فروشندگان</a>
      </div>
    </div>

    <div>
      <h3 className="font-black text-[#60C1E5]">بازارچه دانشگاه</h3>
      <p className="mt-5 text-sm leading-8 text-white/75">
        دانشگاه صنعتی بیرجند
        <br />
        با حمایت کانون کارآفرینی دانشگاه
      </p>
    </div>
  </div>

  <div className="mx-auto mt-12 max-w-7xl border-t border-[#60C1E5]/25 pt-7 text-center text-xs text-white/60">
    تمامی حقوق این بازارچه محفوظ است.
  </div>
</footer>


{quickViewProduct && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1B365D]/60 p-4"
    onClick={() => setQuickViewProduct(null)}
  >
    <div
      className="w-full max-w-lg rounded-3xl border border-[#A0E0EF] bg-white p-6 text-[#1B365D] shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black">مشاهده سریع محصول</h2>
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="text-2xl text-[#1B365D]/50 transition hover:text-red-500"
        >
          ×
        </button>
      </div>

      <div
        className={`mt-5 flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br ${quickViewProduct.color}`}
      >
        <span className="text-8xl">{quickViewProduct.icon}</span>
      </div>

      <p className="mt-5 text-sm font-bold text-[#005A9C]">
        {quickViewProduct.category}
      </p>

      <h3 className="mt-2 text-2xl font-black">
        {quickViewProduct.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-gray-500">
        {quickViewProduct.description}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">موجودی انبار</span>
        <span className="text-sm font-bold text-green-600">
          {quickViewProduct.stock} عدد
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#A0E0EF]/60 pt-4">
        <span className="text-sm text-gray-500">فروشنده</span>
        <span className="text-sm font-bold">
          {quickViewProduct.store}
        </span>
      </div>

      <div className="mt-5">
        {quickViewProduct.old_price && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400 line-through">
              {new Intl.NumberFormat("fa-IR").format(quickViewProduct.old_price)} تومان
            </span>

            {quickViewProduct.discount > 0 && (
              <span className="rounded-lg bg-[#60C1E5]/20 px-2 py-1 text-xs font-bold text-[#005A9C]">
                {new Intl.NumberFormat("fa-IR").format(quickViewProduct.discount)}٪ تخفیف
              </span>
            )}
          </div>
        )}

        <p className="mt-2 text-2xl font-black">
          {new Intl.NumberFormat("fa-IR").format(quickViewProduct.price)}
          <span className="mr-1 text-sm font-medium text-gray-500">تومان</span>
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            addToCart(quickViewProduct.title);
            setQuickViewProduct(null);
          }}
          className="rounded-xl bg-[#1B365D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#005A9C]"
        >
          افزودن به سبد
        </button>

        <Link
          href={`/products/${quickViewProduct.slug}`}
          className="rounded-xl border border-[#60C1E5] px-4 py-3 text-center text-sm font-bold text-[#005A9C] transition hover:bg-[#A0E0EF]/30"
        >
          جزئیات کامل
        </Link>
      </div>
    </div>
  </div>
)}

{addedProduct && (
  <div className="fixed bottom-6 left-6 z-[9999] animate-in slide-in-from-bottom-4 fade-in duration-300">
    <div className="flex items-center gap-3 rounded-2xl border border-[#A0E0EF] bg-white px-5 py-4 text-[#1B365D] shadow-xl">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A0E0EF]/40 text-xl text-[#005A9C]">
        ✓
      </div>

      <div>
        <p className="font-bold">
          به سبد خرید اضافه شد
        </p>
        <p className="mt-1 text-sm text-[#005A9C]">
          {addedProduct}
        </p>
      </div>
    </div>
  </div>
)}
{addedProduct && (
  <div className="fixed bottom-6 left-6 z-[9999] animate-in slide-in-from-bottom-4 fade-in duration-300">
    <div className="flex items-center gap-3 rounded-2xl border border-[#B38B48]/30 bg-white px-5 py-4 shadow-xl">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B38B48]/15 text-[#B38B48] text-xl">
        ✓
      </div>

      <div>
        <p className="font-bold text-[#171717]">
          به سبد خرید اضافه شد
        </p>
        <p className="mt-1 text-sm text-[#777]">
          {addedProduct}
        </p>
      </div>
    </div>
  </div>
)}
<div className="h-24 md:hidden" />
    </main>
    
  );
}
