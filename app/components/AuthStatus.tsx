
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
      <div className="text-sm text-[#526B84]">
        در حال بررسی...
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-sm font-bold text-[#1B365D] sm:block">
          سلام، {user.name}
        </span>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="rounded-xl border border-[#005A9C]/40 px-4 py-2.5 text-sm font-bold text-[#005A9C] transition-all duration-300 hover:bg-[#005A9C] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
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
        className="rounded-xl border border-[#005A9C]/50 px-4 py-2.5 text-sm font-bold text-[#1B365D] transition-all duration-300 hover:border-[#005A9C] hover:bg-[#A0E0EF]/30 hover:text-[#005A9C]"
      >
        ورود
      </Link>

      <Link
        href="/register"
        className="rounded-xl bg-[#1B365D] px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#005A9C] hover:shadow-md hover:shadow-[#1B365D]/15"
      >
        ثبت‌نام
      </Link>
    </div>
  );
}
