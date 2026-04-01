"use client";

import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { usePathname } from "next/navigation";
import Form from "next/form";

import { fieldLabels } from "@/utils/list/sort-types";
import type { FilterOptions, Category } from "@/utils/list/list-utils";
import { searchParamKeys } from "@/utils/list/search-param-utils";

import { updateFilter } from "./update-filter.ts";

interface ListShellProps {
  categories: Category[];
  filter: FilterOptions;
}

export default function ListShell({ categories, filter }: ListShellProps) {
  const pathname = usePathname();
  const timeoutRef = useRef<number | NodeJS.Timeout | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const updateFiltersWithCategories = updateFilter.bind(
    null,
    categories,
    pathname,
  );

  // Timeout helpers
  const clearTimeoutRef = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  };

  const setTimeoutRef = (time: number) => {
    clearTimeoutRef();
    timeoutRef.current = setTimeout(() => {
      formRef.current?.requestSubmit();
    }, time);
  };

  const handleFormChange = () => {
    setTimeoutRef(300);
  };

  const handleFormInput = () => {
    setTimeoutRef(1000);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    };
  }, []);

  return (
    <Form
      action={updateFiltersWithCategories}
      onChange={handleFormChange}
      onInput={handleFormInput}
      ref={formRef}
    >
      <label>
        Sort by:{" "}
        <select
          name={searchParamKeys.sortOption}
          defaultValue={filter.sortOption}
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
            defaultValue={filter.age.from}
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
            defaultValue={filter.age.to}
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
              defaultChecked={
                filter.categories.includes(category.id) ||
                filter.categories.length === 0
              }
              defaultValue={category.id}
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
            defaultValue={filter.size}
          />
        </label>{" "}
        <label>
          Page:{" "}
          <input
            type="number"
            name={searchParamKeys.page}
            min={1}
            step={1}
            defaultValue={filter.page}
          />
        </label>
      </fieldset>
      <SubmitButton />
    </Form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button disabled={pending} type="submit">
      {pending ? " Searching " : " Search "}
    </button>
  );
}
