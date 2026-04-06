import { fieldLabels } from "@/utils/list/sort-types";
import type {
  Category,
  NonOptionalFilterOptions,
} from "@/utils/list/list-utils";
import { searchParamKeys } from "@/utils/list/search-param-utils";

/**
 * Normalize the category filter for form rendering.
 * An empty category list means "all categories" in the URL/query layer,
 * but the form should reflect that by showing every checkbox as checked.
 */
function normalizeFilterForForm(
  filter: NonOptionalFilterOptions,
  allCategories: Category[],
): NonOptionalFilterOptions {
  return filter.categories.length === 0
    ? { ...filter, categories: allCategories.map((cat) => cat.id) }
    : filter;
}

interface ListShellProps {
  categories: Category[];
  defaultListSize?: number;
  filter: NonOptionalFilterOptions;
  pathname: string;
}

export default async function ListShell({
  categories,
  filter,
  pathname,
}: ListShellProps) {
  const formFilter = normalizeFilterForForm(filter, categories);

  return (
    <form action={pathname} method="GET">
      <label>
        Sort by:{" "}
        <select
          required
          name={searchParamKeys.sortOption}
          defaultValue={formFilter.sortOption}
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
            defaultValue={formFilter.age.from}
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
            defaultValue={formFilter.age.to}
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
              defaultChecked={formFilter.categories.includes(category.id)}
              value={category.id}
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
            defaultValue={formFilter.size}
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
            defaultValue={formFilter.page}
          />
        </label>
      </fieldset>
      <button type="submit">Search</button>
    </form>
  );
}
