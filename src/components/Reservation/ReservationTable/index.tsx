import React from "react";
import { TableHeader } from "./TableHeader";

type Product = {
  id: number;
  name: string;
  category: string;
  brand: string;
  stock: string;      
  createdAt: string;
};

type Props = {
  paginatedProducts: Product[] | (() => Product[]);
  sortBy: (key: string) => void;
  sort: { key: string; asc: boolean };
  selected: number[];
};

export const ReservationTable: React.FC<Props> = ({
  paginatedProducts,
  sortBy,
  sort,
  selected,
}) => {
  // normalización: siempre un array
  const rows: Product[] =
    typeof paginatedProducts === "function"
      ? paginatedProducts()
      : paginatedProducts;

  // (opcional pero útil) limitar claves de orden al set que pinta esta tabla
  const allowedKeys = ["name", "category", "brand", "stock", "createdAt"];
  const safeSort = {
    key: allowedKeys.includes(sort.key) ? sort.key : "name",
    asc: sort.asc,
  };

  return (
    <table className="w-full">
      {/* Asegúrate de que TableHeader también acepte (key: string) y { key: string; asc: boolean } */}
      <TableHeader sortBy={sortBy} sort={safeSort} />

      <tbody className="divide-x divide-y divide-gray-200 dark:divide-gray-800">
        {rows.map((product) => (
          <tr key={product.id} className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
            <td className="lg:w-14 px-5 py-4 whitespace-nowrap">
              <label className="text-sm font-medium text-gray-700 select-none dark:text-gray-400">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border-[1.25px] ${
                    selected.includes(product.id)
                      ? "border-brand-500 bg-brand-500"
                      : "bg-green-500 border-green-300 dark:border-gray-700"
                  }`}
                >
                  <span className={selected.includes(product.id) ? "" : "opacity-0"}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.6666" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </label>
            </td>

            <td className="px-5 py-4 whitespace-nowrap">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-400">{product.name}</span>
            </td>

            <td className="px-5 py-4 whitespace-nowrap">
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
            </td>

            <td className="px-5 py-4 whitespace-nowrap">
              <p className="text-sm text-gray-700 dark:text-gray-400">{product.brand}</p>
            </td>

            <td className="px-5 py-4 whitespace-nowrap">
              <span
                className={`text-xs rounded-full px-2 py-0.5 font-medium ${
                  product.stock === "In Stock"
                    ? "bg-green-50 dark:bg-green-500/15 text-green-700 dark:text-green-500"
                    : "bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-500"
                }`}
              >
                {product.stock}
              </span>
            </td>

            <td className="px-5 py-4 whitespace-nowrap">
              <p className="text-sm text-gray-700 dark:text-gray-400">{product.createdAt}</p>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
