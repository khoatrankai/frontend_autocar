// App.tsx
import { Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import { UserRole } from "./types/auth";
import AuthPage from "./pages/AuthPage";
import ProductList from "./pages/ProductList";
import PublicRoute from "./components/shared/PublicRoute";
import SupplierList from "./pages/SupplierList";

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* --- CÁC TRANG CẦN ĐĂNG NHẬP --- */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<ProductList />} />
          <Route path="products" element={<ProductList />} />
          <Route path="suppliers" element={<SupplierList />} />
        </Route>
      </Route>

      {/* --- TRANG CHỈ DÀNH CHO ADMIN (Ban/Delete User) --- */}
      <Route element={<ProtectedRoute roles={[UserRole.ADMIN]} />}>
        <Route path="/admin" element={<MainLayout />}>
          <Route
            index
            element={<div>Trang quản trị User (Chỉ Admin thấy)</div>}
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
