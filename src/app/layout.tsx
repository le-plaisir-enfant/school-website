import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { Footer, Header } from "@/components/site";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "École Le Plaisir d’enfant",
  description: "Nurturing every child’s potential through quality early childhood and primary education in Kigali, Rwanda.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="font-sans text-[15px] leading-[18px]">
        <LangProvider>
          <div className="relative flex min-h-screen flex-col">
            <Suspense>
              <Header />
            </Suspense>
            <main className="flex-1">{children}</main>
            <Suspense>
              <Footer />
            </Suspense>
          </div>
        </LangProvider>
      </body>
    </html>
  );
}
