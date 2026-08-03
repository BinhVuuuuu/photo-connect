import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();

  const navClass = ({ isActive }) =>
    `menu-btn ${isActive ? "menu-btn-active" : ""}`;

  return (
    <div className="app-bg">
      <header className="max-w-7xl mx-auto px-4 py-8">

        {/* Thanh trên cùng */}
        <div className="flex justify-between items-center mb-6">

        <div></div>
        
          {/* Thông tin tài khoản */}
          <div className="flex items-center gap-4">
            <div
              className="flex items-center justify-center rounded-full px-5 py-3 font-bold"
              style={{
                background: "rgba(124,58,237,.15)",
                color: "var(--text)",
                minWidth: "160px",
              }}
            >
              👋 {user?.name}
            </div>

            <button
              onClick={logout}
              className="menu-btn"
            >
              Đăng xuất
            </button>
          </div>

        </div>

        {/* Logo */}
        <h1 className="text-center text-5xl md:text-6xl font-bold theme-title mb-8">
          📸 PHOTO CONNECT
        </h1>

        {/* Menu */}
        <nav className="nav-menu">
    <NavLink to="/" className={navClass}>
        Trang chủ
    </NavLink>

    <NavLink to="/tim-tho" className={navClass}>
        Tìm thợ
    </NavLink>

    <NavLink to="/ve-du-an" className={navClass}>
        Về dự án
    </NavLink>

    <NavLink to="/dong-gop" className={navClass}>
        Đóng góp
    </NavLink>
</nav>

      </header>

      <main className="max-w-7xl mx-auto px-4 pb-12">
        <Outlet />
      </main>
    </div>
  );
}