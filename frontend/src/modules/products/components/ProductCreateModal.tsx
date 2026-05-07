import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { modalTextFieldSx } from "../../../shared/ui/fieldStyles";

type Category = {
  id: number;
  category_name: string;
};

type ProductData = {
  product_name: string;
  category_id: number;
  description: string;
  price: number;
  common_note: string;
  special_note: string;
};

export function ProductCreateModal({ open, onClose, onSave, categories }: { open: boolean; onClose: () => void; onSave: (data: ProductData) => void; categories: Category[] }) {
  const [data, setData] = useState<ProductData>({
    product_name: "",
    category_id: 0,
    description: "",
    price: 0,
    common_note: "",
    special_note: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (!open) {
      setData({
        product_name: "",
        category_id: 0,
        description: "",
        price: 0,
        common_note: "",
        special_note: "",
      });
      setErrors({});
    }
  }, [open]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!data.product_name.trim()) newErrors.product_name = "Обязательное поле";
    if (data.category_id === 0) newErrors.category_id = "Обязательное поле";
    if (data.price <= 0) newErrors.price = "Обязательное поле";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      onSave(data);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>Добавление записи</DialogTitle>
      <DialogContent>
        <TextField
          label="Название"
          value={data.product_name}
          onChange={(e) => setData({ ...data, product_name: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.product_name}
          helperText={errors.product_name}
          required
        />
        <TextField
          select
          label="Категория"
          value={data.category_id}
          onChange={(e) => setData({ ...data, category_id: parseInt(e.target.value) })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.category_id}
          helperText={errors.category_id}
          required
        >
          {categories.map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.category_name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Описание"
          value={data.description}
          onChange={(e) => setData({ ...data, description: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          multiline
          rows={2}
        />
        <TextField
          label="Стоимость в рублях"
          type="number"
          value={data.price}
          onChange={(e) => setData({ ...data, price: parseFloat(e.target.value) })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.price}
          helperText={errors.price}
          required
        />
        <TextField
          label="Общее примечание"
          value={data.common_note}
          onChange={(e) => setData({ ...data, common_note: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
        />
        <TextField
          label="Специальное примечание"
          value={data.special_note}
          onChange={(e) => setData({ ...data, special_note: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} sx={{ backgroundColor: "#e4e800", color: "#000", fontWeight: 700, "&:hover": { backgroundColor: "#c4c800" } }}>
          Отмена
        </Button>
        <Button onClick={handleSave} sx={{ backgroundColor: "#00ad37", color: "#000", fontWeight: 700, "&:hover": { backgroundColor: "#008c2e" } }}>
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  );
}