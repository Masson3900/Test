import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { modalTextFieldSx } from "../../../shared/ui/fieldStyles";
import { getRoleDisplayName } from "../../../shared/utils/roleMapping";

type Role = {
  id: number;
  role_name: string;
};

const roles: Role[] = [
  { id: 1, role_name: "user" },
  { id: 2, role_name: "power_user" },
  { id: 3, role_name: "admin" },
];

export function UserCreateModal({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: (data: any) => void }) {
  const [data, setData] = useState({
    name: "",
    surname: "",
    username: "",
    role_id: 1,
    password: "",
    password_repeat: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (!open) {
      setData({
        name: "",
        surname: "",
        username: "",
        role_id: 1,
        password: "",
        password_repeat: "",
      });
      setErrors({});
    }
  }, [open]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!data.name.trim()) newErrors.name = "Обязательное поле";
    if (!data.surname.trim()) newErrors.surname = "Обязательное поле";
    if (!data.username.trim()) newErrors.username = "Обязательное поле";
    if (data.role_id === 0) newErrors.role_id = "Обязательное поле";
    if (!data.password) newErrors.password = "Обязательное поле";
    if (!data.password_repeat) newErrors.password_repeat = "Обязательное поле";
    if (data.password && data.password_repeat && data.password !== data.password_repeat) {
      newErrors.password_repeat = "Пароли не совпадают";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      onSave({
        name: data.name,
        surname: data.surname,
        username: data.username,
        role_id: data.role_id,
        password: data.password,
      });
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>Добавление пользователя</DialogTitle>
      <DialogContent>
        {Object.keys(errors).length > 0 && !errors.password_repeat && <p style={{ color: "red" }}>Заполните обязательные поля</p>}
        {errors.password_repeat && <p style={{ color: "red" }}>{errors.password_repeat}</p>}
        <TextField
          label="Имя"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.name}
          helperText={errors.name}
          required
        />
        <TextField
          label="Фамилия"
          value={data.surname}
          onChange={(e) => setData({ ...data, surname: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.surname}
          helperText={errors.surname}
          required
        />
        <TextField
          label="Имя пользователя"
          value={data.username}
          onChange={(e) => setData({ ...data, username: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.username}
          helperText={errors.username}
          required
        />
        <TextField
          select
          label="Роль"
          value={data.role_id}
          onChange={(e) => setData({ ...data, role_id: parseInt(e.target.value) })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.role_id}
          helperText={errors.role_id}
          required
        >
          {roles.map((r) => (
            <MenuItem key={r.id} value={r.id}>
              {getRoleDisplayName(r.role_name)}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Пароль"
          type="password"
          value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.password}
          helperText={errors.password}
          required
        />
        <TextField
          label="Пароль еще раз"
          type="password"
          value={data.password_repeat}
          onChange={(e) => setData({ ...data, password_repeat: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.password_repeat}
          helperText={errors.password_repeat}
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