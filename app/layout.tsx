
import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
export const dynamic = "force-dynamic";
const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "بازارچه دانشگاه | دانشگاه صنعتی بیرجند",
  description:
    "بازارچه اختصاصی دانشجویان و اعضای هیئت علمی دانشگاه صنعتی بیرجند",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
