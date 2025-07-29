import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Button,
} from "flowbite-react";
import { useState, useEffect, useMemo } from "react";
import { debounce } from "lodash";

export default function DataTableComponent({ cars, onView, onEdit, onDelete }) {
  const [searchInput, setSearchInput] = useState("");
  const [filterText, setFilterText] = useState("");

  // Debounced filter setter
  const debouncedFilter = useMemo(
    () =>
      debounce((value) => {
        setFilterText(value.trim().toLowerCase());
      }, 300),
    []
  );

  useEffect(() => {
    debouncedFilter(searchInput);
    return () => debouncedFilter.cancel();
  }, [searchInput, debouncedFilter]);

  // Filter cars by make, color, year, price
  const filteredCars = cars.filter((car) => {
    const text = filterText;
    return (
      car.make?.toLowerCase().includes(text) ||
      car.color?.toLowerCase().includes(text) ||
      car.year?.toString().includes(text) ||
      car.price?.toString().includes(text)
    );
  });

  return (
    <div className="overflow-x-auto p-6">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by make, color, year or price..."
          className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring focus:border-blue-500"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </div>

      <Table striped>
        <TableHead>
          <TableHeadCell>Photo</TableHeadCell>
          <TableHeadCell>Make</TableHeadCell>
          <TableHeadCell>Color</TableHeadCell>
          <TableHeadCell>Year</TableHeadCell>
          <TableHeadCell>Price</TableHeadCell>
          <TableHeadCell>Actions</TableHeadCell>
        </TableHead>
        <TableBody>
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <TableRow key={car.id}>
                <TableCell>
                  <img
                    src={car.image || "/placeholder.jpg"}
                    alt={car.make || "Car"}
                    className="w-10 h-10 object-cover rounded"
                  />
                </TableCell>
                <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                  {car.make}
                </TableCell>
                <TableCell>{car.color}</TableCell>
                <TableCell>{car.year}</TableCell>
                <TableCell>
                  $
                  {car.price?.toLocaleString(undefined, {
                    minimumFractionDigits: 0,
                  })}
                </TableCell>
                <TableCell className="flex gap-2">
                  {onView && (
                    <Button
                      size="xs"
                      color="gray"
                      onClick={() => onView(car.id)}
                      className="cursor-pointer"
                    >
                      View
                    </Button>
                  )}
                  <Button
                    size="xs"
                    color="blue"
                    onClick={() => onEdit(car.id)}
                    className="cursor-pointer"
                  >
                    Edit
                  </Button>
                  <Button
                    size="xs"
                    color="failure"
                    onClick={() => onDelete(car.id)}
                    className="cursor-pointer"
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan="6" className="text-center text-gray-500 py-4">
                No matching cars found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
