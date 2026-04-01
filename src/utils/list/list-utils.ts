import "server-only";
import { db } from "@/db/db";
import { person, category } from "@/db/schema";
import { sortExpressions, SortField } from "./sort-types";
import { and, asc, eq, gte, inArray, lte, SQLWrapper } from "drizzle-orm";

/**
 * Types
 */

/** Filter Options */
export type FilterOptions = {
  sortOption: SortField;
  age: {
    from: number;
    to: number;
  };
  categories: number[];
  size: number;
  page: number;
};

/** Person Categories */
export type Category = { id: number; name: string };

/**
 * Database functions
 */

/**
 * Get persons given a filter
 * @param options FilterOptions instance containing relevant filters
 * @returns
 */
export async function fetchListElements(options: FilterOptions) {
  const filters: SQLWrapper[] = [
    gte(person.age, options.age.from),
    lte(person.age, options.age.to),
  ];
  if (options.categories.length > 0) {
    filters.push(inArray(person.categoryId, options.categories));
  }

  const results = await db
    .select()
    .from(person)
    .where(and(...filters))
    .leftJoin(category, eq(category.id, person.categoryId))
    .orderBy(sortExpressions[options.sortOption])
    .limit(options.size)
    .offset((options.page - 1) * options.size);

  console.log("DB - Categories: ", options.categories);
  console.log("DB - Result Size: ", results.length);
  // console.log("DB - Results: ", results);

  return results;
}

/**
 * Get all categories in the database
 * @returns Promise<Category[]> containing all categories
 */
export async function getCategories(): Promise<Category[]> {
  return await db.select().from(category).orderBy(asc(category.name));
}
