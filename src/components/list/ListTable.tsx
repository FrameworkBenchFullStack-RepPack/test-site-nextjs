import { fetchListElements, FilterOptions } from "@/utils/list/list-utils";

interface ListRowsProps {
  filter: FilterOptions;
}

export default async function ListTable({ filter }: ListRowsProps) {
  const filteredList = await fetchListElements(filter);

  // console.log("New filter: ", filter);

  return (
    <table>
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
            <td>
              {category?.name} - {category?.id}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
