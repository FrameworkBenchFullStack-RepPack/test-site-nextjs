import { ReadonlyURLSearchParams } from "next/navigation";
import { NonOptionalFilterOptions } from "./list-utils";
import { isSortOption, SortField } from "./sort-types";

export const searchParamKeys = {
  sortOption: "sort",
  ageFrom: "age_from",
  ageTo: "age_to",
  category: "category",
  size: "size",
  page: "page_num",
} as const;

export const filterLimits = {
  age: { min: 0, max: 100 },
  category: { min: 1, max: 2_000_000 },
  size: { min: 1, max: 1_000 },
  page: { min: 1, max: 2_000_000 },
};

export const DEFAULT_FILTER: NonOptionalFilterOptions = {
  sortOption: SortField.Name,
  age: {
    from: 0,
    to: 100,
  },
  categories: [],
  size: 100,
  page: 1,
};

/**
 * Utility function used for parsing search params
 * @param value representing that search param entry
 * @param parseFunc function for parsing the given search param
 * @param fallback a default value
 * @returns T the parsed value or the fallback
 */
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

/**
 * Utility function for parsing numbers safely
 * @param value the string to parse
 * @param range a valid range for the number
 * @returns the parsed value if valid
 */
function parseNum({
  value,
  range,
}: {
  value: string;
  range?: { min: number; max: number };
}): number | undefined {
  const num = Number.parseInt(value);

  if (
    !Number.isSafeInteger(num) ||
    (range && (num < range.min || num > range.max))
  )
    return;

  return num;
}

/**
 * Utility function that converts ReadonlyURLSearchParams
 * to Record<string, string | string[]> and parses them using parseListFilter
 * @param searchParams ReadonlyURLSearchParams to parse
 * @param defaultListSize initial list size parameter to use as fallback
 * @returns NonOptionalFilterOptions with the parsed options
 */
export function parseSearchParams(
  searchParams: ReadonlyURLSearchParams,
  defaultListSize?: number,
): NonOptionalFilterOptions {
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

  return parseListFilter(params, defaultListSize);
}

/**
 * Function to parse the URL search params
 * @param searchParams search params to parse
 * @param defaultSize initial list size parameter to use as fallback
 * @returns NonOptionalFilterOptions with the parsed options
 */
export function parseListFilter(
  searchParams: Record<string, string | string[] | undefined>,
  defaultSize: number = DEFAULT_FILTER.size,
): NonOptionalFilterOptions {
  const sortOption = parseSearchParam({
    value: searchParams[searchParamKeys.sortOption],
    fallback: DEFAULT_FILTER.sortOption,
    parseFunc: (val) =>
      typeof val === "string" && isSortOption(val) ? val : undefined,
  });

  const parseAge = (value: string | string[]) => {
    if (typeof value !== "string") return;
    return parseNum({ value, range: filterLimits.age });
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
        .map((category) =>
          parseNum({ value: category, range: filterLimits.category }),
        )
        .filter((category) => category !== undefined);
    },
  });

  const size = parseSearchParam({
    value: searchParams[searchParamKeys.size],
    fallback: defaultSize,
    parseFunc: (value) => {
      if (typeof value !== "string") return;
      return parseNum({ value, range: filterLimits.size });
    },
  });

  const page = parseSearchParam({
    value: searchParams[searchParamKeys.page],
    fallback: DEFAULT_FILTER.page,
    parseFunc: (value) => {
      if (typeof value !== "string") return;
      return parseNum({ value, range: filterLimits.page });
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
