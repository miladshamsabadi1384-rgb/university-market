
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BottomNavigation from "../components/BottomNavigation";
import { useRouter } from "next/navigation";

type User = {
  id: number;
  name: string;
  phone: string;
};

export default function AccountPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await fetch("/api/auth/me", {
          cache: "no-store",
        });

       const data = (await response.json()) as {
  user: User | null;
};

        if (response.ok) {
          setUser(data.user ?? null);
        }
      } catch (error) {
        console.error("Auth Error:", error);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  async function handleLogout() {
    setLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setUser(null);
      router.refresh();
    } catch {
      alert("خروج از حساب انجام نشد. دوباره تلاش کن.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-white px-5 pb-28 pt-10 text-[#1B365D] md:hidden"
    >
      <div className="mx-auto w-full max-w-md">

        <Link href="/" className="mb-12 block text-center">
          <span className="text-3xl font-black text-[#005A9C]">
            بازورا
          </span>
        </Link>

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-500">
            در حال بررسی حساب کاربری...
          </div>
        ) : user ? (
          <div className="rounded-2xl border border-[#E5EDF2] p-6">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF7FB] text-2xl">
                👤
              </div>

              <div>
                <h1 className="text-lg font-black">
                  {user.name}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  حساب کاربری بازورا
                </p>
              </div>
            </div>

            <div className="space-y-4 border-t border-[#E5EDF2] py-5">
              <div>
                <p className="text-xs text-slate-400">نام و نام خانوادگی</p>
                <p className="mt-1 text-sm font-bold">{user.name}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">شماره موبایل</p>
                <p dir="ltr" className="mt-1 text-right text-sm font-bold">
                  {user.phone}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full rounded-xl border border-red-200 py-3.5 text-sm font-bold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
            >
              {loggingOut ? "در حال خروج..." : "خروج از حساب کاربری"}
            </button>
          </div>
        ) : (
          <div>
            <h1 className="text-xl font-black">
              ورود یا ثبت‌نام
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              برای استفاده از امکانات بازارچه دانشجویی بازورا وارد حساب کاربری خود شو.
            </p>

            <div className="mt-9 space-y-4">
              <Link
                href="/login"
                className="block w-full rounded-xl bg-[#005A9C] py-4 text-center text-sm font-black text-white transition hover:bg-[#1B365D]"
              >
                ورود به حساب کاربری
              </Link>

              <Link
                href="/register"
                className="block w-full rounded-xl border border-[#005A9C] py-4 text-center text-sm font-black text-[#005A9C] transition hover:bg-[#EAF7FB]"
              >
                ثبت‌نام در بازورا
              </Link>
            </div>

            <p className="mt-9 text-center text-xs leading-7 text-slate-400">
              ورود و ثبت‌نام شما به معنی پذیرش
              <span className="font-bold text-[#005A9C]">
                {" "}قوانین و مقررات
              </span>
              {" "}و
              <span className="font-bold text-[#005A9C]">
                {" "}حریم خصوصی
              </span>
              {" "}بازورا است.
            </p>
          </div>
        )}
      </div>

      <BottomNavigation />
    </main>
  );
}
