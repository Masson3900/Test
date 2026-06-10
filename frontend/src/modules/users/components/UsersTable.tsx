import { Table, TableBody, TableCell, TableHead, TableRow, TableSortLabel, IconButton, Button } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { useState } from "react";
import { User } from "../types";
import { getRoleDisplayName } from "../../../shared/utils/roleMapping";

type SortField = "id" | "name" | "surname" | "role_name" | "is_blocked";
type SortOrder = "asc" | "desc";

export function UsersTable({ users, onRefresh, onEdit, onDelete, onToggleBlock }: { users: User[]; onRefresh: () => void; onEdit: (user: User) => void; onDelete: (user: User) => void; onToggleBlock: (user: User) => void }) {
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

  const sortedUsers = [...users].sort((a, b) => {
    let aVal: any = a[sortBy];
    let bVal: any = b[sortBy];

    if (sortBy === "id") {
      aVal = parseInt(aVal);
      bVal = parseInt(bVal);
    } else if (sortBy === "is_blocked") {
      // Активен (false) перед Заблокирован (true)
      aVal = aVal ? 1 : 0;
      bVal = bVal ? 1 : 0;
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
              active={sortBy === "name"}
              direction={sortBy === "name" ? sortOrder : "asc"}
              onClick={() => handleSort("name")}
            >
              Имя
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "surname"}
              direction={sortBy === "surname" ? sortOrder : "asc"}
              onClick={() => handleSort("surname")}
            >
              Фамилия
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "role_name"}
              direction={sortBy === "role_name" ? sortOrder : "asc"}
              onClick={() => handleSort("role_name")}
            >
              Роль
            </TableSortLabel>
          </TableCell>
          <TableCell>
            <TableSortLabel
              active={sortBy === "is_blocked"}
              direction={sortBy === "is_blocked" ? sortOrder : "asc"}
              onClick={() => handleSort("is_blocked")}
            >
              Статус
            </TableSortLabel>
          </TableCell>
          <TableCell sx={{ pl: 4 }}>Действия</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {sortedUsers.map((u) => (
          <TableRow key={u.id} sx={{ backgroundColor: u.is_blocked ? "#f5f5f5" : "inherit" }}>
            <TableCell>{u.id}</TableCell>
            <TableCell>{u.name}</TableCell>
            <TableCell>{u.surname}</TableCell>
            <TableCell>{getRoleDisplayName(u.role_name)}</TableCell>
            <TableCell>{u.is_blocked ? "Заблокирован" : "Активен"}</TableCell>
            <TableCell>
              <IconButton color="warning" onClick={() => onEdit(u)} aria-label={`Edit user ${u.username}`}>
                <Edit />
              </IconButton>
              <IconButton color="error" onClick={() => onDelete(u)} aria-label={`Delete user ${u.username}`}>
                <Delete />
              </IconButton>
              <Button
                variant="outlined"
                size="small"
                onClick={() => onToggleBlock(u)}
                sx={{
                  ml: 1,
                  fontWeight: 700,
                  borderColor: u.is_blocked ? "#00ad37" : "#d32f2f",
                  color: u.is_blocked ? "#00ad37" : "#d32f2f",
                  backgroundColor: "#fff",
                  "&:hover": {
                    borderColor: u.is_blocked ? "#008c2e" : "#b71c1c",
                    backgroundColor: "#f5f5f5",
                  },
                }}
              >
                {u.is_blocked ? "Разблокировать" : "Заблокировать"}
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
