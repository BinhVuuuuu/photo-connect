import { Link, useParams } from "react-router-dom";
import { photographers } from "../data/photographers";

function vnd(x) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(x);
}

export default function PhotographerDetailPage() {
  const { id } = useParams();
  const photographer = photographers.find((p) => String(p.id) === id);

  if (!photographer) {
    return (
      <div className="card-light p-8">
        <p className="text-xl text-slate-700">Không tìm thấy thợ.</p>
        <Link className="menu-btn inline-block mt-4" to="/tim-tho">Quay lại</Link>
      </div>
    );
  }

  return (
  <div className="space-y-6">

    <Link
      className="menu-btn back-button"
      to="/tim-tho"
    >
      ← Quay lại danh sách
    </Link>

    <section className="glass-detail">

      <h1 className="photographer-name">
        {photographer.fullName}
      </h1>

      <div className="detail-info">

        <p>
          📍 {photographer.city} • {photographer.distanceKm} km
        </p>

        <p>
          📞 {photographer.phone}
        </p>

        <p>
          <strong>Kinh nghiệm:</strong> {photographer.experience}
        </p>

        <p>
          <strong>Mức giá:</strong> {photographer.priceRange}
        </p>

      </div>

      {/* Loại ảnh */}

      <div className="detail-section">

        <h2 className="section-title">
          Loại ảnh chụp
        </h2>

        <div className="tag-list">

          {photographer.photoTypes.map((t) => (

            <span
              key={t}
              className="glass-tag"
            >
              {t}
            </span>

          ))}

        </div>

      </div>

      {/* Bảng giá */}

      <div className="detail-section">

        <h2 className="section-title">
          Bảng giá (1 - 5 giờ)
        </h2>

        <div className="price-grid">

          {photographer.pricingTable.map((x) => (

            <div
              key={x.hours}
              className="glass-price"
            >

              <h3>{x.hours} giờ</h3>

              <p>{vnd(x.priceVnd)}</p>

            </div>

          ))}

        </div>

      </div>

      {/* Reviews */}

      <div className="detail-section">

        <h2 className="section-title">
          Đánh giá khách hàng
        </h2>

        <div className="review-list">

          {photographer.reviews.map((r, i) => (

            <div
              key={i}
              className="review-card"
            >

              <div className="review-top">

                <strong>{r.reviewer}</strong>

                <span>⭐ {r.rating}</span>

              </div>

              <p>{r.content}</p>

            </div>

          ))}

        </div>

      </div>

    </section>

  </div>
);
}