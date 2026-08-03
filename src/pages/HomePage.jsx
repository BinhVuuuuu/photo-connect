export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="card-light p-6 md:p-10">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="title-main">Giới thiệu nhanh</h2>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mt-4">
              Kết nối bạn với thợ chụp ảnh phù hợp quanh khu vực của bạn
            </h3>
            <p className="text-slate-600 text-lg mt-4 leading-8">
              “Photo Connect” giúp bạn lọc thợ theo thành phố, mức giá, thể loại chụp,
              số năm kinh nghiệm và review thực tế.
            </p>
          </div>

          <img
            className="hero-img"
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"
            alt="Photographer"
          />
        </div>
      </section>

      <section>
        <h2 className="section-title">Đặc điểm nổi bật</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            ["⚡", "Tìm thợ nhanh chóng"],
            ["📸", "Hồ sơ rõ ràng, đáng tin"],
            ["💰", "Phù hợp nhiều ngân sách"],
            ["✨", "Giao diện dễ dùng"],
          ].map((item) => (
            <div key={item[1]} className="card-light p-6 text-center">
              <div className="text-4xl">{item[0]}</div>
              <p className="text-slate-700 text-lg mt-3 font-semibold">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Các tính năng chính</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            ["🔎", "Tìm kiếm thông minh", "Lọc theo nhiều tiêu chí chuẩn hóa."],
            ["📍", "Vị trí gần bạn", "Ưu tiên thợ trong cùng khu vực."],
            ["⭐", "Review thực tế", "Mỗi thợ có 2-3 đánh giá rõ ràng."],
            ["🕒", "Bảng giá 1-5 giờ", "So sánh giá theo thời lượng chụp."],
          ].map((x) => (
            <div key={x[1]} className="card-light p-8 text-center">
              <div className="text-4xl">{x[0]}</div>
              <h3 className="text-3xl font-bold text-slate-800 mt-3">{x[1]}</h3>
              <p className="text-slate-600 text-lg mt-2">{x[2]}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}