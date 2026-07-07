import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OpenMRR · Open Startup Dashboard",
  description: "SaaS daromadlari va o'sishini shaffof kuzatuvchi platforma",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
