import { Box } from "@mui/material";
import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import CategoriesPage from "../../modules/categories/pages/CategoriesPage";
import ProductsPage from "../../modules/products/pages/ProductsPage";
import UsersPage from "../../modules/users/pages/UsersPage";
import { clearAuth, getAuth, isTokenExpired } from "../../modules/auth/store";
import { Header } from "../Header";
import { Sidebar } from "../Sidebar";

export function Layout() {
  const auth = getAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isAdmin = auth.role === "admin" || auth.role === "administrator";
  const isPowerOrAdmin = isAdmin || auth.role === "power_user" || auth.role === "advanced_user";

  if (!auth.token || (isTokenExpired(auth.token) && !auth.refreshToken)) {
    clearAuth();
    return <Navigate to="/login" replace />;
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <Header
        username={auth.username}
        name={auth.name}
        surname={auth.surname}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onLogout={() => {
          clearAuth();
          window.location.href = "/login";
        }}
      />
      <Box sx={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar open={sidebarOpen} role={auth.role} />
        <Box sx={{ ml: 0, p: 3, flex: 1, overflow: "auto", transition: "margin-left 0.2s ease" }}>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<ProductsPage role={auth.role} />} />
            <Route
              path="/categories"
              element={
                isPowerOrAdmin ? <CategoriesPage /> : <Navigate to="/home" replace />
              }
            />
            <Route
              path="/users"
              element={isAdmin ? <UsersPage /> : <Navigate to="/home" replace />}
            />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
}
