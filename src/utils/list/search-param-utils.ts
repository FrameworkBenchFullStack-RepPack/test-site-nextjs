import { ReadonlyURLSearchParams } from "next/navigation";
import { FilterOptions } from "./list-utils";
import { isSortOption, SortField } from "./sort-types";

export const searchParamKeys = {
  sortOption: "sort-option",
  ageFrom: "age-from",
  ageTo: "age-to",
  category: "category",
  size: "size",
  page: "page",
} as const;

const DEFAULT_FILTER: FilterOptions = {
  sortOption: SortField.Name,
  age: {
    from: 0,
    to: 100,
  },
  categories: [],
  size: 100,
  page: 1,
};

function parseSearchParam<T>({
  value,
  parseFunc,
  fallback,
}: {
  value: string | string[] | undefined;
  parseFunc: (value: string | string[]) => T | undefined;
  fallback: T;
}): T {
  if (value === undefined) return fallback;

  return parseFunc(value) ?? fallback;
}

function parseNum({
  value,
  min,
}: {
  value: string;
  min?: number;
}): number | undefined {
  const num = Number.parseInt(value);
  if (!Number.isSafeInteger(num)) return;
  return min !== undefined ? Math.max(min, num) : num;
}

export function parseSearchParams(searchParams: ReadonlyURLSearchParams) {
  const params: Record<string, string | string[]> = {};

  for (const [key, value] of searchParams.entries()) {
    const existing = params[key];

    if (existing === undefined) {
      params[key] = value;
    } else if (Array.isArray(existing)) {
      existing.push(value);
    } else {
      params[key] = [existing, value];
    }
  }

  return parseListFilter(params);
}

export function parseListFilter(
  searchParams: Record<string, string | string[] | undefined>,
  defaultSize: number = DEFAULT_FILTER.size,
): FilterOptions {
  const sortOption = parseSearchParam({
    value: searchParams[searchParamKeys.sortOption],
    fallback: DEFAULT_FILTER.sortOption,
    parseFunc: (val) =>
      typeof val === "string" && isSortOption(val) ? val : undefined,
  });

  const parseAge = (value: string | string[]) => {
    if (typeof value !== "string") return;
    return parseNum({ value, min: 0 });
  };

  const ageFrom = parseSearchParam({
    value: searchParams[searchParamKeys.ageFrom],
    fallback: DEFAULT_FILTER.age.from,
    parseFunc: parseAge,
  });

  const ageTo = parseSearchParam({
    value: searchParams[searchParamKeys.ageTo],
    fallback: DEFAULT_FILTER.age.to,
    parseFunc: parseAge,
  });

  const categories = parseSearchParam({
    value: searchParams[searchParamKeys.category],
    fallback: DEFAULT_FILTER.categories,
    parseFunc: (val) => {
      const categories = Array.isArray(val) ? val : [val];

      return categories
        .map((category) => parseNum({ value: category }))
        .filter((category) => category !== undefined);
    },
  });

  const size = parseSearchParam({
    value: searchParams[searchParamKeys.size],
    fallback: defaultSize,
    parseFunc: (value) => {
      if (typeof value !== "string") return;
      return parseNum({ value });
    },
  });

  const page = parseSearchParam({
    value: searchParams[searchParamKeys.page],
    fallback: DEFAULT_FILTER.page,
    parseFunc: (value) => {
      if (typeof value !== "string") return;
      return parseNum({ value });
    },
  });

  return {
    sortOption,
    age: {
      from: ageFrom,
      to: ageTo,
    },
    categories,
    size,
    page,
  };
}
