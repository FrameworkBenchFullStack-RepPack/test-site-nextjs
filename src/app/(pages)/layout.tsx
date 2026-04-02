import Header from "@/components/header/Header";
import s from "./layout.module.css";
import { cacheLife } from "next/cache";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  "use cache";
  cacheLife({ revalidate: 3600 });
  return (
    <>
      <Header />
      <main className={`page-width ${s.main}`}>{children}</main>
    </>
  );
}
