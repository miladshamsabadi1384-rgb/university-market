
"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setSuccess(false);

    if (password.length < 8) {
      setMessage("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          password,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setMessage(data.error || "ثبت‌نام انجام نشد.");
        return;
      }

      setSuccess(true);
      setMessage("ثبت‌نام با موفقیت انجام شد. حالا می‌تونی وارد حساب بشی.");
      setName("");
      setPhone("");
      setPassword("");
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
              🛍️
            </div>

            <h1 className="text-2xl font-black text-[#171717]">
              ساخت حساب کاربری
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#777]">
              به بازارچه دانشجویی خوش اومدی!
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-[#333]">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً علی رضایی"
                required
                maxLength={60}
                className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#B38B48] focus:bg-white focus:ring-2 focus:ring-[#B38B48]/10"
              />
            </div>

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
                placeholder="حداقل ۸ کاراکتر"
                required
                minLength={8}
                maxLength={128}
                className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-[#B38B48] focus:bg-white focus:ring-2 focus:ring-[#B38B48]/10"
              />
            </div>

            {message && (
              <div
                role="alert"
                className={`rounded-xl border p-3 text-sm leading-6 ${
                  success
                    ? "border-green-100 bg-green-50 text-green-700"
                    : "border-red-100 bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#171717] py-4 font-black text-white transition hover:bg-[#B38B48] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "در حال ثبت‌نام..." : "ساخت حساب کاربری"}
            </button>
          </form>

          <div className="my-7 border-t border-[#EAEAEA]" />

          <p className="text-center text-sm text-[#777]">
            قبلاً حساب ساختی؟{" "}
            <Link
              href="/login"
              className="font-black text-[#B38B48] transition hover:text-[#171717]"
            >
              وارد شو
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
