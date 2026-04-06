import { Suspense } from "react";
import { getCategories } from "@/utils/list/list-utils";
import { parseListFilter } from "@/utils/list/search-param-utils";
import ListShell from "./ListShell";
import ListTable from "./ListTable";

import s from "./List.module.css";

interface ListSectionProps {
  pathname: string;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  sticky: boolean;
  initialListSize?: number;
}

export default async function ListSection({
  pathname,
  searchParams,
  sticky,
  initialListSize,
}: ListSectionProps) {
  const [categories, filter] = await Promise.all([
    getCategories(),
    (async () => parseListFilter(await searchParams, initialListSize))(),
  ]);
  const filterKey = JSON.stringify(filter);

  return (
    <div id="list" className={`${s.list} ${sticky ? s.sticky : ""}`}>
      <div className={`controls  ${s.controls}`}>
        <ListShell
          key={filterKey}
          categories={categories}
          filter={filter}
          pathname={pathname}
        />
      </div>
      <div id="list-data" className={`data ${s.data}`}>
        <Suspense key={filterKey} fallback={null}>
          <ListTable filter={filter} />
        </Suspense>
      </div>
    </div>
  );
}
