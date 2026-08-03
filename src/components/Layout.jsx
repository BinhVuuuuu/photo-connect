import { NavLink, Outlet } from "react-router-dom";
import { useTheme } from "../theme-context";

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const navClass = ({ isActive }) => `menu-btn ${isActive ? "menu-btn-active" : ""}`;

  return (
    <div className="app-bg">
      <header className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-end mb-4">
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <h1 className="text-center text-5xl md:text-6xl font-bold theme-title mb-8">
          📸 PHOTO CONNECT
        </h1>

        <nav className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <NavLink to="/" className={navClass}>Trang chủ</NavLink>
          <NavLink to="/tim-tho" className={navClass}>Tìm thợ</NavLink>
          <NavLink to="/ve-du-an" className={navClass}>Về dự án</NavLink>
          <NavLink to="/dong-gop" className={navClass}>Đóng góp</NavLink>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 pb-12">
        <Outlet />
      </main>
    </div>
  );
}