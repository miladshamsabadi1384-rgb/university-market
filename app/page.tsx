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
    color: "bg-[#FAEDCD]",
    rating: 4.8,
    reviews: 100,
  },
  {
    icon: "💡",
    name: "تک‌استودیو",
    description: "خلاقیت و فناوری",
    color: "bg-[#FAEDCD]",
    rating: 4.7,
    reviews: 80,
  },
  {
    icon: "📚",
    name: "کتاب‌دان",
    description: "کتاب و محصولات آموزشی",
    color: "bg-[#FAEDCD]",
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
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#FEFAE0] text-black">

      

{/* Header */}
<header className="sticky top-0 z-[200] w-full border-b border-[#CCD5AE] bg-[#FEFAE0]/95 backdrop-blur-xl">
  <div className="w-full max-w-none px-4 py-3 md:px-8 md:py-4">

    {/* ردیف اول: لوگو، جست‌وجو و امکانات کاربری */}
    <div className="flex flex-wrap items-center justify-between gap-2 md:flex-nowrap md:gap-5">

      {/* برند بازورا */}
      <div className="order-1 flex w-full items-center justify-start bg-transparent md:order-none md:w-auto">
        <Link
          href="/"
          className="flex shrink-0 items-center transition hover:opacity-80"
        >
          <span className="text-3xl font-black tracking-tight text-black md:text-4xl">
            بازورا
          </span>
        </Link>
      </div>

      {/* جست‌وجوی دسکتاپ */}
      <div
        ref={desktopSearchRef}
        className="relative hidden min-w-0 max-w-xl flex-1 md:block"
      >
        <div className="flex items-center gap-3 rounded-full border border-[#CCD5AE] bg-[#FAEDCD] px-4 py-3 transition focus-within:border-[#CCD5AE] focus-within:shadow-md">
          <span className="text-xl text-black">⌕</span>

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
            className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/40"
          />

          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-xl text-black/50 transition hover:text-black"
            >
              ×
            </button>
          )}
        </div>

        {isSearchOpen && (
          <div className="absolute right-0 top-full z-[200] mt-2 w-full min-w-[360px] rounded-2xl border border-[#CCD5AE] bg-[#FAEDCD] p-5 shadow-xl">

            <div className="mb-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-black">
                  جست‌وجوهای اخیر
                </h3>

                {recentSearches.length > 0 && (
                  <button
                    onClick={() => {
                      setRecentSearches([]);
                      localStorage.removeItem("university-market-searches");
                    }}
                    className="text-xs text-black hover:underline"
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
                      className="rounded-full border border-[#CCD5AE] bg-[#E9EDC9] px-3 py-2 text-xs text-black transition hover:bg-[#CCD5AE]"
                    >
                      ↶ {item}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-black/50">
                  هنوز جست‌وجویی انجام نداده‌اید.
                </p>
              )}
            </div>

            <div className="border-t border-[#CCD5AE]/50 pt-4">
              <h3 className="mb-3 text-sm font-bold text-black">
                جست‌وجوهای پرطرفدار
              </h3>

              <div className="flex flex-wrap gap-2">
                {popularSearches.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => submitSearch(item)}
                    className="rounded-full border border-[#CCD5AE] bg-[#FEFAE0] px-3 py-2 text-xs text-black transition hover:bg-[#E9EDC9]"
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
      <div className="order-3 flex w-full min-w-full flex-1 items-center gap-3 rounded-full border border-[#CCD5AE] bg-[#FAEDCD] px-4 py-2 md:hidden">
        <span className="text-xl text-black">⌕</span>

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
          className="w-full min-w-0 bg-transparent text-sm text-black outline-none placeholder:text-black/40"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="text-lg text-black/50 hover:text-black"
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
          className="rounded-xl border border-[#CCD5AE] bg-[#FAEDCD] px-4 py-3 text-sm text-black transition hover:bg-[#E9EDC9]"
        >
          <span>♥</span>
          <span className="mr-2 font-bold text-black">
            {favorites.length}
          </span>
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
          className="rounded-xl border border-[#CCD5AE] bg-[#FAEDCD] px-4 py-3 text-sm text-black transition hover:bg-[#E9EDC9]"
        >
          <span>🛒</span>
          <span className="mr-2 font-bold text-black">
            {cart.length}
          </span>
        </button>

        <div className="hidden md:block">
          <AuthStatus />
        </div>
      </div>
    </div>

    {/* ردیف دوم: منوی دسکتاپ */}
    <nav className="mt-4 hidden items-center gap-8 border-t border-[#CCD5AE]/50 pt-4 text-sm font-medium text-black lg:flex">

      <a
        href="#"
        className="font-black text-black transition hover:text-[#CCD5AE]"
      >
        صفحه اصلی
      </a>

      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-2 text-black transition hover:text-[#CCD5AE]"
        >
          دسته‌بندی‌ها
          <span className="text-xs transition group-hover:rotate-180">
            ⌄
          </span>
        </button>

        <div className="invisible absolute right-0 top-full z-50 w-[620px] translate-y-3 rounded-2xl border border-[#CCD5AE] bg-[#FAEDCD] p-5 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

          <div className="mb-4 flex items-center justify-between border-b border-[#CCD5AE]/50 pb-4">
            <div>
              <h3 className="font-black text-black">
                دسته‌بندی محصولات
              </h3>

              <p className="mt-1 text-xs text-black/60">
                محصول مورد علاقه‌ات رو پیدا کن
              </p>
            </div>

            <span className="text-2xl text-black">✦</span>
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
                className="rounded-xl border border-transparent p-4 text-right transition hover:border-[#CCD5AE] hover:bg-[#E9EDC9]"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
                  <img
                    src={category.image.src}
                    alt={category.title}
                    className="h-full w-full rounded-full object-cover scale-150"
                  />
                </div>

                <p className="mt-3 text-xs font-black text-black">
                  {category.title}
                </p>

                <p className="mt-1 text-[10px] text-black/60">
                  {category.count}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <a href="#products" className="text-black transition hover:text-[#CCD5AE]">
        محصولات
      </a>

      <a href="#stores" className="text-black transition hover:text-[#CCD5AE]">
        فروشگاه‌ها
      </a>

      <a href="#about" className="text-black transition hover:text-[#CCD5AE]">
        درباره ما
      </a>
    </nav>
  </div>
</header>


{/* Banner Slider */}
<section
  aria-label="بنرهای بازارچه"
  onTouchStart={handleTouchStart}
  onTouchEnd={handleTouchEnd}
  className="relative mx-3 h-[200px] overflow-hidden rounded-2xl bg-[#E9EDC9] sm:mx-4 sm:h-[300px] md:mx-0 md:h-[300px] md:rounded-none lg:h-[360px]"
>
  <div
    className="absolute inset-0 flex transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
    style={{
      transform: `translateX(${activeBanner * 100}%)`,
    }}
  >
    {bannerImages.map((banner, index) => (
      <div
        key={index}
        className="h-full w-full shrink-0"
      >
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
    className="absolute right-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#CCD5AE] bg-[#FAEDCD] text-3xl font-bold text-black shadow-lg transition hover:bg-[#E9EDC9] md:flex"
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
    className="absolute left-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#CCD5AE] bg-[#FAEDCD] text-3xl font-bold text-black shadow-lg transition hover:bg-[#E9EDC9] md:flex"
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
            ? "w-5 bg-[#CCD5AE]"
            : "w-2 bg-[#FAEDCD]/80"
        }`}
      />
    ))}
  </div>
</section>

{/* Categories */}
<section
  id="categories"
  dir="rtl"
  className="mx-auto mt-0 max-w-7xl overflow-hidden px-2 pt-8 pb-4 sm:px-4 sm:pt-9"
>
  <div className="flex items-start justify-start gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-4 sm:justify-items-center sm:gap-6 lg:grid-cols-7">
    {categories.map((category) => (
      <button
        key={category.title}
        type="button"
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
        <div className="relative h-[56px] w-[56px] shrink-0 overflow-hidden rounded-full border-2 border-[#CCD5AE] bg-[#FAEDCD] p-0 transition duration-300 group-hover:scale-105 group-hover:border-[#CCD5AE] group-hover:shadow-lg sm:h-20 sm:w-20">
          <img
            src={category.image.src}
            alt={category.title}
            className="h-full w-full rounded-full object-cover scale-150"
          />
        </div>

        <h3 className="mt-2 max-w-[80px] text-center text-[10px] font-bold leading-4 text-black transition group-hover:text-[#CCD5AE] sm:max-w-[110px] sm:text-xs">
          {category.title}
        </h3>
      </button>
    ))}
  </div>
</section>




{/* Bazoroff - تخفیف‌های ویژه */}
<section
  dir="rtl"
  className="mx-3 mt-6 overflow-hidden rounded-xl border border-[#CCD5AE] bg-[#CCD5AE] p-2 sm:mx-4 sm:p-3 md:mx-6 lg:mx-auto lg:max-w-7xl"
>
  <div className="flex items-stretch gap-2 sm:gap-4">

    {/* تصویر و تایمر بازورآف */}
    <div className="flex w-[105px] shrink-0 flex-col items-center justify-center sm:w-[145px]">
      <img
        src={bazoroff.src}
        alt="بازورآف"
        className="h-[125px] w-full rounded-lg object-contain sm:h-[155px]"
      />

      <div className="mt-2 w-full rounded-lg bg-[#E9EDC9] px-1 py-2 text-center">
        <div dir="ltr" className="flex items-center justify-center gap-1">
          <div className="flex flex-col items-center">
            <span className="rounded-md bg-[#FAEDCD] px-1 py-0.5 text-xs font-black tabular-nums text-black sm:px-1.5 sm:text-base">
              {String(offerTimeLeft.hours + offerTimeLeft.days * 24).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[8px] font-bold text-black">ساعت</span>
          </div>

          <span className="font-bold text-black">:</span>

          <div className="flex flex-col items-center">
            <span className="rounded-md bg-[#FAEDCD] px-1 py-0.5 text-xs font-black tabular-nums text-black sm:px-1.5 sm:text-base">
              {String(offerTimeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[8px] font-bold text-black">دقیقه</span>
          </div>

          <span className="font-bold text-black">:</span>

          <div className="flex flex-col items-center">
            <span className="rounded-md bg-[#FAEDCD] px-1 py-0.5 text-xs font-black tabular-nums text-black sm:px-1.5 sm:text-base">
              {String(offerTimeLeft.seconds).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[8px] font-bold text-black">ثانیه</span>
          </div>
        </div>
      </div>

      <Link
        href="/products?discount=true"
        className="mt-3 w-full rounded-lg bg-[#FAEDCD] px-2 py-1.5 text-center text-[11px] font-bold text-black transition hover:bg-[#E9EDC9] sm:text-xs"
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
              className="flex h-[245px] w-[150px] shrink-0 flex-col overflow-hidden rounded-lg border border-[#CCD5AE] bg-[#FAEDCD] transition duration-300 hover:-translate-y-1 hover:shadow-md sm:h-[285px] sm:w-[190px]"
            >
              <div className="relative flex h-28 shrink-0 items-center justify-center bg-[#E9EDC9] sm:h-36">
                <span className="text-6xl sm:text-6xl">
                  {product.icon || "🛍️"}
                </span>
              </div>

              <div className="flex min-h-0 flex-1 flex-col p-2">
                <h3 className="line-clamp-2 min-h-10 text-xs font-bold text-black sm:text-sm">
                  {product.title}
                </h3>

                {product.old_price && (
                  <div className="mt-2 flex w-full justify-end" dir="rtl">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#CCD5AE] px-1.5 py-0.5 text-[10px] font-black text-black">
                        {new Intl.NumberFormat("fa-IR").format(product.discount)}٪
                      </span>

                      <span className="text-[10px] font-medium text-black/50 line-through sm:text-xs">
                        {new Intl.NumberFormat("fa-IR").format(product.old_price)} تومان
                      </span>
                    </div>
                  </div>
                )}

                <p className="mt-1 text-left text-sm font-black text-black sm:text-base">
                  {new Intl.NumberFormat("fa-IR").format(product.price)}
                  <span className="mr-1 text-[10px] font-medium">تومان</span>
                </p>
              </div>
            </Link>
          ))}

        {!isProductsLoading &&
          products.filter((product) => product.discount > 0).length === 0 && (
            <p className="flex items-center px-4 text-xs text-black/60">
              فعلاً محصول تخفیف‌داری ثبت نشده است.
            </p>
          )}
      </div>
    </div>
  </div>
</section>



 
{isSearchOpen && (
  <div className="fixed inset-0 z-[200] flex flex-col bg-[#FEFAE0] md:hidden">

    {/* نوار جست‌وجو */}
    <div className="flex items-center gap-3 border-b border-[#CCD5AE] bg-[#FAEDCD] px-4 py-4">
      <button
        type="button"
        onClick={() => setIsSearchOpen(false)}
        className="shrink-0 text-2xl text-black/60 transition hover:text-black"
      >
        ←
      </button>

      <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#CCD5AE] bg-[#FEFAE0] px-3 py-3 focus-within:border-[#CCD5AE]">
        <span className="text-xl text-black">⌕</span>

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
          className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/40"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="text-xl text-black/50 transition hover:text-black"
          >
            ×
          </button>
        )}
      </div>
    </div>

    {/* محتوای جست‌وجو */}
    <div className="flex-1 overflow-y-auto p-5">

      {/* جست‌وجوهای اخیر */}
      <div className="mb-7">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-bold text-black">
            جست‌وجوهای اخیر
          </h3>

          {recentSearches.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setRecentSearches([]);
                localStorage.removeItem("university-market-searches");
              }}
              className="text-xs font-bold text-black/60 transition hover:text-black"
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
                className="rounded-full border border-[#CCD5AE] bg-[#FAEDCD] px-4 py-2.5 text-sm text-black transition hover:bg-[#E9EDC9]"
              >
                ↶ {item}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-black/50">
            هنوز جست‌وجویی انجام نداده‌اید.
          </p>
        )}
      </div>

      {/* جست‌وجوهای پرطرفدار */}
      <div className="border-t border-[#CCD5AE]/60 pt-5">
        <h3 className="mb-4 font-bold text-black">
          جست‌وجوهای پرطرفدار
        </h3>

        <div className="flex flex-wrap gap-2">
          {popularSearches.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => submitSearch(item)}
              className="rounded-full border border-[#CCD5AE] bg-[#FAEDCD] px-4 py-2.5 text-sm text-black transition hover:bg-[#E9EDC9]"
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
  <div className="fixed inset-0 z-[300] flex justify-end bg-black/40">
    <div className="h-full w-full max-w-md overflow-y-auto bg-[#FEFAE0] p-6 shadow-2xl">

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-black text-black">
          سبد خرید من 🛒
        </h2>

        <button
          type="button"
          onClick={() => setIsCartOpen(false)}
          className="text-2xl text-black/50 transition hover:text-black"
        >
          ×
        </button>
      </div>

      {cartItems.length === 0 ? (
        <p className="py-16 text-center text-black/50">
          سبد خریدت هنوز خالیه!
        </p>
      ) : (
        <div className="space-y-4">

          {cartItems.map((product) => (
            <div
              key={`${product.title}-${product.selectedColor}`}
              className="rounded-xl border border-[#CCD5AE] bg-[#FAEDCD] p-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-black">
                    {product.title}
                  </h3>

                  <p className="mt-2 text-xs text-black/60">
                    رنگ انتخابی:{" "}
                    <span className="font-bold text-black">
                      {product.selectedColor}
                    </span>
                  </p>

                  <p className="mt-2 text-sm font-bold text-black">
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
                  className="text-xs font-bold text-black/60 transition hover:text-black"
                >
                  حذف
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm text-black/60">تعداد:</span>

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
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#CCD5AE] text-black transition hover:bg-[#E9EDC9]"
                  >
                    +
                  </button>

                  <span className="font-black text-black">
                    {product.quantity}
                  </span>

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
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#CCD5AE] bg-[#FAEDCD] text-black transition hover:bg-[#E9EDC9]"
                  >
                    −
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-8 border-t border-[#CCD5AE] pt-6">
            <div className="flex items-center justify-between">
              <span className="font-bold text-black">
                مبلغ کل:
              </span>

              <span className="text-lg font-black text-black">
                {totalPrice.toLocaleString("en-US")} تومان
              </span>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-[#CCD5AE] py-4 font-bold text-black transition hover:bg-[#E9EDC9]"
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
    className="fixed inset-0 z-[300] flex justify-end bg-black/40"
    onClick={() => setIsFavoritesOpen(false)}
  >
    <div
      className="h-full w-full max-w-md overflow-y-auto bg-[#FEFAE0] p-6 shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-black text-black">
          علاقه‌مندی‌های من ♥
        </h2>

        <button
          type="button"
          onClick={() => setIsFavoritesOpen(false)}
          className="text-2xl text-black/50 transition hover:text-black"
        >
          ×
        </button>
      </div>

      {favoriteItems.length === 0 ? (
        <p className="py-16 text-center text-black/50">
          هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌ای!
        </p>
      ) : (
        <div className="space-y-4">
          {favoriteItems.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#CCD5AE] bg-[#FAEDCD] p-4 transition hover:shadow-md"
            >
              <div>
                <h3 className="font-bold text-black">
                  {product.title}
                </h3>

                <p className="mt-2 text-sm font-bold text-black">
                  {product.price.toLocaleString("fa-IR")} تومان
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(product.title)}
                aria-label="حذف از علاقه‌مندی‌ها"
                className="text-xl text-black transition hover:scale-110 hover:text-[#CCD5AE]"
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
<section
  id="stores"
  className="mt-6 rounded-xl bg-[#FEFAE0] p-2 sm:p-4"
>
  <div className="mx-auto max-w-7xl">

    {/* عنوان بخش */}
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="mb-3 text-sm font-bold text-black/70">
          محبوب‌ترین فروشندگان
        </p>

        <h2 className="text-2xl font-black text-black sm:text-3xl">
          فروشگاه‌های برتر
        </h2>

        <p className="mt-3 text-sm text-black/60">
          با بهترین فروشگاه‌های بازارچه دانشجویی آشنا شوید
        </p>
      </div>

      <span className="rounded-xl border border-[#CCD5AE] bg-[#E9EDC9] px-4 py-3 text-sm font-bold text-black">
        رتبه‌بندی فروشگاه‌ها
      </span>
    </div>

    {/* فهرست فروشگاه‌ها */}
    <div className="w-full space-y-3">
      {(showAllStores ? rankedStores : rankedStores.slice(0, 5)).map(
        (store, index) => (
          <article
            key={store.name}
            className="group flex items-center gap-2 rounded-xl border border-[#CCD5AE] bg-[#FAEDCD] p-3 transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-4"
          >
            {/* رتبه فروشگاه */}
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-black sm:h-12 sm:w-12 sm:text-lg ${
                index === 0
                  ? "bg-[#CCD5AE] text-black"
                  : index === 1
                    ? "bg-[#E9EDC9] text-black"
                    : index === 2
                      ? "bg-[#FAEDCD] text-black"
                      : "bg-[#E9EDC9] text-black"
              }`}
            >
              {index === 0
                ? "🥇"
                : index === 1
                  ? "🥈"
                  : index === 2
                    ? "🥉"
                    : new Intl.NumberFormat("fa-IR").format(index + 1)}
            </div>

            {/* آیکون فروشگاه */}
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${store.color}`}
            >
              <span className="text-3xl">{store.icon}</span>
            </div>

            {/* مشخصات فروشگاه */}
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-black text-black sm:text-base">
                {store.name}
              </h3>

              <p className="mt-1 truncate text-xs text-black/60 sm:text-sm">
                {store.description}
              </p>
            </div>

            {/* امتیاز و تعداد رأی */}
            <div className="flex shrink-0 flex-col items-end gap-1">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-black text-black">
                  {new Intl.NumberFormat("fa-IR").format(store.rating)}
                </span>

                <span className="text-sm tracking-wider text-black">
                  ★★★★★
                </span>
              </div>

              <span className="text-[10px] text-black/50 sm:text-xs">
                {new Intl.NumberFormat("fa-IR").format(store.reviews)} رأی نمایشی
              </span>
            </div>
          </article>
        )
      )}
    </div>

    {/* دکمه نمایش همه */}
    {rankedStores.length > 5 && (
      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAllStores((prev) => !prev)}
          className="rounded-xl border border-[#CCD5AE] bg-[#FAEDCD] px-7 py-3 text-sm font-black text-black shadow-sm transition hover:bg-[#CCD5AE]"
        >
          {showAllStores
            ? "نمایش کمتر ↑"
            : "مشاهده رتبه‌بندی کامل ↓"}
        </button>
      </div>
    )}

    <p className="mt-8 text-center text-xs text-black/50">
      امتیازها و تعداد رأی‌ها فعلاً آزمایشی و تصادفی هستند.
    </p>

  </div>
</section>







{/* Seller CTA */}
<section id="seller" className="px-4 pb-24 sm:px-6">
  <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#CCD5AE] bg-[#CCD5AE] px-6 py-12 text-center sm:px-8 sm:py-16 md:px-16">

    {/* تزئینات پس‌زمینه */}
    <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#E9EDC9]/70 blur-3xl" />
    <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#FAEDCD]/70 blur-3xl" />

    <div className="relative">
      <span className="text-5xl">🚀</span>

      <p className="mt-6 text-sm font-bold text-black/70">
        فرصت تو همین‌جاست
      </p>

      <h2 className="mt-4 text-3xl font-black leading-relaxed text-black md:text-4xl">
        محصولی برای عرضه داری؟
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-black/75">
        فروشگاه خودت را در بازارچه دانشگاه راه‌اندازی کن و محصولاتت را به جامعه دانشگاهی معرفی کن.
      </p>

      <button
        type="button"
        className="mt-8 rounded-xl border border-[#FAEDCD] bg-[#FAEDCD] px-8 py-4 text-sm font-black text-black shadow-md transition hover:-translate-y-1 hover:bg-[#E9EDC9]"
      >
        درخواست عضویت به‌عنوان فروشنده
      </button>
    </div>
  </div>
</section>




{/* Footer */}
<footer
  id="about"
  className="border-t border-[#CCD5AE] bg-[#CCD5AE] px-6 pb-8 pt-14 text-black"
>
  <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

    {/* معرفی بازارچه */}
    <div>
      <h2 className="text-2xl font-black text-black">
        بازارچه <span className="text-black/65">دانشگاه</span>
      </h2>

      <p className="mt-5 max-w-sm text-sm leading-8 text-black/75">
        بستری برای معرفی استعدادها، حمایت از ایده‌ها و توسعه کسب‌وکارهای دانشجویی در دانشگاه صنعتی بیرجند.
      </p>
    </div>

    {/* دسترسی سریع */}
    <div>
      <h3 className="font-black text-black">
        دسترسی سریع
      </h3>

      <div className="mt-5 flex flex-col gap-4 text-sm text-black/75">
        <a
          href="#categories"
          className="transition hover:text-black hover:underline"
        >
          دسته‌بندی محصولات
        </a>

        <a
          href="#stores"
          className="transition hover:text-black hover:underline"
        >
          فروشگاه‌های برتر
        </a>

        <a
          href="#stores"
          className="transition hover:text-black hover:underline"
        >
          فروشگاه‌ها
        </a>

        <a
          href="#seller"
          className="transition hover:text-black hover:underline"
        >
          ثبت‌نام فروشندگان
        </a>
      </div>
    </div>

    {/* اطلاعات دانشگاه */}
    <div>
      <h3 className="font-black text-black">
        بازارچه دانشگاه
      </h3>

      <p className="mt-5 text-sm leading-8 text-black/75">
        دانشگاه صنعتی بیرجند
        <br />
        با حمایت کانون کارآفرینی دانشگاه
      </p>
    </div>
  </div>

  {/* کپی‌رایت */}
  <div className="mx-auto mt-12 max-w-7xl border-t border-[#FAEDCD] pt-7 text-center text-xs text-black/60">
    تمامی حقوق این بازارچه محفوظ است.
  </div>
</footer>




{quickViewProduct && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
    onClick={() => setQuickViewProduct(null)}
  >
    <div
      className="w-full max-w-lg rounded-3xl border border-[#CCD5AE] bg-[#FAEDCD] p-6 text-black shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      {/* عنوان پنجره */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-black">
          مشاهده سریع محصول
        </h2>

        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="text-2xl text-black/50 transition hover:text-black"
        >
          ×
        </button>
      </div>

      {/* تصویر محصول */}
      <div
        className={`mt-5 flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br ${quickViewProduct.color}`}
      >
        <span className="text-8xl">{quickViewProduct.icon}</span>
      </div>

      {/* مشخصات محصول */}
      <p className="mt-5 text-sm font-bold text-black/70">
        {quickViewProduct.category}
      </p>

      <h3 className="mt-2 text-2xl font-black text-black">
        {quickViewProduct.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-black/65">
        {quickViewProduct.description}
      </p>

      {/* موجودی */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-black/60">
          موجودی انبار
        </span>

        <span className="text-sm font-bold text-black">
          {quickViewProduct.stock} عدد
        </span>
      </div>

      {/* فروشنده */}
      <div className="mt-4 flex items-center justify-between border-t border-[#CCD5AE] pt-4">
        <span className="text-sm text-black/60">
          فروشنده
        </span>

        <span className="text-sm font-bold text-black">
          {quickViewProduct.store}
        </span>
      </div>

      {/* قیمت و تخفیف */}
      <div className="mt-5">
        {quickViewProduct.old_price && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-black/50 line-through">
              {new Intl.NumberFormat("fa-IR").format(quickViewProduct.old_price)} تومان
            </span>

            {quickViewProduct.discount > 0 && (
              <span className="rounded-lg bg-[#CCD5AE] px-2 py-1 text-xs font-bold text-black">
                {new Intl.NumberFormat("fa-IR").format(quickViewProduct.discount)}٪ تخفیف
              </span>
            )}
          </div>
        )}

        <p className="mt-2 text-2xl font-black text-black">
          {new Intl.NumberFormat("fa-IR").format(quickViewProduct.price)}
          <span className="mr-1 text-sm font-medium text-black/60">
            تومان
          </span>
        </p>
      </div>

      {/* دکمه‌ها */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            addToCart(quickViewProduct.title);
            setQuickViewProduct(null);
          }}
          className="rounded-xl border border-[#CCD5AE] bg-[#CCD5AE] px-4 py-3 text-sm font-bold text-black transition hover:bg-[#E9EDC9]"
        >
          افزودن به سبد
        </button>

        <Link
          href={`/products/${quickViewProduct.slug}`}
          className="rounded-xl border border-[#CCD5AE] bg-[#FEFAE0] px-4 py-3 text-center text-sm font-bold text-black transition hover:bg-[#E9EDC9]"
        >
          جزئیات کامل
        </Link>
      </div>
    </div>
  </div>
)}



{addedProduct && (
  <div className="fixed bottom-6 left-6 z-[9999] animate-in slide-in-from-bottom-4 fade-in duration-300">
    <div className="flex items-center gap-3 rounded-2xl border border-[#CCD5AE] bg-[#FAEDCD] px-5 py-4 text-black shadow-xl">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9EDC9] text-xl text-black">
        ✓
      </div>

      <div>
        <p className="font-bold text-black">
          به سبد خرید اضافه شد
        </p>

        <p className="mt-1 text-sm text-black/60">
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
