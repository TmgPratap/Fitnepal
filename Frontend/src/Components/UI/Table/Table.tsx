import type { ReactNode } from "react";

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  render?: (row: T) => ReactNode;
  className?: string;
}
export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string | number;
  emptyMessage?: string;
}

export default function Table<T>({ columns, data, getRowKey, emptyMessage = "No records found." }: TableProps<T>) {
  return <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
    <table className="w-full border-collapse text-left text-sm">
      <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
        <tr>{columns.map((column) => <th key={column.key} scope="col" className={`px-4 py-3 ${column.className ?? ""}`}>{column.header}</th>)}</tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {data.length ? data.map((row, index) => <tr key={getRowKey(row, index)} className="hover:bg-gray-50/70">
          {columns.map((column) => <td key={column.key} className={`px-4 py-3 text-gray-700 ${column.className ?? ""}`}>
            {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "")}
          </td>)}
        </tr>) : <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-gray-500">{emptyMessage}</td></tr>}
      </tbody>
    </table>
  </div>;
}
