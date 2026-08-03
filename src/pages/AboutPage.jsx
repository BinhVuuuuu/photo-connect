export default function AboutPage() {
  return (
    <div className="space-y-6">
      <h2 className="section-title text-left">Giới thiệu dự án</h2>
      <div className="card-light p-6 text-slate-700 text-2xl leading-10">
        "Photo Connect" là dự án được xây dựng nhằm hỗ trợ mọi người lựa chọn thợ chụp ảnh phù hợp quanh khu vực sinh sống.
      </div>

      <h2 className="section-title text-left">Mục tiêu</h2>
      {[
        "Hỗ trợ người dùng tìm thợ chụp ảnh trong bán kính 0–2km",
        "Cho phép lọc theo giá, thể loại chụp, thời gian",
        "Cung cấp thông tin ngắn gọn, tập trung trải nghiệm thật",
        "Áp dụng kiến thức công nghệ vào sản phẩm thực tế",
      ].map((x) => (
        <div key={x} className="card-light p-6 text-slate-700 text-2xl text-center">{x}</div>
      ))}
    </div>
  );
}