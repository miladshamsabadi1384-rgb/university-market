"use client";
import Link from "next/link";
import AuthStatus from "./components/AuthStatus";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import BottomNavigation from "./components/BottomNavigation";
import banner1 from "./assets/banners/banner1.jpg";
import banner2 from "./assets/banners/banner2.jpg";
import banner3 from "./assets/banners/banner3.jpg";
import banner4 from "./assets/banners/banner4.jpg";
import banner5 from "./assets/banners/banner5.jpg";
import banner6 from "./assets/banners/banner6.jpg";
import cosmetics from "./assets/categories/cosmetics.jpeg";
import jewelry from "./assets/categories/jewelry.jpeg";
import accessories from "./assets/categories/accessories.jpeg";
import fashion from "./assets/categories/fashion.jpeg";
import digital from "./assets/categories/digital.jpeg";
import booksArt from "./assets/categories/books-art.jpeg";
import local from "./assets/categories/local.jpeg";
import bazoroff from "./assets/bazoroff.png";
const categories = [
  {
    image: cosmetics,
    title: "لوازم آرایشی و بهداشتی",
    count: "زیبایی و مراقبت",
  },
  {
    image: jewelry,
    title: "زیورآلات",
    count: "زیورهای خاص",
  },
  {
    image: accessories,
    title: "اکسسوری",
    count: "جزئیات جذاب",
  },
  {
    image: fashion,
    title: "پوشاک",
    count: "استایل متفاوت",
  },
  {
    image: digital,
    title: "کالای دیجیتال",
    count: "تکنولوژی و ابزار",
  },
  {
    image: booksArt,
    title: "کتاب و هنر",
    count: "فرهنگ و خلاقیت",
  },
  {
    image: local,
    title: "محصولات بومی",
    count: "ساخته‌های محلی",
  },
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
type CartEntry = {
  title: string;
  color: string;
};

const stores = [
  {
    icon: "🎨",
    name: "هنرکده",
    description: "محصولات هنری و دست‌ساز",
    color: "bg-amber-50",
    rating: 4.8,
    reviews: 100,
  },
  {
    icon: "💡",
    name: "تک‌استودیو",
    description: "خلاقیت و فناوری",
    color: "bg-blue-50",
    rating: 4.7,
    reviews: 80,
  },
  {
    icon: "📚",
    name: "کتاب‌دان",
    description: "کتاب و محصولات آموزشی",
    color: "bg-emerald-50",
    rating: 4.6,
    reviews: 60,
  },
];
const bannerImages = [
  banner1,
  banner2,
  banner3,
  banner4,
  banner5,
  banner6,
];

export default function Home() {
  const [rankedStores, setRankedStores] = useState(stores);
  const [showAllStores, setShowAllStores] = useState(false);

useEffect(() => {
  const randomizedStores = stores.map((store) => ({
    ...store,
    rating: Number((4.5 + Math.random() * 0.5).toFixed(1)),
    reviews: Math.floor(30 + Math.random() * 171),
  }));

  setRankedStores(
    randomizedStores.sort((a, b) => b.rating - a.rating)
  );
}, []);

  const offerEndDate = new Date("2026-12-31T00:00:00+03:30").getTime();

  const [offerTimeLeft, setOfferTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTimer = () => {
      const difference = Math.max(0, offerEndDate - Date.now());

      setOfferTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  const [activeBanner, setActiveBanner] = useState(0);
  const touchStartX = useRef(0);

const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
  touchStartX.current = e.touches[0].clientX;
};

const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
  const touchEndX = e.changedTouches[0].clientX;
  const difference = touchStartX.current - touchEndX;

  if (Math.abs(difference) < 50) return;

 if (difference > 0) {
  setActiveBanner(
    (current) => (current - 1 + bannerImages.length) % bannerImages.length
  );
} else {
  setActiveBanner((current) => (current + 1) % bannerImages.length);
}
};
useEffect(() => {
  const timer = window.setTimeout(() => {
    setActiveBanner((current) => (current + 1) % bannerImages.length);
  }, 3000);

  return () => window.clearTimeout(timer);
}, [activeBanner]);
  const banners = [
  "/banners/banner1.jpg",
  "/banners/banner2.jpg",
  "/banners/banner3.jpg",
  "/banners/banner4.jpg",
  "/banners/banner5.jpg",
  "/banners/banner6.jpg",
];

const [currentBanner, setCurrentBanner] = useState(0);

const nextBanner = () => {
  setCurrentBanner((previous) => (previous + 1) % banners.length);
};

const previousBanner = () => {
  setCurrentBanner(
    (previous) => (previous - 1 + banners.length) % banners.length
  );
};

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentBanner((previous) => (previous + 1) % banners.length);
  }, 3000);

  return () => clearInterval(timer);
}, []);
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
 const [cart, setCart] = useState<CartEntry[]>([]);
 const [isCartOpen, setIsCartOpen] = useState(false);
 const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
const [isDataLoaded, setIsDataLoaded] = useState(false);
const [addedProduct, setAddedProduct] = useState("");
const addToCart = (title: string) => {
  setCart((previous) => [
    ...previous,
    { title, color: "سرمه‌ای" },
  ]);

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
  const [recentViews, setRecentViews] = useState<string[]>([]);

useEffect(() => {
  try {
    const saved = localStorage.getItem("university-market-recent-views");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        setRecentViews(parsed.filter((item) => typeof item === "string"));
      }
    }
  } catch (error) {
    console.error("خطا در دریافت بازدیدهای اخیر:", error);
  }
}, []);

const trackRecentView = (title: string) => {
  setRecentViews((previous) => {
    const updated = [
      title,
      ...previous.filter((item) => item !== title),
    ].slice(0, 8);

    localStorage.setItem(
      "university-market-recent-views",
      JSON.stringify(updated)
    );

    return updated;
  });
};

const toggleFavorite = (title: string) => {
  setFavorites((previous) =>
    previous.includes(title)
      ? previous.filter((item) => item !== title)
      : [...previous, title]
  );
};
const cartItems = cart.reduce<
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
        setCart(
          parsedCart
            .map((item) => {
              if (typeof item === "string") {
                return { title: item, color: "سرمه‌ای" };
              }

              if (
                item &&
                typeof item.title === "string" &&
                typeof item.color === "string"
              ) {
                return item;
              }

              return null;
            })
            .filter((item): item is CartEntry => item !== null)
        );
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
  setCart(
    parsedCart
      .map((item) => {
        if (typeof item === "string") {
          return { title: item, color: "سرمه‌ای" };
        }

        if (
          item &&
          typeof item.title === "string" &&
          typeof item.color === "string"
        ) {
          return item;
        }

        return null;
      })
      .filter((item): item is CartEntry => item !== null)
  );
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
<header className="sticky top-0 z-[200] w-full border-b border-[#1B365D]/10 bg-[#F4FBFD]/95 backdrop-blur-xl">
  <div className="w-full max-w-none px-4 py-3 md:px-8 md:py-4">

    {/* ردیف اول: لوگو، جست‌وجو و امکانات کاربری */}
    <div className="flex flex-wrap items-center justify-between gap-2 md:flex-nowrap md:gap-5">

     
{/* برند بازورا */}
<div className="order-1 flex w-full items-center justify-start bg-transparent md:order-none md:w-auto">
  <Link
    href="/"
    className="flex shrink-0 items-center transition hover:opacity-80"
  >
    <span className="text-3xl font-black tracking-tight text-[#005A9C] md:text-4xl">
      بازورا
    </span>
  </Link>
</div>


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
  setCart(
    parsedCart
      .map((item) => {
        if (typeof item === "string") {
          return { title: item, color: "سرمه‌ای" };
        }

        if (
          item &&
          typeof item.title === "string" &&
          typeof item.color === "string"
        ) {
          return item;
        }

        return null;
      })
      .filter((item): item is CartEntry => item !== null)
  );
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
                  document.getElementById("stores")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="rounded-xl border border-transparent p-4 text-right transition hover:border-[#60C1E5]/50 hover:bg-[#A0E0EF]/20"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
  <img
    src={category.image.src}
    alt={category.title}
    className="h-full w-full rounded-full object-cover scale-150"
  />
</div>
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
     
<Link
  href="/seller"
  className="font-bold text-[#005A9C] transition hover:text-[#60C1E5]"
>
  بخش فروشندگان
</Link>

<Link
  href="/admin/login"
  className="font-bold text-[#1B365D] transition hover:text-[#60C1E5]"
>
  بخش مدیران
</Link>
</nav>
</div>
</header>

{/* Banner Slider */}
<section
  aria-label="بنرهای بازارچه"
  onTouchStart={handleTouchStart}
  onTouchEnd={handleTouchEnd}
  className="relative mx-3 h-[200px] overflow-hidden rounded-2xl bg-transparent sm:mx-4 sm:h-[300px] md:mx-0 md:h-[300px] lg:h-[360px] md:rounded-none"
>
  <div
className="absolute inset-0 flex transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"  
style={{
transform: `translateX(${activeBanner * 100}%)`,  }}
>
  {bannerImages.map((banner, index) => (
    <div
      key={index}
className="h-full w-full shrink-0"    >
      <img
        src={banner.src}
        alt={`بنر شماره ${index + 1} بازارچه بازورا`}
        className="h-full w-full object-cover"
      />
    </div>
  ))}
</div>
  {/* بنر قبلی */}
  <button
    type="button"
    aria-label="بنر قبلی"
    onClick={() =>
      setActiveBanner(
        (current) =>
          (current - 1 + bannerImages.length) % bannerImages.length
      )
    }
    className="absolute right-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-3xl font-bold text-[#1B365D] shadow-lg hover:bg-[#A0E0EF] md:flex"
  >
    ‹
  </button>

  {/* بنر بعدی */}
  <button
    type="button"
    aria-label="بنر بعدی"
    onClick={() =>
      setActiveBanner(
        (current) => (current + 1) % bannerImages.length
      )
    }
    className="absolute left-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-3xl font-bold text-[#1B365D] shadow-lg hover:bg-[#A0E0EF] md:flex"
  >
    ›
  </button>

  {/* نشانگر بنرها */}
  <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-2">
    {bannerImages.map((_, index) => (
      <button
        key={index}
        type="button"
        aria-label={`نمایش بنر ${index + 1}`}
        onClick={() => setActiveBanner(index)}
        className={`h-1 rounded-full transition-all duration-300 ${
          activeBanner === index
            ? "w-3 bg-white"
            : "w-2 bg-white/60"
        }`}
      />
    ))}
  </div>
</section>
<section
  id="categories"
  dir="rtl"
  className="mx-auto mt-0 max-w-7xl overflow-hidden px-2 pt-8 pb-4 sm:px-4 sm:pt-9"
>
 <div className="flex items-start justify-start gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-4 sm:justify-items-center sm:gap-6 lg:grid-cols-7">
  {categories.map((category) => (
    <button
      key={category.title}
      onClick={() => {
        setSelectedCategory(
          category.title === "کالای دیجیتال" ? "دیجیتال" : category.title
        );
        document.getElementById("stores")?.scrollIntoView({
          behavior: "smooth",
        });
      }}
      className="group flex w-full flex-col items-center text-center"
    >
      <div className="relative z-[101] h-[56px] w-[56px] shrink-0 overflow-hidden rounded-full border-2 border-[#A0E0EF] bg-white p-0 transition duration-300 group-hover:scale-105 group-hover:border-[#005A9C] group-hover:shadow-lg sm:h-20 sm:w-20">
       <img
  src={category.image.src}
  alt={category.title}
  className="h-full w-full rounded-full object-cover scale-150"
/>
      </div>

     <h3 className="mt-2 max-w-[80px] text-center text-[10px] font-bold leading-4 text-[#1B365D] sm:max-w-[110px] sm:text-xs">
        {category.title}
      </h3>
    </button>
  ))}
</div>
</section>


{/* Bazoroff - تخفیف‌های ویژه */}
<section
  dir="rtl"
  className="mx-3 mt-6 overflow-hidden rounded-xl border border-[#60C1E5] bg-[#1B365D] p-2 sm:mx-4 sm:p-3 md:mx-6 lg:mx-auto lg:max-w-7xl"
>
  <div className="flex items-stretch gap-2 sm:gap-4">

   {/* تصویر و تایمر بازورآف */}
<div className="flex w-[105px] shrink-0 flex-col items-center justify-center sm:w-[145px]">
  <img
    src={bazoroff.src}
    alt="بازورآف"
    className="h-[125px] w-full rounded-lg object-contain sm:h-[155px]"
  />

 <div className="mt-2 w-full rounded-lg bg-[#1B365D] px-1 py-2 text-center">
  <div dir="ltr" className="flex items-center justify-center gap-1">
    <div className="flex flex-col items-center">
      <span className="rounded-md bg-white px-1 py-0.5 text-xs font-black tabular-nums text-[#1B365D] sm:px-1.5 sm:text-base">
        {String(offerTimeLeft.hours + offerTimeLeft.days * 24).padStart(2, "0")}
      </span>
      <span className="mt-0.5 text-[8px] text-white">ساعت</span>
    </div>

    <span className="font-bold text-white">:</span>

    <div className="flex flex-col items-center">
      <span className="rounded-md bg-white px-1 py-0.5 text-xs font-black tabular-nums text-[#1B365D] sm:px-1.5 sm:text-base">
        {String(offerTimeLeft.minutes).padStart(2, "0")}
      </span>
      <span className="mt-0.5 text-[8px] text-white">دقیقه</span>
    </div>

    <span className="font-bold text-white">:</span>

    <div className="flex flex-col items-center">
      <span className="rounded-md bg-white px-1 py-0.5 text-xs font-black tabular-nums text-[#1B365D] sm:px-1.5 sm:text-base">
        {String(offerTimeLeft.seconds).padStart(2, "0")}
      </span>
      <span className="mt-0.5 text-[8px] text-white">ثانیه</span>
    </div>
  </div>
</div>
<Link
  href="/products?discount=true"
 className="mt-0 w-full rounded-lg bg-[#60C1E5] px-2 py-1.5 text-center text-[11px] font-bold text-[#1B365D] transition hover:bg-[#A0E0EF] sm:text-xs"
>
  مشاهده همه
</Link>
</div>

    {/* محصولات تخفیف‌دار */}
    <div className="min-w-0 flex-1">
      <div className="mb-3 flex items-center justify-between">
      </div>

    <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
  {products
    .filter((product) => product.discount > 0)
    .map((product) => (
      <Link
        key={product.id}
        href={`/products/${product.slug}`}
        onClick={() => trackRecentView(product.title)}
        className="flex h-[245px] w-[150px] shrink-0 flex-col overflow-hidden rounded-lg border border-[#A0E0EF]/70 bg-white sm:h-[285px] sm:w-[190px]"
      >
        <div className="relative flex h-28 shrink-0 items-center justify-center bg-[#A0E0EF]/15 sm:h-36">
          <span className="text-6xl sm:text-6xl">
            {product.icon || "🛍️"}
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-2">
          <h3 className="line-clamp-2 min-h-10 text-xs font-bold text-[#1B365D] sm:text-sm">
            {product.title}
          </h3>

        {product.old_price && (
  <div className="mt-2 flex w-full justify-end" dir="rtl">
    <div className="flex items-center gap-2">
      <span className="rounded-md bg-[#005A9C]/10 px-1.5 py-0.5 text-[10px] font-black text-[#005A9C]">
        {new Intl.NumberFormat("fa-IR").format(product.discount)}٪
      </span>

      <span className="text-[10px] font-medium text-[#1B365D]/50 line-through sm:text-xs">
        {new Intl.NumberFormat("fa-IR").format(product.old_price)} تومان
      </span>
    </div>
  </div>
)}

          <p className="mt-1 text-left text-sm font-black text-[#005A9C] sm:text-base">
            {new Intl.NumberFormat("fa-IR").format(product.price)}
            <span className="mr-1 text-[10px] font-medium">تومان</span>
          </p>
        </div>
      </Link>
    ))}

        {!isProductsLoading &&
          products.filter((product) => product.discount > 0).length === 0 && (
            <p className="flex items-center px-4 text-xs text-[#1B365D]/50">
              فعلاً محصول تخفیف‌داری ثبت نشده است.
            </p>
          )}
      </div>
    </div>
  </div>
</section>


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
<BottomNavigation />

{isCartOpen && (
  <div className="fixed inset-0 z-[300] flex justify-end bg-[#1B365D]/50">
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
              key={`${product.title}-${product.selectedColor}`}
              className="rounded-xl border border-[#A0E0EF] bg-white p-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[#1B365D]">{product.title}</h3>
                  <p className="mt-2 text-xs text-[#1B365D]/70">
  رنگ انتخابی: <span className="font-bold text-[#005A9C]">
    {product.selectedColor}
  </span>
</p>
                  <p className="mt-2 text-sm font-bold text-[#005A9C]">
                    {product.price} تومان
                  </p>
                </div>

                <button
  type="button"
  onClick={() =>
    setCart((previous) =>
      previous.filter(
        (item) =>
          !(
            item.title === product.title &&
            item.color === product.selectedColor
          )
      )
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
  onClick={() =>
    setCart((previous) => [
      ...previous,
      {
        title: product.title,
        color: product.selectedColor,
      },
    ])
  }
  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B365D] text-white transition hover:bg-[#005A9C]"
>
  +
</button>

                  <span className="font-black text-[#1B365D]">{product.quantity}</span>

                  <button
  type="button"
  onClick={() =>
    setCart((previous) => {
      const index = previous.findIndex(
        (item) =>
          item.title === product.title &&
          item.color === product.selectedColor
      );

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
  <div
    className="fixed inset-0 z-[300] flex justify-end bg-[#1B365D]/50"
    onClick={() => setIsFavoritesOpen(false)}
  >
    <div
      className="h-full w-full max-w-md overflow-y-auto bg-[#F4FBFD] p-6 shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-black text-[#1B365D]">
          علاقه‌مندی‌های من ♥
        </h2>

        <button
          type="button"
          onClick={() => setIsFavoritesOpen(false)}
          className="text-2xl text-[#1B365D]/50 hover:text-[#005A9C]"
        >
          ×
        </button>
      </div>

      {favoriteItems.length === 0 ? (
        <p className="py-16 text-center text-[#1B365D]/50">
          هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌ای!
        </p>
      ) : (
        <div className="space-y-4">
          {favoriteItems.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#A0E0EF] bg-white p-4"
            >
              <div>
                <h3 className="font-bold text-[#1B365D]">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm font-bold text-[#005A9C]">
                  {product.price.toLocaleString("fa-IR")} تومان
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(product.title)}
                className="text-xl text-[#005A9C] transition hover:text-[#60C1E5]"
              >
                ♥
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)}


{/* Top Stores */}
<section id="stores" className="mt-6 rounded-xl bg-[#A0E0EF]/20 p-2 sm:p-3">
  <div className="mx-auto max-w-7xl">

    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
      <div>
        <p className="mb-3 text-sm font-bold text-[#005A9C]">
          محبوب‌ترین فروشندگان
        </p>
        <h2 className="text-3xl font-black text-[#1B365D]">
          فروشگاه‌های برتر
        </h2>
        <p className="mt-3 text-sm text-[#1B365D]/60">
          با بهترین فروشگاه‌های بازارچه دانشجویی آشنا شوید
        </p>
      </div>

      <span className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#005A9C] shadow-sm">
        رتبه‌بندی فروشگاه‌ها
      </span>
    </div>

    {/* Store List */}
    <div className="w-full space-y-2">
      {(showAllStores ? rankedStores : rankedStores.slice(0, 5)).map((store, index) => (
        <article
          key={store.name}
          className="group flex items-center gap-2 rounded-xl border border-[#A0E0EF]/70 bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#60C1E5] hover:shadow-md sm:gap-3 sm:p-3"
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-black ${
              index === 0
                ? "bg-amber-100 text-amber-600"
                : index === 1
                  ? "bg-slate-100 text-slate-500"
                  : index === 2
                    ? "bg-orange-100 text-orange-600"
                    : "bg-[#A0E0EF]/25 text-[#005A9C]"
            }`}
          >
            {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : new Intl.NumberFormat("fa-IR").format(index + 1)}
          </div>

          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${store.color}`}>
            <span className="text-3xl">{store.icon}</span>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-black text-[#1B365D] sm:text-base">
              {store.name}
            </h3>
            <p className="mt-1 truncate text-xs text-[#1B365D]/55">
              {store.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black text-[#1B365D]">
                {new Intl.NumberFormat("fa-IR").format(store.rating)}
              </span>
              <span className="text-sm tracking-wider text-amber-400">
                ★★★★★
              </span>
            </div>
            <span className="text-[10px] text-[#1B365D]/50 sm:text-xs">
              {new Intl.NumberFormat("fa-IR").format(store.reviews)} رأی نمایشی
            </span>
          </div>
        </article>
      ))}
    </div>

    {/* Show All Button */}
    {rankedStores.length > 5 && (
      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAllStores((prev) => !prev)}
          className="rounded-xl border border-[#005A9C] bg-white px-7 py-3 text-sm font-black text-[#005A9C] shadow-sm transition hover:bg-[#005A9C] hover:text-white"
        >
          {showAllStores ? "نمایش کمتر ↑" : "مشاهده رتبه‌بندی کامل ↓"}
        </button>
      </div>
    )}

    <p className="mt-8 text-center text-xs text-[#1B365D]/50">
      امتیازها و تعداد رأی‌ها فعلاً آزمایشی و تصادفی هستند.
    </p>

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
        <a href="#stores" className="transition hover:text-[#A0E0EF]">فروشگاه‌های برتر</a>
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