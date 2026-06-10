import { Box, Typography, Fab, Button, FormControl, InputLabel, Select, MenuItem, FormGroup, FormControlLabel, Checkbox, Popover } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { getProducts } from "../modules/products/api";
import { getCategories } from "../modules/categories/api";
import { createProduct, updateProduct, deleteProduct } from "../modules/products/api";
import { ProductsTable } from "../modules/products/components/ProductsTable";
import { ProductCreateModal } from "../modules/products/components/ProductCreateModal";
import { ProductEditModal } from "../modules/products/components/ProductEditModal";
import { ProductDeleteModal } from "../modules/products/components/ProductDeleteModal";
import { Product } from "../modules/products/types";
import { ProductFilters } from "../modules/products/components/ProductFilters";

type Category = {
  id: number;
  category_name: string;
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const filterOpen = Boolean(filterAnchorEl);
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;
  const [q, setQ] = useState("");

  useEffect(() => {
    getProducts(q, 1, 100).then((data) => setProducts(data.items));
    getCategories(q, 1, 100).then((data) => setCategories(data.items));
  }, [q]);

  const refreshProducts = () => {
    getProducts(q, 1, 100).then((data) => setProducts(data.items));
  };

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

  const handleCategoryChange = (categoryId: number) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
    setPage(1);
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setPage(1);
  };

  const generatePaginationButtons = () => {
    const buttons = [];
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => setPage(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }
    } else if (totalPages <= 15) {
      // Показать 1, 2, 3, ..., totalPages-2, totalPages-1, totalPages
      buttons.push(
        <Button
          key={1}
          variant={page === 1 ? "contained" : "outlined"}
          onClick={() => setPage(1)}
          sx={{
            minWidth: 36,
            backgroundColor: page === 1 ? "#00ad37" : "transparent",
            color: page === 1 ? "#fff" : "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: page === 1 ? "#008c2e" : "#f0f0f0",
            },
          }}
        >
          1
        </Button>
      );

      if (page > 4) {
        buttons.push(<Typography key="start-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => setPage(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }

      if (page < totalPages - 3) {
        buttons.push(<Typography key="end-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      buttons.push(
        <Button
          key={totalPages}
          variant={page === totalPages ? "contained" : "outlined"}
          onClick={() => setPage(totalPages)}
          sx={{
            minWidth: 36,
            backgroundColor: page === totalPages ? "#00ad37" : "transparent",
            color: page === totalPages ? "#fff" : "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: page === totalPages ? "#008c2e" : "#f0f0f0",
            },
          }}
        >
          {totalPages}
        </Button>
      );
    } else {
      // totalPages > 15: показать 1,2,3,...,10,...,totalPages-2,totalPages-1,totalPages
      buttons.push(
        <Button
          key={1}
          variant={page === 1 ? "contained" : "outlined"}
          onClick={() => setPage(1)}
          sx={{
            minWidth: 36,
            backgroundColor: page === 1 ? "#00ad37" : "transparent",
            color: page === 1 ? "#fff" : "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: page === 1 ? "#008c2e" : "#f0f0f0",
            },
          }}
        >
          1
        </Button>
      );

      if (page > 5) {
        buttons.push(<Typography key="start-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      const start = Math.max(2, page - 2);
      const end = Math.min(9, page + 2);

      for (let i = start; i <= end; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => setPage(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }

      if (page < totalPages - 4) {
        buttons.push(<Typography key="middle-dots" sx={{ mx: 1 }}>…</Typography>);
      }

      const lastStart = Math.max(10, totalPages - 2);
      for (let i = lastStart; i <= totalPages; i++) {
        buttons.push(
          <Button
            key={i}
            variant={page === i ? "contained" : "outlined"}
            onClick={() => setPage(i)}
            sx={{
              minWidth: 36,
              backgroundColor: page === i ? "#00ad37" : "transparent",
              color: page === i ? "#fff" : "#00ad37",
              borderColor: "#00ad37",
              "&:hover": {
                backgroundColor: page === i ? "#008c2e" : "#f0f0f0",
              },
            }}
          >
            {i}
          </Button>
        );
      }
    }

    return buttons;
  };

  const filteredProducts = selectedCategories.length === 0
    ? products
    : products.filter((p) => selectedCategories.includes(p.category_id));

  const paginatedProducts = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", pb: 12 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Главная страница</Typography>
      
      <Box sx={{ display: "flex", gap: 2, mb: 2, alignItems: "center", flexWrap: "wrap" }}>
        <Box sx={{ flex: 1, minWidth: 200 }}>
          <ProductFilters value={q} onChange={setQ} label="Поиск товаров" />
        </Box>
        <Box sx={{ minWidth: 250 }}>
          <Button
            variant="outlined"
            onClick={(e) => setFilterAnchorEl(e.currentTarget)}
            sx={{
              width: "100%",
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
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
            slotProps={{
              paper: {
                sx: { width: filterAnchorEl ? filterAnchorEl.clientWidth : undefined },
              },
            }}
          >
            <Box sx={{ p: 2, maxHeight: 400, overflow: "auto" }}>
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
                  sx={{ mt: 1, width: "100%" }}
                >
                  Сбросить фильтр
                </Button>
              )}
            </Box>
          </Popover>
        </Box>
      </Box>

      <ProductsTable
        products={paginatedProducts}
        role={null}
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

      <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 4, mb: 2, alignItems: "center" }}>
        <Button
          variant="outlined"
          onClick={() => setPage(Math.max(1, page - 1))}
          disabled={page === 1}
          sx={{
            minWidth: 36,
            color: "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: "#f0f0f0",
              borderColor: "#00ad37",
            },
            "&:disabled": {
              color: "#ccc",
              borderColor: "#ccc",
            },
          }}
        >
          ‹
        </Button>
        {generatePaginationButtons()}
        <Button
          variant="outlined"
          onClick={() => setPage(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          sx={{
            minWidth: 36,
            color: "#00ad37",
            borderColor: "#00ad37",
            "&:hover": {
              backgroundColor: "#f0f0f0",
              borderColor: "#00ad37",
            },
            "&:disabled": {
              color: "#ccc",
              borderColor: "#ccc",
            },
          }}
        >
          ›
        </Button>
      </Box>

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
