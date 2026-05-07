import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Category } from "../types";
import { modalTextFieldSx } from "../../../shared/ui/fieldStyles";

export function CategoryEditModal({ open, onClose, onSave, category }: { open: boolean; onClose: () => void; onSave: (data: { category_name: string }) => void; category: Category | null }) {
  const [category_name, setCategoryName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (category) {
      setCategoryName(category.category_name);
      setError("");
    }
  }, [category]);

  const validate = () => {
    if (!category_name.trim()) {
      setError("Обязательное поле");
      return false;
    }
    setError("");
    return true;
  };

  const handleSave = () => {
    if (validate()) {
      onSave({ category_name });
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>Редактирование записи</DialogTitle>
      <DialogContent>
        <TextField
          label="Название категории"
          value={category_name}
          onChange={(e) => setCategoryName(e.target.value)}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!error}
          helperText={error}
          required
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