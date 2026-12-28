
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone: phone.trim(), password }),
      });

      const data = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setMessage(data.error || "ورود انجام نشد.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setMessage("ارتباط با سرور برقرار نشد. دوباره تلاش کن.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F7F5F1] px-4 py-12"
    >
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#B38B48]/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#B38B48]/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-8 block text-center text-2xl font-black text-[#171717]"
        >
          بازارچه <span className="text-[#B38B48]">دانشگاه</span>
        </Link>

        <div className="rounded-3xl border border-[#EAEAEA] bg-white p-7 shadow-xl shadow-black/5 sm:p-9">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B38B48]/20 bg-[#F7F5F1] text-3xl">
              👋
            </div>

            <h1 className="text-2xl font-black text-[#171717]">
              ورود به حساب کاربری
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#777]">
              خوش برگشتی! وارد بازارچه دانشجویی شو.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-[#333]">
                شماره موبایل
              </label>
              <input
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09123456789"
                required
                maxLength={11}
                className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#B38B48] focus:bg-white focus:ring-2 focus:ring-[#B38B48]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#333]">
                رمز عبور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="رمز عبور خود را وارد کن"
                required
                maxLength={128}
                className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#B38B48] focus:bg-white focus:ring-2 focus:ring-[#B38B48]/10"
              />
            </div>

            {message && (
              <div
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm leading-6 text-red-700"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#171717] py-4 font-black text-white transition hover:bg-[#B38B48] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "در حال ورود..." : "ورود به حساب"}
            </button>
          </form>

          <div className="my-7 border-t border-[#EAEAEA]" />

          <p className="text-center text-sm text-[#777]">
            هنوز حساب کاربری نداری؟{" "}
            <Link
              href="/register"
              className="font-black text-[#B38B48] transition hover:text-[#171717]"
            >
              ثبت‌نام کن
            </Link>
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-[#888] transition hover:text-[#B38B48]"
          >
            ← بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </main>
  );
}
