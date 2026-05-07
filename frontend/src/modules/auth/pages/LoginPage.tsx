import { Box, Paper, Typography } from "@mui/material";
import { LoginForm } from "../components/LoginForm";

export default function LoginPage() {
  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", backgroundColor: "#878787" }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, textAlign: "center" }}>Авторизация</Typography>
        <LoginForm />
      </Paper>
    </Box>
  );
}
