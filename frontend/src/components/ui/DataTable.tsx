import type { ReactNode } from "react";

type Column<T> = {
  key: string;
  title: string;
  render: (item: T) => ReactNode;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
};

export function DataTable<T>({ columns, rows }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-[28px] border border-slate-200/80 bg-white p-3 shadow-sm">
      <table className="min-w-full border-separate border-spacing-y-3">
        <thead>
          <tr className="text-left text-sm text-slate-500">
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-2 font-semibold">
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="bg-sand-50 text-sm text-slate-700">
              {columns.map((column, columnIndex) => (
                <td
                  key={column.key}
                  className={[
                    "px-4 py-4 align-top",
                    columnIndex === 0 ? "rounded-l-2xl" : "",
                    columnIndex === columns.length - 1 ? "rounded-r-2xl" : ""
                  ].join(" ")}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
