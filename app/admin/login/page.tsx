
"use client";

import Link from "next/link";
import { useState } from "react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#F4FBFD] px-4 py-10 text-[#1B365D]"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#A0E0EF] bg-white p-6 shadow-sm sm:p-8">
        <Link href="/" className="text-sm font-bold text-[#005A9C]">
          ← بازگشت به صفحه اصلی
        </Link>

        <div className="mb-8 mt-8 text-center">
          <h1 className="text-2xl font-black">ورود مدیران بازورا</h1>
          <p className="mt-2 text-sm text-[#005A9C]">
            برای ورود به پنل مدیریت، اطلاعات حساب خود را وارد کنید.
          </p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold">
              نام کاربری
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="نام کاربری مدیر"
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
              autoComplete="current-password"
              placeholder="رمز عبور مدیر"
              className="w-full rounded-xl border border-[#A0E0EF] px-4 py-3 outline-none transition focus:border-[#005A9C]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1B365D] px-5 py-3 font-bold text-white transition hover:bg-[#005A9C]"
          >
            ورود به پنل مدیریت
          </button>
        </form>
      </div>
    </main>
  );
}
