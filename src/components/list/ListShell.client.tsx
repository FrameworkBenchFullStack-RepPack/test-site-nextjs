"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  useRouter,
  usePathname,
  useSearchParams,
  ReadonlyURLSearchParams,
} from "next/navigation";

import { fieldLabels, isSortOption } from "@/utils/list/sort-types";
import type { Category, OptionalFilterOptions } from "@/utils/list/list-utils";
import {
  DEFAULT_FILTER,
  parseSearchParams,
  searchParamKeys,
} from "@/utils/list/search-param-utils";

interface ListShellProps {
  categories: Category[];
  defaultListSize?: number;
}

/**
 * Preprocess filter
 * Fills out categories if empty as an empty categories list is interpreted as all selected
 * @param filter The filter to process
 * @param allCategories A list of all categories
 * @returns FilterOptions object that is processed
 */
function preprocessFilter(
  searchParams: ReadonlyURLSearchParams,
  allCategories: Category[],
  defaultListSize?: number,
) {
  const parsedFilter = parseSearchParams(searchParams, defaultListSize);

  return parsedFilter.categories.length === 0
    ? { ...parsedFilter, categories: allCategories.map((cat) => cat.id) }
    : parsedFilter;
}

export default function ListShell({
  categories,
  defaultListSize,
}: ListShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const timeoutRef = useRef<number | NodeJS.Timeout | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Empty categories list is interpreted as all selected
  const [draftFilter, setDraftFilter] = useState<OptionalFilterOptions>(
    preprocessFilter(searchParams, categories, defaultListSize),
  );

  // Update filter if prop changes
  useEffect(() => {
    setDraftFilter(preprocessFilter(searchParams, categories, defaultListSize));
  }, [defaultListSize, categories, searchParams]);

  /**
   * Function to submit the current filter and fetch corresponding results
   */
  const submitFilter = () => {
    const params = new URLSearchParams();

    // Check if all categories are selected
    const selectedCategories = new Set(draftFilter.categories);
    const allCategoriesSelected =
      categories.length > 0 && selectedCategories.size === categories.length;

    params.set(searchParamKeys.sortOption, draftFilter.sortOption);
    params.set(
      searchParamKeys.ageFrom,
      String(draftFilter.age.from ?? DEFAULT_FILTER.age.from),
    );
    params.set(
      searchParamKeys.ageTo,
      String(draftFilter.age.to ?? DEFAULT_FILTER.age.to),
    );
    params.set(
      searchParamKeys.size,
      String(draftFilter.size ?? DEFAULT_FILTER.size),
    );
    params.set(
      searchParamKeys.page,
      String(draftFilter.page ?? DEFAULT_FILTER.page),
    );

    if (!allCategoriesSelected) {
      for (const categoryId of draftFilter.categories) {
        params.append(searchParamKeys.category, String(categoryId));
      }
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
    router.refresh();
  };

  const clearTimeoutRef = useCallback(() => {
    /** Clear timeout helper */
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  }, []);

  /** Set timeout helper */
  const setTimeoutRef = useCallback(
    (time: number) => {
      clearTimeoutRef();
      timeoutRef.current = setTimeout(() => {
        formRef.current?.requestSubmit();
      }, time);
    },
    [clearTimeoutRef],
  );

  /**
   * Clear timeout on unmount
   */
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    /** Handle form change by automatically submitting */
    const handleFormChange = () => {
      setTimeoutRef(300);
    };

    /** Handle form input by automatically submitting */
    const handleFormInput = () => {
      setTimeoutRef(1000);
    };

    form.addEventListener("change", handleFormChange);
    form.addEventListener("input", handleFormInput);

    return () => {
      form.removeEventListener("change", handleFormChange);
      form.removeEventListener("input", handleFormInput);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    };
  }, [setTimeoutRef]);

  /**
   * Helper function to handle category selection changes
   * @param categoryId
   * @param checked
   */
  const handleCategoryChange = (categoryId: number, checked: boolean) => {
    setDraftFilter((currentFilter) => {
      const nextCategories = checked
        ? Array.from(new Set([...currentFilter.categories, categoryId]))
        : currentFilter.categories.filter((id) => id !== categoryId);

      return {
        ...currentFilter,
        categories: nextCategories,
      };
    });
  };

  return (
    <form action={submitFilter} ref={formRef}>
      <label>
        Sort by:{" "}
        <select
          required
          name={searchParamKeys.sortOption}
          value={draftFilter.sortOption}
          onChange={(event) =>
            setDraftFilter((currentFilter) => {
              const next = event.target.value;

              return {
                ...currentFilter,
                sortOption: isSortOption(next)
                  ? next
                  : currentFilter.sortOption,
              };
            })
          }
        >
          {Object.entries(fieldLabels).map(([key, name]) => {
            return (
              <option key={key} value={key}>
                {name}
              </option>
            );
          })}
        </select>
      </label>
      <fieldset>
        <legend> Age </legend>
        <label>
          From:{" "}
          <input
            required
            type="number"
            name={searchParamKeys.ageFrom}
            min="0"
            max="100"
            step="1"
            value={draftFilter.age.from ?? ""}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  age: {
                    ...currentFilter.age,
                    from: Number.isSafeInteger(next) ? next : undefined,
                  },
                };
              })
            }
          />{" "}
        </label>
        <label>
          To:{" "}
          <input
            required
            type="number"
            name={searchParamKeys.ageTo}
            min="0"
            max="100"
            step="1"
            value={draftFilter.age.to ?? ""}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  age: {
                    ...currentFilter.age,
                    to: Number.isSafeInteger(next) ? next : undefined,
                  },
                };
              })
            }
          />
        </label>
      </fieldset>
      <fieldset>
        <legend> Categories </legend>
        {categories.map((category) => (
          <label key={category.id}>
            <input
              type="checkbox"
              name={searchParamKeys.category}
              checked={draftFilter.categories.includes(category.id)}
              value={category.id}
              onChange={(event) =>
                handleCategoryChange(category.id, event.target.checked)
              }
            />{" "}
            {category.name}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend> Paging </legend>
        <label>
          Size:{" "}
          <input
            required
            type="number"
            name={searchParamKeys.size}
            min={1}
            max={1000}
            step={1}
            value={draftFilter.size ?? ""}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  size: Number.isSafeInteger(next) ? next : undefined,
                };
              })
            }
          />
        </label>{" "}
        <label>
          Page:{" "}
          <input
            required
            type="number"
            name={searchParamKeys.page}
            min={1}
            max={2000000}
            step={1}
            value={draftFilter.page ?? ""}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  page: Number.isSafeInteger(next) ? next : undefined,
                };
              })
            }
          />
        </label>
      </fieldset>
      <button type="submit">Search</button>
    </form>
  );
}
