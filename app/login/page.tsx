
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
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
setSuccessMessage("با موفقیت وارد حساب کاربری شدی!");

setTimeout(() => {
  router.push("/account");
  router.refresh();
}, 1800);
    } catch {
      setMessage("ارتباط با سرور برقرار نشد. دوباره تلاش کن.");
    } finally {
      setLoading(false);
    }
  }

 return (
  <main
    dir="rtl"
    className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4FBFD] px-4 py-12"
  >
    {successMessage && (
      <div className="fixed bottom-6 left-1/2 z-[200] w-[calc(100%-32px)] max-w-sm -translate-x-1/2">
        <div className="flex items-center gap-3 rounded-2xl bg-[#1B365D] px-5 py-4 text-sm font-bold text-white shadow-2xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-400/20 text-lg text-green-300">
            ✓
          </span>
          <span>{successMessage}</span>
        </div>
      </div>
    )}
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#60C1E5]/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#005A9C]/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-8 block text-center text-2xl font-black text-[#1B365D] transition hover:text-[#005A9C]"
        >
          بازارچه <span className="text-[#005A9C]">دانشگاه</span>
        </Link>

        <div className="rounded-3xl border border-[#A0E0EF] bg-white p-7 shadow-xl shadow-[#1B365D]/5 sm:p-9">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#60C1E5]/40 bg-[#A0E0EF]/30 text-3xl">
              👋
            </div>

            <h1 className="text-2xl font-black text-[#1B365D]">
              ورود به حساب کاربری
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#526B84]">
              خوش برگشتی! وارد بازارچه دانشجویی شو.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-[#1B365D]">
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
                className="w-full rounded-xl border border-[#A0E0EF] bg-[#F4FBFD] px-4 py-3.5 text-sm text-[#1B365D] outline-none transition placeholder:text-[#8AA3B8] focus:border-[#005A9C] focus:bg-white focus:ring-2 focus:ring-[#60C1E5]/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#1B365D]">
                رمز عبور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="رمز عبور خود را وارد کن"
                required
                maxLength={128}
                className="w-full rounded-xl border border-[#A0E0EF] bg-[#F4FBFD] px-4 py-3.5 text-sm text-[#1B365D] outline-none transition placeholder:text-[#8AA3B8] focus:border-[#005A9C] focus:bg-white focus:ring-2 focus:ring-[#60C1E5]/30"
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
              className="w-full rounded-xl bg-[#1B365D] py-4 font-black text-white transition-all duration-300 hover:bg-[#005A9C] hover:shadow-lg hover:shadow-[#1B365D]/15 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "در حال ورود..." : "ورود به حساب"}
            </button>
          </form>

          <div className="my-7 border-t border-[#A0E0EF]" />

          <p className="text-center text-sm text-[#526B84]">
            هنوز حساب کاربری نداری؟{" "}
            <Link
              href="/register"
              className="font-black text-[#005A9C] transition hover:text-[#1B365D]"
            >
              ثبت‌نام کن
            </Link>
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-[#526B84] transition hover:text-[#005A9C]"
          >
            ← بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </main>
  );
}
