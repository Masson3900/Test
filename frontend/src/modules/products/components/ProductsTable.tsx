import { Table, TableBody, TableCell, TableHead, TableRow, TableSortLabel, IconButton, Tooltip } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../types";
import { getUsdRate } from "../../exchangeRates/api";

type SortField = "id" | "product_name" | "category_name" | "description" | "price" | "common_note" | "special_note";
type SortOrder = "asc" | "desc";

export function ProductsTable({ products, role, onRefresh, onEdit, onDelete }: { products: Product[]; role: string | null; onRefresh: () => void; onEdit: (product: Product) => void; onDelete: (product: Product) => void }) {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<SortField>("id");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [usdRate, setUsdRate] = useState<number | null>(null);
  const canViewCategories = role === "admin" || role === "power_user" || role === "administrator" || role === "advanced_user";

  useEffect(() => {
    getUsdRate().then((data) => {
      if (data && data.rate) {
        setUsdRate(data.rate / data.scale);
      } else {
        setUsdRate(null);
      }
    }).catch(() => {
      setUsdRate(null);
    });
  }, []);

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const sortedProducts = [...products].sort((a, b) => {
    let aVal: any = a[sortBy];
    let bVal: any = b[sortBy];

    if (sortBy === "price") {
      aVal = parseFloat(aVal) || 0;
      bVal = parseFloat(bVal) || 0;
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
              active={sortBy === "product_name"}
              direction={sortBy === "product_name" ? sortOrder : "asc"}
              onClick={() => handleSort("product_name")}
            >
              Название
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "category_name"}
              direction={sortBy === "category_name" ? sortOrder : "asc"}
              onClick={() => handleSort("category_name")}
            >
              Категория
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "description"}
              direction={sortBy === "description" ? sortOrder : "asc"}
              onClick={() => handleSort("description")}
            >
              Описание
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "price"}
              direction={sortBy === "price" ? sortOrder : "asc"}
              onClick={() => handleSort("price")}
            >
              Стоимость в рублях
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "common_note"}
              direction={sortBy === "common_note" ? sortOrder : "asc"}
              onClick={() => handleSort("common_note")}
            >
              Общее примечание
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "special_note"}
              direction={sortBy === "special_note" ? sortOrder : "asc"}
              onClick={() => handleSort("special_note")}
            >
              Специальное примечание
            </TableSortLabel>
          </TableCell>
          <TableCell>Действия</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {sortedProducts.map((p) => (
          <TableRow key={p.id}>
            <TableCell>{p.id}</TableCell>
            <TableCell>{p.product_name}</TableCell>
            <TableCell>
              {canViewCategories ? (
                <span
                  style={{ color: "#00ad37", cursor: "pointer", textDecoration: "underline" }}
                  onClick={() => navigate(`/categories?highlight=${p.category_id}`)}
                >
                  {p.category_name}
                </span>
              ) : (
                p.category_name
              )}
            </TableCell>
            <TableCell>{p.description || "-"}</TableCell>
            <TableCell>
              {usdRate ? (
                <Tooltip title={`$${(p.price / usdRate).toFixed(2)}`}>
                  <span style={{ cursor: "help", borderBottom: "1px dotted #999" }}>{p.price}*</span>
                </Tooltip>
              ) : (
                <Tooltip title="Курс USD недоступен">
                  <span style={{ cursor: "help", borderBottom: "1px dotted #999" }}>{p.price}*</span>
                </Tooltip>
              )}
            </TableCell>
            <TableCell>{p.common_note}</TableCell>
            <TableCell>{p.special_note}</TableCell>
            <TableCell>
              <IconButton color="warning" onClick={() => onEdit(p)} aria-label={`Edit product ${p.product_name}`}>
                <Edit />
              </IconButton>
              <IconButton color="error" onClick={() => onDelete(p)} aria-label={`Delete product ${p.product_name}`}>
                <Delete />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
