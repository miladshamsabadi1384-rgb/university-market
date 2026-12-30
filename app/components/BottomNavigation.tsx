
"use client";

import { usePathname, useRouter } from "next/navigation";

const items = [
  { href: "/", icon: "⌂", label: "خانه" },
  { href: "/categories", icon: "▦", label: "دسته‌بندی‌ها" },
  { href: "/cart", icon: "🛒", label: "سبد خرید" },
  { href: "/favorites", icon: "♥", label: "علاقه‌مندی" },
  { href: "/account", icon: "♙", label: "حساب من" },
];

export default function BottomNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  function navigate(href: string, element: HTMLElement) {
    if (pathname === href) return;

    const rect = element.getBoundingClientRect();

    document.documentElement.style.setProperty(
      "--nav-circle-x",
      `${rect.left + rect.width / 2}px`
    );

    document.documentElement.style.setProperty(
      "--nav-circle-y",
      `${rect.top + rect.height / 2}px`
    );

    if (document.startViewTransition) {
      document.startViewTransition(() => {
        router.push(href);
      });
    } else {
      router.push(href);
    }
  }

  return (
    <nav className="fixed bottom-2.5 left-4 right-4 z-[100] rounded-[24px] border border-[#CCD5AE] bg-[#FEFAE0]/95 px-2 py-1.5 shadow-[0_6px_25px_rgba(0,0,0,0.12)] backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-5 items-center justify-items-center">
        {items.map((item) => {
          const active = pathname === item.href;

          return (
            <button
              key={item.href}
              type="button"
              aria-label={item.label}
              title={item.label}
              onClick={(event) =>
                navigate(item.href, event.currentTarget)
              }
              className="flex h-10 w-10 items-center justify-center p-0"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl leading-none transition-all duration-300 ${
                  active
                    ? "bg-[#CCD5AE] text-black shadow-sm"
                    : "text-black/60 hover:bg-[#E9EDC9] hover:text-black"
                }`}
              >
                {item.icon}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
