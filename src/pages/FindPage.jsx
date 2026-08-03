import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CITIES,
  EXPERIENCE_LEVELS,
  PHOTO_TYPES,
  PRICE_RANGES,
  photographers,
} from "../data/photographers";

function avgRating(reviews) {
  return (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
}

export default function FindPage() {
  const [city, setCity] = useState("Tất cả");
  const [price, setPrice] = useState("Tất cả");
  const [type, setType] = useState("Tất cả");
  const [exp, setExp] = useState("Tất cả");

  const [applied, setApplied] = useState({
    city: "Tất cả",
    price: "Tất cả",
    type: "Tất cả",
    exp: "Tất cả",
  });

  const results = useMemo(() => {
    return photographers.filter((p) => {
      const okCity = applied.city === "Tất cả" || p.city === applied.city;
      const okPrice = applied.price === "Tất cả" || p.priceRange === applied.price;
      const okType = applied.type === "Tất cả" || p.photoTypes.includes(applied.type);
      const okExp = applied.exp === "Tất cả" || p.experience === applied.exp;
      return okCity && okPrice && okType && okExp;
    });
  }, [applied]);

  return (
    <div className="space-y-6">
      {/* FILTER */}
      <section className="card-dark p-4 md:p-6">
        <h2 className="section-title text-left">Bộ lọc</h2>

        <div className="grid md:grid-cols-4 gap-4">
          <Select
            label="Thành phố"
            value={city}
            onChange={setCity}
            options={["Tất cả", ...CITIES]}
          />
          <Select
            label="Mức giá"
            value={price}
            onChange={setPrice}
            options={["Tất cả", ...PRICE_RANGES]}
          />
          <Select
            label="Thể loại chụp"
            value={type}
            onChange={setType}
            options={["Tất cả", ...PHOTO_TYPES]}
          />
          <Select
            label="Số năm kinh nghiệm"
            value={exp}
            onChange={setExp}
            options={["Tất cả", ...EXPERIENCE_LEVELS]}
          />
        </div>

        <button
          onClick={() => setApplied({ city, price, type, exp })}
          className="menu-btn w-full mt-5"
        >
          Áp dụng bộ lọc
        </button>
      </section>

      {/* RESULT */}
      <section>
        <h2 className="section-title text-left">
          Kết quả ({results.length} thợ chụp ảnh)
        </h2>

        <div className="space-y-4">
          {results.map((p) => (
            <div key={p.id} className="grid md:grid-cols-[1fr_220px] gap-4 items-center">
              <div className="card-light p-6">
                <h3 className="text-3xl font-bold text-slate-800">{p.fullName}</h3>
                <p className="text-slate-600 text-xl mt-2">
                  📍 {p.city} • {p.distanceKm} km
                </p>
                <p className="text-slate-600 mt-1">
                  ⭐ {avgRating(p.reviews)} • {p.experience} • {p.priceRange}
                </p>
              </div>

              <Link to={`/tho/${p.id}`} className="menu-btn">
                Xem chi tiết
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="theme-label">{label}</label>
      <select
        className="theme-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((x) => (
          <option key={x} value={x}>
            {x}
          </option>
        ))}
      </select>
    </div>
  );
}