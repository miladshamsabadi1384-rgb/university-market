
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
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-700">
          سلام، {user.name}
        </span>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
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
        className="rounded-xl px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
      >
        ورود
      </Link>

      <Link
        href="/register"
        className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-orange-600"
      >
        ثبت‌نام
      </Link>
    </div>
  );
}
