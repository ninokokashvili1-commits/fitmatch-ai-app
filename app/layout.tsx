import type { Metadata } from "next";
import { Noto_Sans_Georgian } from "next/font/google";
import "./globals.css";

const georgianFont = Noto_Sans_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FitMatch AI — ვირტუალური მორგება და AI სტილისტი",
  description: "აგენტოვანი AI პლატფორმა ტანსაცმლის ვირტუალური მორგებისა და პერსონალური სტილის შერჩევისთვის",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ka">
      <body className={`${georgianFont.className} bg-slate-950 text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
