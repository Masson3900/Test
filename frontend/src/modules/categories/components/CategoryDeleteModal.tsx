import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";

export function CategoryDeleteModal({ open, onClose, onDelete, categoryName }: { open: boolean; onClose: () => void; onDelete: () => void; categoryName: string }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>Удаление записи</DialogTitle>
      <DialogContent>
        <Typography>Вы действительно хотите удалить {categoryName}?</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} sx={{ backgroundColor: "#e4e800", color: "#000", fontWeight: 700, "&:hover": { backgroundColor: "#c4c800" } }}>
          Отмена
        </Button>
        <Button onClick={onDelete} sx={{ backgroundColor: "#ff0000", color: "#000", fontWeight: 700, "&:hover": { backgroundColor: "#cc0000" } }}>
          Удалить
        </Button>
      </DialogActions>
    </Dialog>
  );
}