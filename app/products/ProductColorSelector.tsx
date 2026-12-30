
"use client";

import { useState } from "react";

const colors = [
  { name: "سرمه‌ای", value: "#1B365D" },
  { name: "آبی", value: "#005A9C" },
  { name: "سفید", value: "#FFFFFF" },
  { name: "مشکی", value: "#171717" },
  { name: "فیروزه‌ای", value: "#60C1E5" },
];

export default function ProductColorSelector({
  onChange,
}: {
  onChange: (color: string) => void;
}) {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  function selectColor(color: (typeof colors)[number]) {
    setSelectedColor(color);
    onChange(color.name);
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#A0E0EF]/70 p-4">
      <p className="text-sm font-black text-[#1B365D]">
        انتخاب رنگ:
        <span className="mr-2 font-medium text-[#005A9C]">
          {selectedColor.name}
        </span>
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            type="button"
            title={color.name}
            aria-label={`انتخاب رنگ ${color.name}`}
            aria-pressed={selectedColor.name === color.name}
            onClick={() => selectColor(color)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${
              selectedColor.name === color.name
                ? "border-[#005A9C] ring-2 ring-[#60C1E5] ring-offset-2"
                : "border-slate-200 hover:scale-110"
            }`}
          >
            <span
              className="h-7 w-7 rounded-full"
              style={{ backgroundColor: color.value }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
