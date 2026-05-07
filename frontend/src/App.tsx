import { CssBaseline, ThemeProvider } from "@mui/material";
import { AppRouter } from "./app/router";
import { appTheme } from "./app/theme";
import { ToastProvider } from "./shared/context/ToastContext";
import { AuthProvider } from "./shared/context/AuthContext";

export default function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <AuthProvider>
        <ToastProvider>
          <AppRouter />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
