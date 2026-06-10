import { Table, TableBody, TableCell, TableHead, TableRow, TableSortLabel, IconButton } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { useState } from "react";
import { Category } from "../types";

type SortField = "id" | "category_name" | "created_at" | "updated_at";
type SortOrder = "asc" | "desc";

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function CategoriesTable({ items, onRefresh, onEdit, onDelete, highlightId }: { items: Category[]; onRefresh: () => void; onEdit: (category: Category) => void; onDelete: (category: Category) => void; highlightId?: number | null }) {
  const [sortBy, setSortBy] = useState<SortField>("id");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const sortedItems = [...items].sort((a, b) => {
    let aVal: any = a[sortBy];
    let bVal: any = b[sortBy];

    if (sortBy === "created_at" || sortBy === "updated_at") {
      aVal = new Date(aVal).getTime();
      bVal = new Date(bVal).getTime();
    } else if (sortBy === "id") {
      aVal = parseInt(aVal);
      bVal = parseInt(bVal);
    } else if (typeof aVal === "string") {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
    if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>
            <TableSortLabel
              active={sortBy === "id"}
              direction={sortBy === "id" ? sortOrder : "asc"}
              onClick={() => handleSort("id")}
            >
              ID
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "category_name"}
              direction={sortBy === "category_name" ? sortOrder : "asc"}
              onClick={() => handleSort("category_name")}
            >
              Название категории
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "created_at"}
              direction={sortBy === "created_at" ? sortOrder : "asc"}
              onClick={() => handleSort("created_at")}
            >
              Дата создания
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "updated_at"}
              direction={sortBy === "updated_at" ? sortOrder : "asc"}
              onClick={() => handleSort("updated_at")}
            >
              Дата обновления
            </TableSortLabel>
          </TableCell>
          <TableCell sx={{ pl: 4 }}>Действия</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {sortedItems.map((c) => (
          <TableRow key={c.id} sx={{ backgroundColor: highlightId === c.id ? "#fffbcc" : "inherit" }}>
            <TableCell>{c.id}</TableCell>
            <TableCell>{c.category_name}</TableCell>
            <TableCell>{formatDate(c.created_at)}</TableCell>
            <TableCell>{formatDate(c.updated_at)}</TableCell>
            <TableCell>
              <IconButton color="warning" onClick={() => onEdit(c)} aria-label={`Edit category ${c.category_name}`}>
                <Edit />
              </IconButton>
              <IconButton color="error" onClick={() => onDelete(c)} aria-label={`Delete category ${c.category_name}`}>
                <Delete />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
