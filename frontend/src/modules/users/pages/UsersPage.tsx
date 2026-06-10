import { Box, Typography, Fab, Button, Popover, FormGroup, FormControlLabel, Checkbox, RadioGroup, Radio } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useState } from "react";
import { useCreateUser, useDeleteUser, useToggleUserBlock, useUpdateUser, useUsers } from "../hooks";
import { User } from "../types";
import { UsersTable } from "../components/UsersTable";
import { UserCreateModal } from "../components/UserCreateModal";
import { UserEditModal } from "../components/UserEditModal";
import { UserDeleteModal } from "../components/UserDeleteModal";
import { ProductFilters } from "../../products/components/ProductFilters";
import { Pagination } from "../../../shared/ui/Pagination";

const ROLE_OPTIONS = [
  { value: "ordinary_user", label: "Простой пользователь" },
  { value: "advanced_user", label: "Продвинутый пользователь" },
  { value: "administrator", label: "Администратор" },
];

export default function UsersPage() {
  const [q, setQ] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "blocked">("all");
  const [roleAnchorEl, setRoleAnchorEl] = useState<null | HTMLElement>(null);
  const [statusAnchorEl, setStatusAnchorEl] = useState<null | HTMLElement>(null);
  const [page, setPage] = useState(1);

  const usersQuery = useUsers(q, page, 8);
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();
  const toggleBlockMutation = useToggleUserBlock();

  const users: User[] = usersQuery.data?.items ?? [];
  const totalPages = usersQuery.data?.total_pages ?? 1;

  const handleRoleChange = (role: string) => {
    setSelectedRoles((prev) => (prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]));
    setPage(1);
  };

  const clearRoleFilter = () => {
    setSelectedRoles([]);
    setPage(1);
  };

  const refreshUsers = () => usersQuery.refetch();

  const handleCreate = async (data: any) => {
    await createMutation.mutateAsync(data);
  };

  const handleEdit = async (data: any) => {
    if (selectedUser) {
      await updateMutation.mutateAsync({ id: selectedUser.id, data });
    }
  };

  const handleDelete = async () => {
    if (selectedUser) {
      await deleteMutation.mutateAsync(selectedUser.id);
      setDeleteOpen(false);
    }
  };

  const handleToggleBlock = async (user: User) => {
    await toggleBlockMutation.mutateAsync({ id: user.id, is_blocked: !user.is_blocked });
  };

  const filteredUsers = users.filter((u) => {
    if (selectedRoles.length > 0 && !selectedRoles.includes(u.role_name)) return false;
    if (statusFilter === "active" && u.is_blocked) return false;
    if (statusFilter === "blocked" && !u.is_blocked) return false;
    return true;
  });

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", pb: 12 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Пользователи</Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <Box sx={{ flex: 1, minWidth: 200 }}>
          <ProductFilters value={q} onChange={setQ} label="Поиск пользователей" />
        </Box>
        <Box sx={{ minWidth: 220 }}>
          <Button
            variant="outlined"
            onClick={(e) => setRoleAnchorEl(e.currentTarget)}
            sx={{
              width: "100%",
              height: 56,
              whiteSpace: "nowrap",
              borderColor: "#00ad37",
              color: "#00882b",
              backgroundColor: "#fff",
              fontWeight: 600,
              "&:hover": { borderColor: "#00c43e", backgroundColor: "#f5f5f5" },
            }}
          >
            Фильтр по ролям {selectedRoles.length > 0 && `(${selectedRoles.length})`}
          </Button>
          <Popover
            open={Boolean(roleAnchorEl)}
            anchorEl={roleAnchorEl}
            onClose={() => setRoleAnchorEl(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Box sx={{ p: 2, minWidth: 320 }}>
              <Typography sx={{ mb: 1, fontWeight: 600 }}>Выберите роли:</Typography>
              <FormGroup>
                {ROLE_OPTIONS.map((opt) => (
                  <FormControlLabel
                    key={opt.value}
                    control={<Checkbox checked={selectedRoles.includes(opt.value)} onChange={() => handleRoleChange(opt.value)} />}
                    label={opt.label}
                  />
                ))}
              </FormGroup>
              {selectedRoles.length > 0 && (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => { clearRoleFilter(); setRoleAnchorEl(null); }}
                  sx={{
                    mt: 1,
                    width: "100%",
                    borderColor: "#d32f2f",
                    color: "#d32f2f",
                    "&:hover": { borderColor: "#b71c1c", backgroundColor: "#fff5f5" },
                  }}
                >
                  Сбросить фильтр
                </Button>
              )}
            </Box>
          </Popover>
        </Box>
        <Box sx={{ minWidth: 220 }}>
          <Button
            variant="outlined"
            onClick={(e) => setStatusAnchorEl(e.currentTarget)}
            sx={{
              width: "100%",
              height: 56,
              whiteSpace: "nowrap",
              borderColor: "#e4e800",
              color: "#b9b600",
              backgroundColor: "#fff",
              fontWeight: 600,
              "&:hover": { borderColor: "#e4e800", backgroundColor: "#fffde7" },
            }}
          >
            Фильтр по статусу {statusFilter !== "all" && `(${statusFilter === "active" ? "Активные" : "Заблокированные"})`}
          </Button>
          <Popover
            open={Boolean(statusAnchorEl)}
            anchorEl={statusAnchorEl}
            onClose={() => setStatusAnchorEl(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Box sx={{ p: 2, minWidth: 260 }}>
              <Typography sx={{ mb: 1, fontWeight: 600 }}>Выберите статус:</Typography>
              <RadioGroup
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value as "all" | "active" | "blocked"); setPage(1); }}
              >
                <FormControlLabel value="all" control={<Radio />} label="Все" />
                <FormControlLabel value="active" control={<Radio />} label="Активные" />
                <FormControlLabel value="blocked" control={<Radio />} label="Заблокированные" />
              </RadioGroup>
            </Box>
          </Popover>
        </Box>
      </Box>
      <UsersTable
        users={filteredUsers}
        onRefresh={refreshUsers}
        onEdit={(user) => {
          setSelectedUser(user);
          setEditOpen(true);
        }}
        onDelete={(user) => {
          setSelectedUser(user);
          setDeleteOpen(true);
        }}
        onToggleBlock={handleToggleBlock}
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={(newPage) => setPage(newPage)} />
      <Fab
        color="primary"
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          width: 53,
          height: 53,
          minHeight: 53,
          backgroundColor: "#e4e800",
          color: "#000",
          "&:hover": {
            backgroundColor: "#00ad37",
          },
        }}
        onClick={() => setCreateOpen(true)}
      >
        <Add />
      </Fab>
      <UserCreateModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={handleCreate}
      />
      <UserEditModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={handleEdit}
        user={selectedUser}
      />
      <UserDeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDelete}
        userName={`${selectedUser?.name} ${selectedUser?.surname}`}
      />
    </Box>
  );
}
