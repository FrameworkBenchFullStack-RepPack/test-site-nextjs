import { getCategories } from "@/utils/list/list-utils";
import { parseListFilter } from "@/utils/list/search-param-utils";
import ListShell from "./ListShell";
import ListTable from "./ListTable";

import s from "./List.module.css";

interface ListSectionProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  sticky: boolean;
  initialListSize?: number;
}

export default async function ListSection({
  searchParams,
  sticky,
  initialListSize,
}: ListSectionProps) {
  const [categories, filter] = await Promise.all([
    getCategories(),
    (async () => parseListFilter(await searchParams, initialListSize))(),
  ]);

  return (
    <div id="list" className={`${s.list} ${sticky ? s.sticky : ""}`}>
      <div className={`controls  ${s.controls}`}>
        <ListShell
          categories={categories}
          defaultListSize={initialListSize}
        />
      </div>
      <div id="list-data" className={`data ${s.data}`}>
        <ListTable filter={filter} />
      </div>
    </div>
  );
}
