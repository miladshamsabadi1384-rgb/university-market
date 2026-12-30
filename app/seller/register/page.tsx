
"use client";

import Link from "next/link";
import { useState } from "react";

export default function SellerRegisterPage() {
  const [storeName, setStoreName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (storeName.trim().length < 2 || storeName.trim().length > 100) {
      setMessage("نام فروشگاه باید بین ۲ تا ۱۰۰ کاراکتر باشد.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/seller/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          storeName: storeName.trim(),
        }),
      });

   const data: {
  error?: string;
  message?: string;
} = await response.json();

      if (!response.ok) {
        setMessage(data.error ?? "ثبت درخواست انجام نشد.");
        return;
      }

      setSuccess(true);
      setMessage(data.message ?? "درخواست با موفقیت ثبت شد.");
      setStoreName("");
    } catch {
      setMessage("ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#F4FBFD] px-4 py-10 text-[#1B365D]"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#A0E0EF] bg-white p-6 shadow-sm sm:p-8">
        <Link href="/seller" className="text-sm font-bold text-[#005A9C]">
          ← بازگشت به بخش فروشندگان
        </Link>

        <div className="mb-8 mt-8 text-center">
          <h1 className="text-2xl font-black">ثبت درخواست فروشندگی</h1>
          <p className="mt-2 text-sm leading-7 text-[#005A9C]">
            برای ثبت درخواست، ابتدا وارد حساب کاربری خود شوید و نام فروشگاهتان را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold">
              نام فروشگاه
            </label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="مثلاً فروشگاه کتاب"
              maxLength={100}
              required
              className="w-full rounded-xl border border-[#A0E0EF] px-4 py-3 outline-none transition focus:border-[#005A9C]"
            />
          </div>

          {message && (
            <div
              role="alert"
              className={`rounded-xl p-3 text-sm leading-7 ${
                success
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#005A9C] px-5 py-3 font-bold text-white transition hover:bg-[#1B365D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "در حال ثبت درخواست..." : "ثبت درخواست فروشندگی"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#1B365D]/70">
          هنوز وارد حساب کاربری نشده‌اید؟
          <Link
            href="/login"
            className="mr-1 font-bold text-[#005A9C]"
          >
            ورود به حساب
          </Link>
        </p>
      </div>
    </main>
  );
}
