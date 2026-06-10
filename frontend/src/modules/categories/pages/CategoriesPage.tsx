import { Box, Typography, Fab, Button } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCategories, useCreateCategory, useDeleteCategory, useUpdateCategory } from "../hooks";
import { CategoriesTable } from "../components/CategoriesTable";
import { CategoryCreateModal } from "../components/CategoryCreateModal";
import { CategoryEditModal } from "../components/CategoryEditModal";
import { CategoryDeleteModal } from "../components/CategoryDeleteModal";
import { Category } from "../types";
import { ProductFilters } from "../../products/components/ProductFilters";
import { Pagination } from "../../../shared/ui/Pagination";

export default function CategoriesPage() {
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get("highlight") ? parseInt(searchParams.get("highlight")!) : null;
  const [q, setQ] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [page, setPage] = useState(1);

  const categoriesQuery = useCategories(q, page, 8);
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  const items = categoriesQuery.data?.items ?? [];
  const totalPages = categoriesQuery.data?.total_pages ?? 1;

  const refreshCategories = () => categoriesQuery.refetch();

  const handleCreate = async (data: any) => {
    await createMutation.mutateAsync(data);
    setCreateOpen(false);
  };

  const handleEdit = async (data: any) => {
    if (selectedCategory) {
      await updateMutation.mutateAsync({ id: selectedCategory.id, data });
    }
  };

  const handleDelete = async () => {
    if (selectedCategory) {
      await deleteMutation.mutateAsync(selectedCategory.id);
      setDeleteOpen(false);
    }
  };

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", pb: 12 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Категории</Typography>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 2 }}>
        <Box sx={{ flex: 1 }}>
          <ProductFilters value={q} onChange={setQ} label="Поиск категорий" />
        </Box>
      </Box>
      <CategoriesTable
        items={items}
        highlightId={highlightId}
        onRefresh={refreshCategories}
        onEdit={(category) => {
          setSelectedCategory(category);
          setEditOpen(true);
        }}
        onDelete={(category) => {
          setSelectedCategory(category);
          setDeleteOpen(true);
        }}
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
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
      <CategoryCreateModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={handleCreate}
      />
      <CategoryEditModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={handleEdit}
        category={selectedCategory}
      />
      <CategoryDeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDelete}
        categoryName={selectedCategory?.category_name || ""}
      />
    </Box>
  );
}
