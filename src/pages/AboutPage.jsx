const members = [
  {
    name: "Nguyễn Văn A",
    role: "Frontend Developer",
    image: "/team/member1.jpg",
    description:
      "Thiết kế giao diện người dùng, phát triển các trang bằng React và tối ưu trải nghiệm người dùng.",
  },
  {
    name: "Trần Văn B",
    role: "Backend Developer",
    image: "/team/member2.jpg",
    description:
      "Thiết kế API, xử lý dữ liệu và xây dựng các chức năng của hệ thống.",
  },
  {
    name: "Lê Văn C",
    role: "Database Designer",
    image: "/team/member3.jpg",
    description:
      "Thiết kế cơ sở dữ liệu và tối ưu việc lưu trữ, truy xuất dữ liệu.",
  },
  {
    name: "Phạm Văn D",
    role: "Project Manager",
    image: "/team/member4.jpg",
    description:
      "Lên kế hoạch, quản lý tiến độ dự án và kiểm thử sản phẩm.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-10">

      {/* Giới thiệu */}
      <section>
        <h2 className="section-title text-left">
          Giới thiệu dự án
        </h2>

        <div className="card-light p-6 text-slate-700 text-xl leading-9">
          <strong>Photo Connect</strong> là nền tảng giúp người dùng tìm kiếm
          những thợ chụp ảnh phù hợp theo vị trí, mức giá, thể loại chụp và
          đánh giá thực tế từ cộng đồng.
        </div>
      </section>

      {/* Mục tiêu */}
      <section>
        <h2 className="section-title text-left">
          Mục tiêu của dự án
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            "📍 Hỗ trợ tìm kiếm thợ chụp ảnh gần vị trí người dùng.",
            "📸 Lọc theo nhiều thể loại chụp khác nhau.",
            "⭐ Cung cấp đánh giá thực tế từ khách hàng.",
            "💰 So sánh mức giá giữa các thợ chụp.",
            "⚡ Mang đến trải nghiệm tìm kiếm nhanh chóng và dễ sử dụng.",
            "💻 Ứng dụng React và Vite trong phát triển website.",
          ].map((item) => (
            <div
              key={item}
              className="card-light p-5 text-slate-700 text-lg"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="team">

<div className="container">

<div className="section-header">

<span className="section-badge">

MEET OUR TEAM

</span>

<h2>

The People Behind
Photo Connect

</h2>

<p>

Nhóm sinh viên phát triển và hoàn thiện dự án Photo Connect.

</p>

</div>

<div className="team-grid">

{/* map thành viên */}

</div>

</div>

</section>

    </div>
  );
}