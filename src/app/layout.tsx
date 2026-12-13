import type { Metadata } from "next";
import "./globals.css";
import estedadFont from "@/constants/localFont";
import Header from "@/components/layouts/root/Header";
import Footer from "@/components/layouts/root/Footer";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import ReactQueryProvider from "../providers/ReactQueryProvider";
import BranchProvider from "@/contexts/BranchContext";
import OfflineBanner from "@/components/common/OfflineBanner";
import { getSiteAssetUrl, metadataBase } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase,
  title: {
    template: "%s | ترخینه",
    default: "ترخینه | رستوران‌های زنجیره‌ای",
  },
  description: "رستوران‌های زنجیره‌ای ترخینه؛ سفارش آنلاین غذا و مشاهده شعب.",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "ترخینه",
    title: "ترخینه | رستوران‌های زنجیره‌ای",
    description: "رستوران‌های زنجیره‌ای ترخینه؛ سفارش آنلاین غذا و مشاهده شعب.",
    images: [
      {
        url: getSiteAssetUrl("/images/hero/hero-1.png"),
        alt: "ترخینه | رستوران‌های زنجیره‌ای",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn("antialiased", estedadFont.variable, "font-sans")}
    >
      <body className="min-h-dvh flex flex-col">
        <ReactQueryProvider>
          <BranchProvider>
            <OfflineBanner />
            <Header />
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
            <Toaster
              richColors
              position="top-center"
              toastOptions={{
                className: "font-sans",
              }}
            />
          </BranchProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
