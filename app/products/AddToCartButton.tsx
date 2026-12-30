
"use client";

import { useState } from "react";
export default function AddToCartButton({
  productTitle,
  selectedColor,
}: {
  productTitle: string;
  selectedColor: string;
}) {
  const [showPopup, setShowPopup] = useState(false);

  function handleAddToCart() {
    const savedCart = localStorage.getItem("university-market-cart");
    const cart = savedCart ? JSON.parse(savedCart) : [];

    cart.push({
  title: productTitle,
  color: selectedColor,
});

    localStorage.setItem(
      "university-market-cart",
      JSON.stringify(cart)
    );

    window.dispatchEvent(new Event("cartUpdated"));
    setShowPopup(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-8 w-full rounded-xl bg-[#1B365D] py-4 font-black text-white transition-all duration-300 hover:bg-[#005A9C] hover:shadow-lg hover:shadow-[#1B365D]/20 active:scale-[0.98]"
      >
        افزودن به سبد خرید
      </button>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B365D]/60 p-4 backdrop-blur-sm">
          <div
            dir="rtl"
            className="w-full max-w-md rounded-2xl border border-[#A0E0EF] bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#A0E0EF]/40 text-3xl font-black text-[#005A9C]">
                ✓
              </div>

              <h2 className="text-xl font-black text-[#1B365D]">
                محصول اضافه شد!
              </h2>

              <p className="mt-3 text-sm text-[#526B84]">
                {productTitle} با رنگ {selectedColor} با موفقیت به سبد خرید شما اضافه شد.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
               onClick={() => {
  if (window.matchMedia("(max-width: 767px)").matches) {
    window.location.href = "/cart";
  } else {
    window.location.href = "/?openCart=1";
  }
}}
                className="w-full rounded-xl bg-[#1B365D] py-4 font-bold text-white transition-all duration-300 hover:bg-[#005A9C] hover:shadow-md"
              >
                رفتن به سبد خرید
              </button>

              <button
                type="button"
                onClick={() => {
                  window.location.href = "/";
                }}
                className="w-full rounded-xl border border-[#005A9C] py-4 font-bold text-[#005A9C] transition-all duration-300 hover:bg-[#A0E0EF]/40 hover:border-[#1B365D] hover:text-[#1B365D]"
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
