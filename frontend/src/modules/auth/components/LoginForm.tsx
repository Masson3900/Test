import { Alert, Box, Button, TextField } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api";
import { saveAuth } from "../store";

export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    let hasError = false;
    if (!username.trim()) {
      setUsernameError("Обязательное поле для заполнения");
      hasError = true;
    } else {
      setUsernameError("");
    }
    if (!password.trim()) {
      setPasswordError("Обязательное поле для заполнения");
      hasError = true;
    } else {
      setPasswordError("");
    }
    if (hasError) return;
    try {
      const data = await login(username, password);
      saveAuth(data.access_token, data.refresh_token, data.role, data.username, data.name, data.surname);
      navigate("/");
    } catch (err: any) {
      if (err?.response?.status === 401) {
        setError("Неверный логин или пароль");
      } else {
        setError("Ошибка авторизации");
      }
    }
  };

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ width: 360, display: "grid", gap: 2 }}>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        label="Логин"
        value={username}
        onChange={(e) => {
          setUsername(e.target.value);
          if (e.target.value.trim()) setUsernameError("");
        }}
        error={!!usernameError}
        helperText={usernameError}
        sx={{
          "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#00ad37",
          },
          "& .MuiInputLabel-root.Mui-focused": { color: "#00ad37" },
        }}
      />
      <TextField
        label="Пароль"
        type="password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          if (e.target.value.trim()) setPasswordError("");
        }}
        error={!!passwordError}
        helperText={passwordError}
        sx={{
          "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#00ad37",
          },
          "& .MuiInputLabel-root.Mui-focused": { color: "#00ad37" },
        }}
      />
      <Button
        type="submit"
        variant="contained"
        sx={{
          backgroundColor: "#00ad37",
          "&:hover": { backgroundColor: "#017827" },
          fontWeight: 700,
        }}
      >
        Войти
      </Button>
    </Box>
  );
}
