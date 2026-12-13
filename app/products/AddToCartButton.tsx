
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddToCartButton({
  productTitle,
}: {
  productTitle: string;
}) {
  const [showPopup, setShowPopup] = useState(false);
  const router = useRouter();

  function handleAddToCart() {
  const savedCart = localStorage.getItem("university-market-cart");

  const cart = savedCart ? JSON.parse(savedCart) : [];

  cart.push(productTitle);

  localStorage.setItem(
    "university-market-cart",
    JSON.stringify(cart)
  );

  console.log("سبد بعد از ذخیره:", localStorage.getItem("university-market-cart"));

  window.dispatchEvent(new Event("cartUpdated"));
  setShowPopup(true);
}
  return (
    <>
      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-8 w-full rounded-xl bg-[#171717] py-4 font-black text-white transition hover:bg-[#B38B48]"
      >
        افزودن به سبد خرید
      </button>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div
            dir="rtl"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
                ✓
              </div>

              <h2 className="text-xl font-black text-[#171717]">
                محصول اضافه شد!
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                {productTitle} با موفقیت به سبد خرید شما اضافه شد.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
               onClick={() => {
  window.location.href = "/?openCart=1";
}}
                className="w-full rounded-xl bg-[#171717] py-4 font-bold text-white transition hover:bg-[#B38B48]"
              >
                رفتن به سبد خرید
              </button>

              <button
                type="button"
                onClick={() => {
  window.location.href = "/";
}}
                className="w-full rounded-xl border border-[#B38B48] py-4 font-bold text-[#B38B48] transition hover:bg-[#B38B48] hover:text-white"
              >
                ادامه خرید
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
