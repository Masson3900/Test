import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../modules/auth/pages/LoginPage";
import { Layout } from "../widgets/Layout";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/*" element={<Layout />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
