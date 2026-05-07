import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "../types";
import { clearAuth, getAuth } from "../../auth/store";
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

export function UserEditModal({ open, onClose, onSave, user }: { open: boolean; onClose: () => void; onSave: (data: any) => void; user: User | null }) {
  const navigate = useNavigate();
  const currentUser = getAuth().username;
  const [data, setData] = useState({
    name: "",
    surname: "",
    username: "",
    role_id: 1,
    old_password: "",
    new_password: "",
    new_password_repeat: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (user) {
      setData({
        name: user.name,
        surname: user.surname,
        username: user.username,
        role_id: user.role_id,
        old_password: "",
        new_password: "",
        new_password_repeat: "",
      });
      setErrors({});
    }
  }, [user]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!data.name.trim()) newErrors.name = "Обязательное поле";
    if (!data.surname.trim()) newErrors.surname = "Обязательное поле";
    if (!data.username.trim()) newErrors.username = "Обязательное поле";
    if (data.role_id === 0) newErrors.role_id = "Обязательное поле";
    if (data.new_password && !data.old_password) newErrors.old_password = "Обязательное поле при изменении пароля";
    if (data.new_password && !data.new_password_repeat) newErrors.new_password_repeat = "Обязательное поле";
    if (data.new_password && data.new_password_repeat && data.new_password !== data.new_password_repeat) {
      newErrors.new_password_repeat = "Пароли не совпадают";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      const payload: any = {
        name: data.name,
        surname: data.surname,
        username: data.username,
        role_id: data.role_id,
      };
      if (data.new_password) {
        payload.password = data.new_password;
        payload.old_password = data.old_password;
      }
      onSave(payload);
      // Если пользователь изменил свой пароль, выйти из системы
      if (data.new_password && user && user.username === currentUser) {
        clearAuth();
        navigate("/login");
      }
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>Редактирование пользователя</DialogTitle>
      <DialogContent>
        {Object.keys(errors).length > 0 && !errors.new_password_repeat && <p style={{ color: "red" }}>Заполните обязательные поля</p>}
        {errors.new_password_repeat && <p style={{ color: "red" }}>{errors.new_password_repeat}</p>}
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
          label="Старый пароль"
          type="password"
          value={data.old_password}
          onChange={(e) => setData({ ...data, old_password: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.old_password}
          helperText={errors.old_password}
        />
        <TextField
          label="Новый пароль"
          type="password"
          value={data.new_password}
          onChange={(e) => setData({ ...data, new_password: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.new_password}
          helperText={errors.new_password}
        />
        <TextField
          label="Новый пароль (еще раз)"
          type="password"
          value={data.new_password_repeat}
          onChange={(e) => setData({ ...data, new_password_repeat: e.target.value })}
          fullWidth
          margin="normal"
          sx={modalTextFieldSx}
          error={!!errors.new_password_repeat}
          helperText={errors.new_password_repeat}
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