import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();

  const navClass = ({ isActive }) =>
    `menu-btn ${isActive ? "menu-btn-active" : ""}`;

  return (
    <div className="app-bg">
      <header className="page-container py-8">

        {/* Thanh trên cùng */}
        <div className="flex justify-between items-center mb-6">

        <div></div>
        
          {/* Thông tin tài khoản */}
          <div className="flex items-center gap-4">
            <div className="user-avatar-letter">

              {user?.name?.charAt(0).toUpperCase()}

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
        <h1 className="logo-title" style={{color: "#443c8a" }}>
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

      <main className="page-container pb-12">
        <Outlet />
      </main>
    </div>
  );
}