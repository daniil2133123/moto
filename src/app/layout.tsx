import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "МотоМастер | Ремонт мопедов на Крымской 65",
  description: "Честный ремонт мопедов без переплат. Двигатель, ходовая, электрика. Работаю сам, гарантия на работы. Диагностика бесплатно.",
  keywords: ["ремонт мопедов", "ремонт скутеров", "ремонт мопедов Симферополь", "Крымская 65"],
  openGraph: {
    title: "МотоМастер | Ремонт мопедов",
    description: "Честный ремонт без переплат. Работаю сам, гарантия на работы. Смотри цены и записывайся!",
    type: "website",
    locale: "ru_RU",
    // Сюда можно добавить ссылку на картинку (превью), если она есть в public. 
    // Например: images: ["https://твой-сайт.vercel.app/garage.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
