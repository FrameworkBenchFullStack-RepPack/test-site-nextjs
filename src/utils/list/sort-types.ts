import { asc, type SQL } from "drizzle-orm";
import { category, person } from "../../db/schema";

export const SortField = {
  Name: "name",
  Age: "age",
  Category: "category",
} as const;
export type SortField = (typeof SortField)[keyof typeof SortField];

export const sortExpressions: { [K in SortField]: SQL[] } = {
  [SortField.Name]: [asc(person.name)],
  [SortField.Age]: [asc(person.age), asc(person.name)],
  [SortField.Category]: [asc(category.name), asc(person.name)],
};

export const fieldLabels: { [K in SortField]: string } = {
  [SortField.Name]: "Name",
  [SortField.Age]: "Age",
  [SortField.Category]: "Category",
};

/**
 * Check if string is sort option
 * @param value
 * @returns
 */
export function isSortOption(value: string): value is SortField {
  return Object.values(SortField).includes(value as SortField);
}
