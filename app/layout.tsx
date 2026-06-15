import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sterling 投资复盘 — 交易日志与市场洞察",
  description:
    "记录每一笔交易的逻辑与反思。加密资产、美股、宏观 — 用复盘驱动成长。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen bg-tv-bg text-tv-text antialiased">
        {children}
      </body>
    </html>
  );
}
