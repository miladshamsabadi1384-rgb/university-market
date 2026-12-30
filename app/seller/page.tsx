
import Link from "next/link";

export default function SellerPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F4FBFD] text-[#1B365D]"
    >
      <header className="border-b border-[#A0E0EF] bg-white px-4 py-5">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="text-sm font-bold text-[#005A9C]">
            ← بازگشت به صفحه اصلی
          </Link>

          <h1 className="mt-4 text-2xl font-black sm:text-3xl">
            پنل فروشندگان بازورا
          </h1>

          <p className="mt-2 text-sm text-[#005A9C]">
            مدیریت فروشگاه و فعالیت‌های فروشندگی در بازارچه دانشجویی
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-black sm:text-3xl">
            به خانواده فروشندگان بازورا بپیوندید
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#1B365D]/70">
            برای شروع فعالیت یا مدیریت فروشگاه خود، یکی از گزینه‌های زیر را انتخاب کنید.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#A0E0EF] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-black">ورود فروشندگان</h3>

            <p className="mt-3 min-h-14 text-sm leading-7 text-[#1B365D]/70">
              اگر قبلاً حساب فروشندگی ساخته‌اید، وارد پنل فروشگاه خود شوید.
            </p>

            <Link
              href="/seller/login"
              className="mt-6 block rounded-xl bg-[#005A9C] px-5 py-3 text-center font-bold text-white transition hover:bg-[#1B365D]"
            >
              ورود به حساب
            </Link>
          </div>

          <div className="rounded-2xl border border-[#A0E0EF] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-black">ثبت‌نام فروشندگان</h3>

            <p className="mt-3 min-h-14 text-sm leading-7 text-[#1B365D]/70">
              اگر هنوز فروشگاه ندارید، درخواست خود را برای عضویت در بازورا ثبت کنید.
            </p>

            <Link
              href="/seller/register"
              className="mt-6 block rounded-xl border-2 border-[#005A9C] px-5 py-3 text-center font-bold text-[#005A9C] transition hover:bg-[#A0E0EF]/30"
            >
              ثبت‌نام فروشنده
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
