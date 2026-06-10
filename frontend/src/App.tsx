import { CssBaseline, ThemeProvider } from "@mui/material";
import { QueryClientProvider } from "@tanstack/react-query";
import { AppRouter } from "./app/router";
import { appTheme } from "./app/theme";
import { ToastProvider } from "./shared/context/ToastContext";
import { AuthProvider } from "./shared/context/AuthContext";
import { queryClient } from "./shared/api/queryClient";

export default function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ToastProvider>
            <AppRouter />
          </ToastProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
