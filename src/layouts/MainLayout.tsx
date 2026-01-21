import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Globe,
  Bell,
  Settings,
  ChevronDown,
  Store,
  Menu,
  LogOut,
  User,
  KeyRound,
} from "lucide-react";
import { ThemeSwitcher } from "../components/shared/ThemeSwitcher";
import { useAuthStore } from "../store/useAuthStore";

// --- DỮ LIỆU MENU MEGA (Giữ nguyên) ---
const PRODUCT_MENU = [
  // ... (Giữ nguyên dữ liệu cũ của bạn)
  {
    title: "Hàng hóa",
    items: [
      { label: "Danh sách hàng hóa", path: "/products" },
      { label: "Thiết lập giá", path: "/products/price-setting" },
    ],
  },
  {
    title: "Kho hàng",
    items: [
      { label: "Chuyển hàng", path: "/products/transfer" },
      { label: "Kiểm kho", path: "/products/inventory-check" },
      { label: "Xuất hủy", path: "/products/dispose" },
    ],
  },
  {
    title: "Nhập hàng",
    items: [
      { label: "Hóa đơn đầu vào", path: "/products/invoices" },
      { label: "Nhà cung cấp", path: "/suppliers" },
      { label: "Nhập hàng", path: "/products/import" },
      { label: "Trả hàng nhập", path: "/products/return" },
    ],
  },
];

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Chỉ cần lấy user và logout, không cần state đóng mở menu nữa
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getNavLinkClass = (path: string) => {
    const isActive =
      path === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(path);
    return `flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer h-full select-none
            ${isActive ? "bg-white/20 text-white shadow-inner" : "text-primary-foreground/90 hover:bg-white/10 hover:text-white"}`;
  };

  return (
    <div className="flex flex-col h-screen bg-muted/30">
      {/* === TOP BAR === */}
      <header className="flex-none bg-card border-b border-border shadow-sm z-40 relative">
        <div className="flex justify-between items-center px-4 h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="flex items-center gap-2 font-bold text-xl text-primary"
            >
              <span className="bg-primary text-primary-foreground p-1 rounded text-sm">
                AC
              </span>
              <span className="hidden sm:inline">AutoCar Admin</span>
            </Link>
          </div>

          {/* Tiện ích phải */}
          <div className="flex items-center gap-4 text-sm font-medium text-foreground">
            <div className="hidden md:block">
              <ThemeSwitcher />
            </div>

            <div className="hidden md:flex items-center gap-1 cursor-pointer hover:text-primary transition-colors">
              <Store size={18} />
              <span className="uppercase">Chi nhánh Đà Nẵng</span>
              <ChevronDown size={14} />
            </div>

            <div className="flex items-center gap-3 text-muted-foreground border-l border-border pl-4">
              <button className="hover:text-primary transition-colors relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
                  3
                </span>
              </button>

              <button className="hover:text-primary transition-colors">
                <Settings size={20} />
              </button>

              {/* --- USER MENU (HOVER VERSION) --- */}
              {/* Thêm class 'group' vào cha và padding-bottom (pb-2) để tạo cầu nối khi rê chuột */}
              <div className="relative group h-full flex items-center">
                {/* Avatar Button */}
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold cursor-pointer group-hover:bg-primary group-hover:text-white transition-colors select-none">
                  {user?.full_name
                    ? user.full_name.charAt(0).toUpperCase()
                    : "A"}
                </div>

                {/* Dropdown Content */}
                {/* Sử dụng CSS để ẩn hiện: invisible/opacity -> visible/opacity */}
                <div
                  className="absolute right-0 top-full mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-200 z-50 overflow-hidden 
                                invisible opacity-0 translate-y-2 
                                group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 
                                transition-all duration-200 ease-in-out"
                >
                  {/* Invisible Bridge: Lớp tàng hình nối Avatar và Menu để chuột không bị lọt khe */}
                  <div className="absolute -top-4 left-0 w-full h-4 bg-transparent"></div>

                  {/* Header thông tin user */}
                  <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {user?.full_name || "Admin User"}
                    </p>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {user?.email || "admin@example.com"}
                    </p>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase">
                      {user?.role || "Quản trị viên"}
                    </span>
                  </div>

                  {/* Menu items */}
                  <div className="py-1">
                    <button
                      onClick={() => navigate("/profile")}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <User size={16} /> Hồ sơ cá nhân
                    </button>

                    <button
                      onClick={() => navigate("/change-password")}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <KeyRound size={16} /> Đổi mật khẩu
                    </button>
                  </div>

                  <div className="border-t border-gray-100 py-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Đăng xuất
                    </button>
                  </div>
                </div>
              </div>
              {/* --- END USER MENU --- */}
            </div>
          </div>
        </div>
      </header>

      {/* === NAV BAR (Giữ nguyên) === */}
      <nav className="flex-none bg-primary text-primary-foreground shadow-md z-25 relative">
        <div className="flex justify-between items-center px-2 h-12">
          <div className="flex items-center h-full">
            <Link to="/" className={getNavLinkClass("/")}>
              <LayoutDashboard size={18} /> Tổng quan
            </Link>

            {/* ... Các menu khác ... */}
            <div className="group h-full relative flex items-center">
              <Link to="/products" className={getNavLinkClass("/products")}>
                <Package size={18} /> Hàng hóa{" "}
                <ChevronDown
                  size={14}
                  className="mt-0.5 ml-1 transition-transform group-hover:rotate-180"
                />
              </Link>
              {/* Mega menu giữ nguyên logic group-hover */}
              <div className="hidden group-hover:block absolute top-full left-0 w-[600px] bg-card text-card-foreground shadow-2xl rounded-b-md border border-border/20 p-6 animate-in fade-in slide-in-from-top-1 duration-200 z-50">
                <div className="absolute -top-1.5 left-12 w-4 h-4 bg-card rotate-45 border-l border-t border-border/20"></div>
                <div className="grid grid-cols-3 gap-8">
                  {PRODUCT_MENU.map((section, index) => (
                    <div key={index} className="flex flex-col gap-3">
                      <h4 className="font-bold text-sm text-foreground uppercase border-b border-border/40 pb-2">
                        {section.title}
                      </h4>
                      <div className="flex flex-col gap-2">
                        {section.items.map((item, idx) => (
                          <Link
                            key={idx}
                            to={item.path}
                            className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all flex items-center gap-2"
                          >
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/orders" className={getNavLinkClass("/orders")}>
              <ShoppingCart size={18} /> Đơn hàng
            </Link>
            <Link to="/customers" className={getNavLinkClass("/customers")}>
              <Users size={18} /> Khách hàng
            </Link>
            <Link to="/reports" className={getNavLinkClass("/reports")}>
              <BarChart3 size={18} /> Phân tích
            </Link>
            <Link to="/online" className={getNavLinkClass("/online")}>
              <Globe size={18} /> Bán Online
            </Link>
          </div>

          <div className="flex items-center gap-2 pr-2">
            <button className="hidden md:flex items-center gap-2 bg-background text-primary px-4 py-1.5 rounded font-bold hover:bg-secondary transition-colors shadow-sm whitespace-nowrap">
              <ShoppingCart size={18} /> Bán hàng
            </button>
            <button className="md:hidden text-primary-foreground p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* === CONTENT === */}
      <main className="flex-1 overflow-auto bg-muted/10 p-4 relative z-0">
        <Outlet />
      </main>
    </div>
  );
}
