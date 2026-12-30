"use client";

import { useState } from "react";
import ProductColorSelector from "./ProductColorSelector";
import AddToCartButton from "./AddToCartButton";

export default function ProductPurchaseOptions({
  productTitle,
}: {
  productTitle: string;
}) {
  const [selectedColor, setSelectedColor] = useState("سرمه‌ای");

  return (
    <div>
      <ProductColorSelector
        onChange={(color) => setSelectedColor(color)}
      />

      <AddToCartButton
        productTitle={productTitle}
        selectedColor={selectedColor}
      />
    </div>
  );
}