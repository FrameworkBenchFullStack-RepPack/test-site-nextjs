import { Suspense } from "react";
import { getCategories } from "@/utils/list/list-utils";
import { parseListFilter } from "@/utils/list/search-param-utils";
import ListShell from "./ListShell.client";
import ListTable from "./ListTable";

import s from "./List.module.css";

interface ListSectionProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  sticky: boolean;
}

export default async function ListSection({
  searchParams,
  sticky,
}: ListSectionProps) {
  const [categories, filter] = await Promise.all([
    getCategories(),
    (async () => parseListFilter(await searchParams))(),
  ]);
  const filterKey = JSON.stringify(filter);
  console.log("Filter Key: ", filterKey);

  return (
    <div id={`list`} className={`${s.list} ${sticky ? s.sticky : ""}`}>
      <div className={`controls  ${s.controls}`}>
        <ListShell categories={categories} filter={filter} />
      </div>
      <div className={`data ${s.data}`}>
        <Suspense key={filterKey} fallback={<p>Loading rows...</p>}>
          <ListTable filter={filter} />
        </Suspense>
      </div>
    </div>
  );
}
