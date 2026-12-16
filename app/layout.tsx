import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";


export const metadata: Metadata = {
  title: "واسطه‌گاه | بانکداری هوشمند، زندگی ساده‌تر",
  description:
    "با واسطه‌گاه، پرداخت‌ها و امور مالی روزمره‌تان را ساده، امن و هوشمند مدیریت کنید.",
};

const bakh = localFont({
  src: [
    {
      path: "./fonts/YekanBakhFaNum-VF.woff",
    },
  ],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${bakh.className} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#f3f2f0] text-[#17191a]">{children}</body>
    </html>
  );
}
