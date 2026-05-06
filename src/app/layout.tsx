import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/footer/Footer";
import { cacheLife } from "next/cache";

export const metadata: Metadata = {
  title: "Test site",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="en">
        <body>
          {children}
          <Footer />
        </body>
      </html>
    </>
  );
}
