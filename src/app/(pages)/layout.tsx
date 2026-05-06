import Header from "@/components/header/Header";
import s from "./layout.module.css";
import { cacheLife } from "next/cache";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className={`page-width ${s.main}`}>{children}</main>
    </>
  );
}
