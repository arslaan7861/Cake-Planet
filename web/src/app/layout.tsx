import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import QueryProvider from "@/providers/QueryProvider";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cake Planet — Fresh Cakes & Same-Day Gift Delivery",
  description:
    "Order fresh custom cakes, pastries, and birthday gifts with chilled same-day and midnight delivery across cities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(playfair.variable, plusJakarta.variable, "font-sans")} suppressHydrationWarning>
      <body className="min-h-screen bg-[#FDF9F1] text-[#2A1E17] antialiased selection:bg-[#B8324F]/20 selection:text-[#971739]">
        <QueryProvider>
          {children}
          <Toaster richColors position="top-right" />
        </QueryProvider>
      </body>
    </html>
  );
}
