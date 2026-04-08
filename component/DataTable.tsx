"use client";

import { useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";

export default function DataTable({ data, columns, file }: any) {
  const [filters, setFilters] = useState<any>({});
  const [search, setSearch] = useState("");

  const filteredData = useMemo(() => {
    return data.filter((row: any) => {
      const global = Object.values(row)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const col = Object.entries(filters).every(
        ([key, val]) =>
          String(row[key])
            .toLowerCase()
            .includes(String(val).toLowerCase())
      );

      return global && col;
    });
  }, [data, filters, search]);

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // API Call
  const downloadSplit = async () => {
    if (!file) return alert("Upload file");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/split-excel", {
      method: "POST",
      body: formData,
    });

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "split.xlsx";
    a.click();
  };

  return (
    <div>
      <div className="flex gap-3 mb-4">
        <input
          placeholder="Search..."
          className="px-3 py-2 bg-gray-800 rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={downloadSplit}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          Download Split
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {columns.map((col: any) => (
          <input
            key={col.accessorKey}
            placeholder={col.accessorKey}
            className="px-2 py-1 bg-gray-800 rounded text-sm"
            onChange={(e) =>
              setFilters((prev: any) => ({
                ...prev,
                [col.accessorKey]: e.target.value,
              }))
            }
          />
        ))}
      </div>

      <table className="w-full text-sm">
        <thead className="bg-gray-800">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id} className="p-2 text-left">
                  {flexRender(
                    h.column.columnDef.header,
                    h.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-t border-gray-700">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="p-2">
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}