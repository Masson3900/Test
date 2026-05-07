import { Box, Typography, Fab, Button, Popover, FormGroup, FormControlLabel, Checkbox } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api";
import { getCategories } from "../../categories/api";
import { ProductFilters } from "../components/ProductFilters";
import { ProductsTable } from "../components/ProductsTable";
import { ProductCreateModal } from "../components/ProductCreateModal";
import { ProductEditModal } from "../components/ProductEditModal";
import { ProductDeleteModal } from "../components/ProductDeleteModal";
import { Product } from "../types";
import { Pagination } from "../../../shared/ui/Pagination";

type Category = {
  id: number;
  category_name: string;
};

export default function ProductsPage({ role }: { role: string | null }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const filterOpen = Boolean(filterAnchorEl);
  const [q, setQ] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleCategoryChange = (categoryId: number) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
    );
    setPage(1);
  };

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setPage(1);
  };

  const refreshProducts = () => {
    getProducts(q, page, 8).then((data) => {
      setProducts(data.items);
      setTotalPages(data.total_pages);
    });
  };

  useEffect(() => {
    refreshProducts();
    getCategories(q, 1, 100).then((data) => setCategories(data.items));
  }, [q, page]);

  const handleCreate = async (data: any) => {
    await createProduct(data);
    refreshProducts();
  };

  const handleEdit = async (data: any) => {
    if (selectedProduct) {
      await updateProduct(selectedProduct.id, data);
      refreshProducts();
    }
  };

  const handleDelete = async () => {
    if (selectedProduct) {
      await deleteProduct(selectedProduct.id);
      refreshProducts();
      setDeleteOpen(false);
    }
  };

  const filteredProducts = selectedCategories.length === 0
    ? products
    : products.filter((p) => selectedCategories.includes(p.category_id));

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", pb: 12 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Продукты</Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <Box sx={{ flex: 1, minWidth: 200 }}>
          <ProductFilters value={q} onChange={setQ} label="Поиск по товарам" />
        </Box>
        <Box sx={{ minWidth: 250 }}>
          <Button
            variant="outlined"
            onClick={(e) => setFilterAnchorEl(e.currentTarget)}
            sx={{
              width: "100%",
              height: 56,
              whiteSpace: "nowrap",
              borderColor: "#00ad37",
              color: "#00ad37",
              backgroundColor: "#fff",
              fontWeight: 600,
              "&:hover": {
                borderColor: "#00ad37",
                backgroundColor: "#f5f5f5",
              },
            }}
          >
            Фильтр по категориям {selectedCategories.length > 0 && `(${selectedCategories.length})`}
          </Button>
          <Popover
            open={filterOpen}
            anchorEl={filterAnchorEl}
            onClose={() => setFilterAnchorEl(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Box sx={{ p: 2, minWidth: 300, maxHeight: 400, overflow: "auto" }}>
              <Typography sx={{ mb: 1, fontWeight: 600 }}>Выберите категории:</Typography>
              <FormGroup>
                {categories.map((cat) => (
                  <FormControlLabel
                    key={cat.id}
                    control={
                      <Checkbox
                        checked={selectedCategories.includes(cat.id)}
                        onChange={() => handleCategoryChange(cat.id)}
                      />
                    }
                    label={cat.category_name}
                  />
                ))}
              </FormGroup>
              {selectedCategories.length > 0 && (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    handleClearFilters();
                    setFilterAnchorEl(null);
                  }}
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
      </Box>
      <ProductsTable
        products={filteredProducts}
        role={role}
        onRefresh={refreshProducts}
        onEdit={(product) => {
          setSelectedProduct(product);
          setEditOpen(true);
        }}
        onDelete={(product) => {
          setSelectedProduct(product);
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
      <ProductCreateModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={handleCreate}
        categories={categories}
      />
      <ProductEditModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={handleEdit}
        product={selectedProduct}
        categories={categories}
      />
      <ProductDeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDelete}
        productName={selectedProduct?.product_name || ""}
      />
    </Box>
  );
}
