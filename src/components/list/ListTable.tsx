import {
  fetchListElements,
  NonOptionalFilterOptions,
} from "@/utils/list/list-utils";
import s from "./List.module.css";

interface ListRowsProps {
  filter: NonOptionalFilterOptions;
}

export default async function ListTable({ filter }: ListRowsProps) {
  const filteredList = await fetchListElements(filter);

  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {filteredList.map(({ person, category }) => (
            <tr key={person.id}>
              <td>{person.name}</td>
              <td>{person.age}</td>
              <td>{category?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {filteredList.length === 0 && (
        <p className={s.noDataMessage}>
          No entries matched the filter settings.
        </p>
      )}
    </>
  );
}
