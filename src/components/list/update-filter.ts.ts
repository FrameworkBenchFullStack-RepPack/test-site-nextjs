"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Category } from "@/utils/list/list-utils";
import { searchParamKeys } from "@/utils/list/search-param-utils";

export async function updateFilter(
  categories: Category[],
  pathname: string,
  formData: FormData,
) {
  const params = new URLSearchParams();

  // Check if all categories are selected
  const selectedCategories = new Set(
    formData
      .getAll(searchParamKeys.category)
      .map((value) => Number.parseInt(String(value), 10))
      .filter((value) => Number.isSafeInteger(value)),
  );
  const allCategoriesSelected =
    categories.length > 0 && selectedCategories.size === categories.length;

  for (const key of Object.values(searchParamKeys)) {
    if (key === searchParamKeys.category && allCategoriesSelected) {
      continue;
    }

    const values = formData.getAll(key);

    for (const value of values) {
      if (value != null && value !== "") {
        params.append(key, String(value));
      }
    }
  }

  const query = params.toString();
  revalidatePath(`${pathname}?${query}`);
  redirect(`${pathname}?${query}`);
}
