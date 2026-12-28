
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type User = {
  id: number;
  name: string;
  phone: string;
};

export default function AuthStatus() {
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

        if (!response.ok) {
          throw new Error("Auth check failed");
        }

        setUser(data.user);
      } catch (error) {
        console.error("Auth Status Error:", error);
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
    } catch (error) {
      console.error("Logout Error:", error);
      alert("خروج از حساب انجام نشد. دوباره تلاش کن.");
    } finally {
      setLoggingOut(false);
    }
  }

  if (loading) {
    return (
      <div className="text-sm text-gray-400">
        در حال بررسی...
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-sm font-bold text-[#171717] sm:block">
          سلام، {user.name}
        </span>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="rounded-xl border border-[#B38B48]/40 px-4 py-2.5 text-sm font-bold text-[#B38B48] transition hover:bg-[#B38B48] hover:text-white disabled:opacity-50"
        >
          {loggingOut ? "در حال خروج..." : "خروج"}
        </button>
      </div>
    );
  }

 return (
  <div className="flex items-center gap-2">
    <Link
      href="/login"
      className="rounded-xl border border-[#B38B48]/50 px-4 py-2.5 text-sm font-bold text-[#171717] transition hover:bg-[#F7F5F1]"
    >
      ورود
    </Link>

    <Link
      href="/register"
      className="rounded-xl bg-[#B38B48] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#98733B]"
    >
      ثبت‌نام
    </Link>
  </div>
);
}
