"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import { fieldLabels, isSortOption } from "@/utils/list/sort-types";
import type { FilterOptions, Category } from "@/utils/list/list-utils";
import { searchParamKeys } from "@/utils/list/search-param-utils";

interface ListShellProps {
  categories: Category[];
  filter: FilterOptions;
}

/**
 * Preprocess filter
 * Fills out categories if empty as an empty categories list is interpreted as all selected
 * @param filter The filter to process
 * @param allCategories A list of all categories
 * @returns FilterOptions object that is processed
 */
function preprocessFilter(filter: FilterOptions, allCategories: Category[]) {
  return filter.categories.length === 0
    ? { ...filter, categories: allCategories.map((cat) => cat.id) }
    : filter;
}

export default function ListShell({ categories, filter }: ListShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const timeoutRef = useRef<number | NodeJS.Timeout | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Empty categories list is interpreted as all selected
  const [draftFilter, setDraftFilter] = useState(
    preprocessFilter(filter, categories),
  );

  // Update filter if prop changes
  useEffect(() => {
    setDraftFilter(preprocessFilter(filter, categories));
  }, [categories, filter]);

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
    params.set(searchParamKeys.ageFrom, String(draftFilter.age.from));
    params.set(searchParamKeys.ageTo, String(draftFilter.age.to));
    params.set(searchParamKeys.size, String(draftFilter.size));
    params.set(searchParamKeys.page, String(draftFilter.page));

    if (!allCategoriesSelected) {
      for (const categoryId of draftFilter.categories) {
        params.append(searchParamKeys.category, String(categoryId));
      }
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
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
   * Register event listeners on mount - Necessary as React triggers
   * onChange even though only onInput should have been triggered.
   * Clear event listeners and timeout on unmount
   */
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    /** Handle form change by automatically submitting */
    const handleFormChange = () => {
      console.log("Change");
      setTimeoutRef(300);
    };

    /** Handle form input by automatically submitting */
    const handleFormInput = () => {
      console.log("Input");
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
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submitFilter();
      }}
      // onChange={handleFormChange}
      // onInput={handleFormInput}
      ref={formRef}
    >
      <label>
        Sort by:{" "}
        <select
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
            type="number"
            name={searchParamKeys.ageFrom}
            min="0"
            max="100"
            step="1"
            value={draftFilter.age.from}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  age: {
                    ...currentFilter.age,
                    from: Number.isSafeInteger(next)
                      ? next
                      : currentFilter.age.from,
                  },
                };
              })
            }
          />{" "}
        </label>
        <label>
          To:{" "}
          <input
            type="number"
            name={searchParamKeys.ageTo}
            min="0"
            max="100"
            step="1"
            value={draftFilter.age.to}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  age: {
                    ...currentFilter.age,
                    to: Number.isSafeInteger(next)
                      ? next
                      : currentFilter.age.to,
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
            type="number"
            name={searchParamKeys.size}
            min={1}
            max={1000}
            step={1}
            value={draftFilter.size}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  size: Number.isSafeInteger(next) ? next : currentFilter.size,
                };
              })
            }
          />
        </label>{" "}
        <label>
          Page:{" "}
          <input
            type="number"
            name={searchParamKeys.page}
            min={1}
            step={1}
            value={draftFilter.page}
            onChange={(event) =>
              setDraftFilter((currentFilter) => {
                const next = Number.parseInt(event.target.value, 10);
                return {
                  ...currentFilter,
                  page: Number.isSafeInteger(next) ? next : currentFilter.page,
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
