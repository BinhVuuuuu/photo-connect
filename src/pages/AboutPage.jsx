const members = [
  {
    name: "Trần Thị Thanh Huế",
    studentId: "2414740035",
    class: "Nhật 02 - BJP.S K63",
    role: "Project Leader & UI/UX Designer",
    image: "/team/avt1.jpg",
    description:
      "Phụ trách định hướng dự án, thiết kế giao diện và trải nghiệm người dùng, đảm bảo sự thống nhất của toàn bộ hệ thống.",
  },
  {
    name: "Phạm Minh Thảo",
    studentId: "2513310184",
    class: "Anh 6 - FNB.S - K64",
    role: "Frontend Developer",
    image: "/team/avt2.jpg",
    description:
      "Phát triển giao diện bằng React, xây dựng các thành phần tương tác và tối ưu trải nghiệm người dùng.",
  },
  {
    name: "Nguyễn Thị Trà My",
    studentId: "2518810062",
    class: "Anh 01 - ACA.S - K64",
    role: "Backend & Database",
    image: "/team/avt3.jpg",
    description:
      "Thiết kế cơ sở dữ liệu, xử lý dữ liệu và hỗ trợ xây dựng các chức năng của website.",
  },
  {
    name: "Nguyễn Phương Thảo",
    studentId: "2211610078",
    class: "Anh 02 - Luật TMQT - K61",
    role: "Content & Quality Assurance",
    image: "/team/avt4.jpg",
    description:
      "Phụ trách nội dung, kiểm thử hệ thống và đảm bảo chất lượng trước khi triển khai.",
  },
  {
    name: "Ngô Đức Anh",
    studentId: "2512210007",
    class: "Anh 02 - BZM.S - K64",
    role: "Research & Product Development",
    image: "/team/avt5.jpg",
    description:
      "Nghiên cứu nhu cầu người dùng, đề xuất ý tưởng mới và phát triển các tính năng cho Photo Connect.",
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

    {members.map((member) => (

        <div
            key={member.studentId}
            className="team-card"
        >

            <img
                src={member.image}
                alt={member.name}
                className="team-avatar"
            />

            <h3 className="team-name">
                {member.name}
            </h3>

            <p className="team-role">
                {member.role}
            </p>

            <div className="team-info">

                <p>
                    <strong>MSSV:</strong> {member.studentId}
                </p>

                <p>
                    {member.class}
                </p>

            </div>

            <p className="team-description">
                {member.description}
            </p>

        </div>

    ))}

</div>

</div>

</section>

    </div>
  );
}