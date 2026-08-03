import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ================= ĐĂNG KÝ =================
  const handleRegister = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exist = users.find((u) => u.email === form.email);

    if (exist) {
      alert("Email đã tồn tại!");
      return;
    }

    users.push({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công!");

    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setIsLogin(true);
  };

  // ================= ĐĂNG NHẬP =================
  const handleLogin = (e) => {
    e.preventDefault();

    const success = login(form.email, form.password);

    if (success) {
      navigate("/");
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background:
          "linear-gradient(135deg,#4f46e5,#7c3aed,#9333ea)",
      }}
    >
      <div
        className="card-light"
        style={{
          width: "430px",
          padding: "40px",
          borderRadius: "24px",
        }}
      >
        <h1
          className="title-main"
          style={{
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          📸 PHOTO CONNECT
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: 30,
          }}
        >
          Tìm kiếm thợ chụp ảnh gần bạn
        </p>

        {/* TAB */}
        <div
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 25,
          }}
        >
          <button
            className="menu-btn"
            style={{
              flex: 1,
              opacity: isLogin ? 1 : 0.5,
            }}
            onClick={() => setIsLogin(true)}
          >
            Đăng nhập
          </button>

          <button
            className="menu-btn"
            style={{
              flex: 1,
              opacity: !isLogin ? 1 : 0.5,
            }}
            onClick={() => setIsLogin(false)}
          >
            Đăng ký
          </button>
        </div>

        {/* ================= LOGIN ================= */}

        {isLogin ? (
          <form onSubmit={handleLogin}>

            <label className="theme-label">
              Email
            </label>

            <input
              className="theme-field"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <br />
            <br />

            <label className="theme-label">
              Mật khẩu
            </label>

            <input
              className="theme-field"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button
              className="menu-btn"
              style={{
                width: "100%",
                marginTop: 25,
              }}
            >
              Đăng nhập
            </button>

            <p
              style={{
                marginTop: 18,
                textAlign: "center",
                fontSize: 14,
                color: "#6b7280",
              }}
            >
              Chưa có tài khoản?{" "}
              <span
                onClick={() => setIsLogin(false)}
                style={{
                  cursor: "pointer",
                  textDecoration: "underline",
                  color: "#4f46e5",
                  fontWeight: 600,
                }}
              >
                Đăng ký ngay
              </span>
            </p>

          </form>
        ) : (
          /* ================= REGISTER ================= */

          <form onSubmit={handleRegister}>

            <label className="theme-label">
              Họ và tên
            </label>

            <input
              className="theme-field"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <br />
            <br />

            <label className="theme-label">
              Email
            </label>

            <input
              className="theme-field"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <br />
            <br />

            <label className="theme-label">
              Mật khẩu
            </label>

            <input
              className="theme-field"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <br />
            <br />

            <label className="theme-label">
              Xác nhận mật khẩu
            </label>

            <input
              className="theme-field"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              className="menu-btn"
              style={{
                width: "100%",
                marginTop: 25,
              }}
            >
              Đăng ký
            </button>

            <p
              style={{
                marginTop: 18,
                textAlign: "center",
                fontSize: 14,
                color: "#6b7280",
              }}
            >
              Nếu đã có tài khoản,{" "}
              <span
                onClick={() => setIsLogin(true)}
                style={{
                  cursor: "pointer",
                  textDecoration: "underline",
                  color: "#4f46e5",
                  fontWeight: 600,
                }}
              >
                đăng nhập ở đây
              </span>
            </p>

          </form>
        )}
      </div>
    </div>
  );
}