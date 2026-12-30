
"use client";

import Link from "next/link";
import { useState } from "react";

export default function SellerLoginPage() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#F4FBFD] px-4 py-10 text-[#1B365D]"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#A0E0EF] bg-white p-6 shadow-sm sm:p-8">
        <Link href="/seller" className="text-sm font-bold text-[#005A9C]">
          ← بازگشت به بخش فروشندگان
        </Link>

        <div className="mb-8 mt-8 text-center">
          <h1 className="text-2xl font-black">ورود فروشندگان</h1>
          <p className="mt-2 text-sm text-[#005A9C]">
            برای ورود به پنل فروشگاه خود اطلاعات را وارد کنید.
          </p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold">
              شماره موبایل
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09123456789"
              maxLength={11}
              className="w-full rounded-xl border border-[#A0E0EF] px-4 py-3 outline-none transition focus:border-[#005A9C]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">
              رمز عبور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="رمز عبور خود را وارد کنید"
              className="w-full rounded-xl border border-[#A0E0EF] px-4 py-3 outline-none transition focus:border-[#005A9C]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#005A9C] px-5 py-3 font-bold text-white transition hover:bg-[#1B365D]"
          >
            ورود به پنل
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#1B365D]/70">
          هنوز حساب فروشندگی ندارید؟
          <Link
            href="/seller/register"
            className="mr-1 font-bold text-[#005A9C]"
          >
            ثبت‌نام کنید
          </Link>
        </p>
      </div>
    </main>
  );
}
