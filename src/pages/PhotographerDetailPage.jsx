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
    <div className="space-y-4">
      <Link className="menu-btn back-button" to="/tim-tho">
      ← Quay lại danh sách
      </Link>

      <section className="card-light p-8">
        <h2 className="title-main">{photographer.fullName}</h2>
        <p className="text-slate-700 text-xl mt-2">📍 {photographer.city} • {photographer.distanceKm} km</p>
        <p className="text-slate-700 text-xl">📞 {photographer.phone}</p>
        <p className="text-slate-700 text-xl">Kinh nghiệm: {photographer.experience}</p>
        <p className="text-slate-700 text-xl">Mức giá: {photographer.priceRange}</p>

        <div className="mt-5">
          <p className="font-bold text-slate-800 text-2xl">Loại ảnh chụp:</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {photographer.photoTypes.map((t) => (
              <span key={t} className="px-3 py-1 bg-slate-200 text-slate-700 rounded-full">{t}</span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="font-bold text-slate-800 text-2xl mb-2">Bảng giá (1-5 giờ):</p>
          <div className="grid grid-cols-5 gap-2">
            {photographer.pricingTable.map((x) => (
              <div key={x.hours} className="border rounded-lg p-3 text-center">
                <p className="font-bold">{x.hours} giờ</p>
                <p>{vnd(x.priceVnd)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="font-bold text-slate-800 text-2xl mb-2">Reviews:</p>
          <div className="space-y-2">
            {photographer.reviews.map((r, i) => (
              <div key={i} className="p-3 bg-slate-100 rounded-lg">
                <p className="font-semibold">{r.reviewer} • ⭐ {r.rating}</p>
                <p>{r.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}